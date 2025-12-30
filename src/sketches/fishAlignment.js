// Fish Alignment (Complete Flocking) - Module version
console.log("src/sketches/fishAlignment.js loading...");

export default function fishAlignment(p) {
  let fishes = [];
  let numFishes = 50;
  let maxSpeed = 2;
  let isRunning = true;
  let separationWeight = 1.5;
  let cohesionWeight = 1.0;
  let alignmentWeight = 1.0;
  let separationRadius = 25;
  let cohesionRadius = 50;
  let alignmentRadius = 50;
  let showPerceptionRadius = false;
  let showSeparationRadius = false;
  let showCohesionRadius = false;
  let showAlignmentRadius = false;
  let showVelocityVectors = false;

  class Fish {
    constructor(x, y) {
      this.position = p.createVector(x, y);
      this.velocity = p.createVector(p.random(-1, 1), p.random(-1, 1));
      this.acceleration = p.createVector(0, 0);
      this.maxSpeed = maxSpeed;
      this.maxForce = 0.1;
      this.size = 16;
      this.radius = Math.max(8, 4); // approximate collision radius (half width)
      this.tailAngle = 0;
      this.tailWiggleSpeed = 0.15;
      this.tailWiggleAmplitude = p.radians(12);
    }
    show() {
      p.push();
      p.translate(this.position.x, this.position.y);
      let angle = this.velocity.heading();
      p.rotate(angle);
      p.fill(52, 152, 219);
      p.noStroke();
      p.ellipse(0, 0, 16, 8);
      let wiggleSpeed = this.tailWiggleSpeed * (1 + this.velocity.mag() * 0.005);
      this.tailAngle = p.sin(p.frameCount * wiggleSpeed) * this.tailWiggleAmplitude;
      p.push(); p.translate(-8, 0); p.rotate(this.tailAngle); p.beginShape(); p.vertex(0, 0); p.vertex(-6, -4); p.vertex(-6, 4); p.endShape(p.CLOSE); p.pop(); p.pop();
      if (showPerceptionRadius) { p.push(); p.noFill(); p.stroke(100, 150, 255, 100); p.strokeWeight(1); p.circle(this.position.x, this.position.y, cohesionRadius * 2); p.pop(); }
      if (showSeparationRadius) { p.push(); p.noFill(); p.stroke(255, 100, 100, 100); p.strokeWeight(1); p.circle(this.position.x, this.position.y, separationRadius * 2); p.pop(); }
      if (showCohesionRadius) { p.push(); p.noFill(); p.stroke(100, 150, 255, 100); p.strokeWeight(1); p.circle(this.position.x, this.position.y, cohesionRadius * 2); p.pop(); }
      if (showAlignmentRadius) { p.push(); p.noFill(); p.stroke(255, 255, 100, 100); p.strokeWeight(1); p.circle(this.position.x, this.position.y, alignmentRadius * 2); p.pop(); }
      if (showVelocityVectors) { p.push(); p.translate(this.position.x, this.position.y); p.stroke(255, 255, 0); p.strokeWeight(2); p.line(0, 0, this.velocity.x * 10, this.velocity.y * 10); p.pop(); }
    }
    update() {
      if (!isRunning) return;
      let separation = this.separate();
      let cohesion = this.cohese();
      let alignment = this.align();
      separation.mult(separationWeight); cohesion.mult(cohesionWeight); alignment.mult(alignmentWeight);
      this.acceleration.add(separation); this.acceleration.add(cohesion); this.acceleration.add(alignment);
      this.velocity.add(this.acceleration); this.velocity.limit(this.maxSpeed); this.position.add(this.velocity); this.acceleration.mult(0);
      if (this.position.x > p.width) this.position.x = 0; else if (this.position.x < 0) this.position.x = p.width; if (this.position.y > p.height) this.position.y = 0; else if (this.position.y < 0) this.position.y = p.height;
    }
    separate() {
      let steer = p.createVector(0, 0); let count = 0; for (let other of fishes) { let d = p5.Vector.dist(this.position, other.position); let effective = separationRadius + this.radius + (other.radius || 8); if (d > 0 && d < effective) { let diff = p5.Vector.sub(this.position, other.position); diff.normalize(); diff.div(d); steer.add(diff); count++; } }
      if (count > 0) { steer.div(count); steer.normalize(); steer.mult(this.maxSpeed); let steering = p5.Vector.sub(steer, this.velocity); steering.limit(this.maxForce); return steering; } return p.createVector(0, 0);
    }
    cohese() { let sum = p.createVector(0, 0); let count = 0; for (let other of fishes) { let d = p5.Vector.dist(this.position, other.position); if (d > 0 && d < cohesionRadius) { sum.add(other.position); count++; } } if (count > 0) { sum.div(count); return this.seek(sum); } return p.createVector(0, 0); }
    align() { let sum = p.createVector(0, 0); let count = 0; for (let other of fishes) { let d = p5.Vector.dist(this.position, other.position); if (d > 0 && d < alignmentRadius) { sum.add(other.velocity); count++; } } if (count > 0) { sum.div(count); sum.normalize(); sum.mult(this.maxSpeed); let steer = p5.Vector.sub(sum, this.velocity); steer.limit(this.maxForce); return steer; } return p.createVector(0, 0); }
    seek(target) { let desired = p5.Vector.sub(target, this.position); desired.normalize(); desired.mult(this.maxSpeed); let steer = p5.Vector.sub(desired, this.velocity); steer.limit(this.maxForce); return steer; }
  }

  p.setup = function() { let container = p.canvas?.parentElement; let canvasWidth = container ? container.offsetWidth : 850; let canvasHeight = container ? container.offsetHeight : 400; if (canvasWidth < 400) canvasWidth = 400; if (canvasHeight < 250) canvasHeight = 250; p.createCanvas(canvasWidth, canvasHeight); for (let i = 0; i < numFishes; i++) fishes.push(new Fish(p.random(p.width), p.random(p.height))); };

  p.draw = function() { p.background(20, 30, 50); for (let fish of fishes) { fish.update(); fish.show(); } };

  p.updateParameter = function(property, value) { switch(property) { case 'simulationRunning': isRunning = value; break; case 'fishCount': updateFishCount(value); break; case 'fishSpeed': maxSpeed = value; for (let fish of fishes) fish.maxSpeed = maxSpeed; break; case 'forceWeights': separationWeight = value.separation || separationWeight; cohesionWeight = value.cohesion || cohesionWeight; alignmentWeight = value.alignment || alignmentWeight; break; case 'perceptionRadii': separationRadius = value.separation || separationRadius; cohesionRadius = value.cohesion || cohesionRadius; alignmentRadius = value.alignment || alignmentRadius; break; case 'visualization': showSeparationRadius = value.showSeparationRadius || false; showCohesionRadius = value.showCohesionRadius || false; showAlignmentRadius = value.showAlignmentRadius || false; showVelocityVectors = value.showVelocityVectors || false; break; case 'showPerceptionRadius': showPerceptionRadius = value; break; case 'reset': resetSimulation(); break; } };

  function updateFishCount(newCount) { if (newCount > fishes.length) { for (let i = fishes.length; i < newCount; i++) fishes.push(new Fish(p.random(p.width), p.random(p.height))); } else if (newCount < fishes.length) { fishes.splice(newCount); } numFishes = newCount; }
  function resetSimulation() { fishes = []; for (let i = 0; i < numFishes; i++) fishes.push(new Fish(p.random(p.width), p.random(p.height))); }
  p.windowResized = function() { let container = p.canvas?.parentElement; if (container) { let newWidth = Math.max(container.offsetWidth, 400); let newHeight = Math.max(container.offsetHeight, 250); p.resizeCanvas(newWidth, newHeight); } };

}
