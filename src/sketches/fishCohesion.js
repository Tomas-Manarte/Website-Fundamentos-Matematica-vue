// Fish Cohesion - Module version
console.log("src/sketches/fishCohesion.js loading...");

export default function fishCohesion(p) {
    let fishes = [];
    let numFishes = 50;
    let maxSpeed = 2;
    let isRunning = true;
    let perceptionRadius = 60;
    let maxForce = 0.1;
    let separationWeight = 2.0;
    let cohesionWeight = 1.5;
    let repulsionRadiusMultiplier = 0.5;
    let showPerceptionRadius = false;
    let showRepulsionRadius = false;
    let showCohesionCenter = false;

    class Fish {
        constructor(x, y) {
            this.position = p.createVector(x, y);
            this.velocity = p.createVector(p.random(-1, 1), p.random(-1, 1));
            this.acceleration = p.createVector(0, 0);
            this.maxSpeed = maxSpeed;
            this.perceptionRadius = perceptionRadius;
            this.maxForce = maxForce;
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
            if (showPerceptionRadius) { p.push(); p.noFill(); p.stroke(52, 152, 219, 50); p.strokeWeight(1); p.circle(this.position.x, this.position.y, this.perceptionRadius * 2); p.pop(); }
            if (showRepulsionRadius) { let repulsionRadius = this.perceptionRadius * repulsionRadiusMultiplier; p.push(); p.noFill(); p.stroke(255, 100, 100, 80); p.strokeWeight(1); p.circle(this.position.x, this.position.y, repulsionRadius * 2); p.pop(); }
            if (showCohesionCenter) {
                let center = this.getCohesionCenter(fishes);
                if (center && p.createVector(0, 0).dist(center) > 0) { p.push(); p.fill(255, 100, 100, 120); p.noStroke(); p.circle(center.x, center.y, 12); p.pop(); }
            }
        }
        update(fishes) {
            let separationForce = this.separation(fishes); separationForce.mult(separationWeight); this.acceleration.add(separationForce);
            let cohesionForce = this.cohesion(fishes); cohesionForce.mult(cohesionWeight); this.acceleration.add(cohesionForce);
            this.velocity.add(this.acceleration); this.velocity.limit(this.maxSpeed); this.position.add(this.velocity); this.acceleration.mult(0);
            if (this.position.x > p.width) this.position.x -= p.width; else if (this.position.x < 0) this.position.x += p.width; if (this.position.y > p.height) this.position.y -= p.height; else if (this.position.y < 0) this.position.y += p.height;
        }
        separation(fishes) {
            let steer = p.createVector(0, 0); let neighbor_count = 0; for (let other of fishes) { let distance = p5.Vector.dist(this.position, other.position); let repulsionRadius = this.perceptionRadius * repulsionRadiusMultiplier; let effective = repulsionRadius + this.radius + (other.radius || 8); if (other !== this && distance < effective) { let diff = p5.Vector.sub(this.position, other.position); diff.div(distance * distance); steer.add(diff); neighbor_count++; } }
            if (neighbor_count > 0) { steer.div(neighbor_count); steer.setMag(this.maxSpeed); steer.sub(this.velocity); steer.limit(this.maxForce); }
            return steer;
        }
        cohesion(fishes) {
            let sum = p.createVector(0, 0); let count = 0; for (let other of fishes) { let d = p5.Vector.dist(this.position, other.position); if (other !== this && d < this.perceptionRadius) { sum.add(other.position); count++; } }
            if (count > 0) { sum.div(count); sum.sub(this.position); sum.setMag(this.maxSpeed); sum.sub(this.velocity); sum.limit(this.maxForce); return sum; }
            return p.createVector(0, 0);
        }
        getCohesionCenter(fishes) { let sum = p.createVector(0, 0); let count = 0; for (let other of fishes) { let d = p5.Vector.dist(this.position, other.position); if (other !== this && d < this.perceptionRadius) { sum.add(other.position); count++; } } if (count > 0) { sum.div(count); return sum; } return null; }
    }

    p.setup = function() { let container = p.canvas?.parentElement || document.querySelector('.p5-container'); let canvasWidth = container ? container.offsetWidth : 800; let canvasHeight = container ? container.offsetHeight : 400; canvasWidth = Math.max(canvasWidth, 400); if (window.innerWidth >= 1400) canvasHeight = Math.max(canvasHeight, 500); else canvasHeight = 250; p.createCanvas(canvasWidth, canvasHeight); for (let i = 0; i < numFishes; i++) fishes.push(new Fish(p.random(p.width), p.random(p.height))); };

    p.draw = function() { p.background(20, 30, 50); for (let fish of fishes) { fish.show(); if (isRunning) fish.update(fishes); } if (fishes.length !== numFishes) { if (fishes.length < numFishes) { for (let i = fishes.length; i < numFishes; i++) fishes.push(new Fish(p.random(p.width), p.random(p.height))); } else { fishes = fishes.slice(0, numFishes); } } };

    p.updateParameter = function(param, value) { if (param === 'fishCount') { numFishes = parseInt(value); } else if (param === 'fishSpeed') { maxSpeed = parseFloat(value); for (let fish of fishes) fish.maxSpeed = maxSpeed; } else if (param === 'simulationRunning') isRunning = value; else if (param === 'separationForce') { separationWeight = parseFloat(value); } else if (param === 'cohesionForce') { cohesionWeight = parseFloat(value); } else if (param === 'perceptionRadius') { perceptionRadius = parseFloat(value); for (let fish of fishes) fish.perceptionRadius = perceptionRadius; } else if (param === 'showPerceptionRadius') { showPerceptionRadius = value; } else if (param === 'showRepulsionRadius') { showRepulsionRadius = value; } else if (param === 'showCohesionCenter') { showCohesionCenter = value; } else if (param === 'repulsionRadiusMultiplier') { repulsionRadiusMultiplier = parseFloat(value); } else if (param === 'reset') { fishes = []; numFishes = 50; maxSpeed = 2; separationWeight = 2.0; cohesionWeight = 1.5; perceptionRadius = 60; repulsionRadiusMultiplier = 0.5; showPerceptionRadius = false; showRepulsionRadius = false; showCohesionCenter = false; for (let i = 0; i < numFishes; i++) fishes.push(new Fish(p.random(p.width), p.random(p.height))); } };

    p.windowResized = function() { let container = p.canvas?.parentElement; if (container) { let newWidth = Math.max(container.offsetWidth, 400); let newHeight; if (window.innerWidth >= 1400) { newHeight = Math.max(container.offsetHeight, 500); } else { newHeight = 250; } p.resizeCanvas(newWidth, newHeight); } };

}
