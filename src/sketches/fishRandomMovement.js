// Fish Random Movement - Module version
console.log("src/sketches/fishRandomMovement.js loading...");

export default function fishRandomMovement(p) {
  let fishes = [];
  let numFishes = 50;
  let maxSpeed = 2;
  let isRunning = true; // play/pause

  class Fish {
    constructor(x, y) {
      this.position = p.createVector(x, y);
      this.velocity = p.createVector(p.random(-1, 1), p.random(-1, 1));
      this.acceleration = p.createVector(0, 0);
      this.maxSpeed = maxSpeed;
      this.tailAngle = 0;
      this.tailWiggleSpeed = 0.25;
      this.tailWiggleAmplitude = p.radians(30);
    }
    show() {
      p.push();
      p.translate(this.position.x, this.position.y);
      let angle = this.velocity.heading();
      p.rotate(angle);
      p.fill(52, 152, 219);
      p.noStroke();
      p.ellipse(0, 0, 16, 8);
      let wiggleSpeed = this.tailWiggleSpeed * (1 + this.velocity.mag() * 0.01);
      this.tailAngle = p.sin(p.frameCount * wiggleSpeed) * this.tailWiggleAmplitude;
      p.push();
      p.translate(-8, 0);
      p.rotate(this.tailAngle);
      p.beginShape();
      p.vertex(0, 0);
      p.vertex(-6, -4);
      p.vertex(-6, 4);
      p.endShape(p.CLOSE);
      p.pop();
      p.pop();
    }
    update() {
      let randomForce = p.createVector(p.random(-0.1, 0.1), p.random(-0.1, 0.1));
      this.acceleration.add(randomForce);
      this.velocity.add(this.acceleration);
      this.velocity.limit(this.maxSpeed);
      this.position.add(this.velocity);
      this.acceleration.mult(0);
      if (this.position.x > p.width) this.position.x -= p.width;
      else if (this.position.x < 0) this.position.x += p.width;
      if (this.position.y > p.height) this.position.y -= p.height;
      else if (this.position.y < 0) this.position.y += p.height;
    }
  }

  p.setup = function() {
    let container = p.canvas?.parentElement;
    let canvasWidth = container ? container.offsetWidth : 850;
    let canvasHeight = container ? container.offsetHeight : 400;
    canvasWidth = Math.max(canvasWidth, 400);
    if (window.innerWidth >= 1400) canvasHeight = Math.max(canvasHeight, 450);
    else canvasHeight = 250;
    p.createCanvas(canvasWidth, canvasHeight);
    for (let i = 0; i < numFishes; i++) fishes.push(new Fish(p.random(p.width), p.random(p.height)));
  };

  p.draw = function() {
    p.background(20, 30, 50);
    for (let fish of fishes) {
      fish.show();
      if (isRunning) fish.update();
    }
    if (fishes.length !== numFishes) {
      if (fishes.length < numFishes) {
        for (let i = fishes.length; i < numFishes; i++) fishes.push(new Fish(p.random(p.width), p.random(p.height)));
      } else {
        fishes = fishes.slice(0, numFishes);
      }
    }
  };

  p.updateParameter = function(param, value) {
    if (param === 'fishCount') numFishes = parseInt(value);
    else if (param === 'fishSpeed') { maxSpeed = parseFloat(value); for (let f of fishes) f.maxSpeed = maxSpeed; }
    else if (param === 'simulationRunning') isRunning = value;
    else if (param === 'reset') { fishes = []; for (let i = 0; i < numFishes; i++) fishes.push(new Fish(p.random(p.width), p.random(p.height))); }
  };

  p.windowResized = function() {
    let container = p.canvas?.parentElement;
    if (container) {
      let newWidth = Math.max(container.offsetWidth, 400);
      let newHeight = (window.innerWidth >= 1400) ? Math.max(container.offsetHeight, 450) : 250;
      p.resizeCanvas(newWidth, newHeight);
    }
  };
}
