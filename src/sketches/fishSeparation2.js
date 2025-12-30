// Fish Separation (clean) - no perception radius, uses repulsionBase
console.log("src/sketches/fishSeparation2.js loading...");

export default function fishSeparation2(p) {
  let fishes = [];
  let numFishes = 50;
  let maxSpeed = 2;
  let isRunning = true;
  let repulsionBase = 100;
  let separationWeight = 1.5;
  let repulsionRadiusMultiplier = 0.5;
  let showRepulsionRadius = false;

  class Fish {
    constructor(x, y) {
      this.position = p.createVector(x, y);
      this.velocity = p.createVector(p.random(-1, 1), p.random(-1, 1));
      this.acceleration = p.createVector(0, 0);
      this.maxSpeed = maxSpeed;
      this.maxForce = 0.1;
      this.size = 16;
      this.radius = 8;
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
      // draw repulsion radius if requested (use diameter)
      if (showRepulsionRadius) {
        p.push();
        p.noFill();
        p.stroke(255, 100, 100, 80);
        p.strokeWeight(1);
        let repulsionRadius = repulsionBase * repulsionRadiusMultiplier;
        p.circle(this.position.x, this.position.y, repulsionRadius * 2);
        p.pop();
      }
    }
    update(fishes) {
      this.acceleration.add(this.separation(fishes).mult(separationWeight));
      this.velocity.add(this.acceleration);
      this.velocity.limit(this.maxSpeed);
      this.position.add(this.velocity);
      this.acceleration.mult(0);
      if (this.position.x > p.width) this.position.x -= p.width;
      else if (this.position.x < 0) this.position.x += p.width;
      if (this.position.y > p.height) this.position.y -= p.height;
      else if (this.position.y < 0) this.position.y += p.height;
    }
    separation(fishes) {
      let steer = p.createVector(0, 0);
      let count = 0;
      let repulsionRadius = repulsionBase * repulsionRadiusMultiplier;
      for (let other of fishes) {
        let d = p5.Vector.dist(this.position, other.position);
        let effective = repulsionRadius + this.radius + (other.radius || 8);
        if (other !== this && d < effective) {
          let diff = p5.Vector.sub(this.position, other.position);
          diff.div(d * d);
          steer.add(diff);
          count++;
        }
      }
      if (count > 0) {
        steer.div(count);
        steer.setMag(this.maxSpeed);
        steer.sub(this.velocity);
        steer.limit(this.maxForce);
      }
      return steer;
    }
  }

  p.setup = function () {
    let container = p.canvas?.parentElement;
    let w = container ? container.offsetWidth : 800;
    let h = container ? container.offsetHeight : 400;
    p.createCanvas(Math.max(w, 400), window.innerWidth >= 1400 ? Math.max(h, 450) : 250);
    for (let i = 0; i < numFishes; i++) fishes.push(new Fish(p.random(p.width), p.random(p.height)));
  };

  p.draw = function () {
    p.background(20, 30, 50);
    for (let f of fishes) { f.show(); if (isRunning) f.update(fishes); }
    // ensure list matches requested count
    if (fishes.length !== numFishes) {
      if (fishes.length < numFishes) {
        for (let i = fishes.length; i < numFishes; i++) fishes.push(new Fish(p.random(p.width), p.random(p.height)));
      } else {
        fishes = fishes.slice(0, numFishes);
      }
    }
  };

  p.updateParameter = function (param, value) {
    // debug log to confirm incoming parameters
    console.log('fishSeparation2.updateParameter', param, value);
    if (param === 'fishCount') { numFishes = parseInt(value); }
    else if (param === 'fishSpeed' || param === 'maxSpeed') {
      maxSpeed = parseFloat(value);
      for (let f of fishes) {
        f.maxSpeed = maxSpeed;
      }
      // log first fish speed for debugging
      if (fishes.length > 0) console.log('new maxSpeed', maxSpeed, 'firstFishVel', fishes[0].velocity.mag());
    }
    else if (param === 'simulationRunning') isRunning = value;
    else if (param === 'repulsionRadiusMultiplier') repulsionRadiusMultiplier = parseFloat(value);
    else if (param === 'separationForce') separationWeight = parseFloat(value);
    else if (param === 'showRepulsionRadius') showRepulsionRadius = value;
    else if (param === 'reset') {
      fishes = []; numFishes = 50; maxSpeed = 2; separationWeight = 1.5; repulsionRadiusMultiplier = 0.5; for (let i = 0; i < numFishes; i++) fishes.push(new Fish(p.random(p.width), p.random(p.height))); }
  };

  p.windowResized = function () { let c = p.canvas?.parentElement; if (c) p.resizeCanvas(Math.max(c.offsetWidth, 400), (window.innerWidth >= 1400) ? Math.max(c.offsetHeight, 450) : 250); };
}
