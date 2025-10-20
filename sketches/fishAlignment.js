// Fish Alignment (Complete Flocking) - By G. Catoja
console.log("fishAlignment.js a carregar...");

function fishAlignment(p) {
  let fishes = [];
  let numFishes = 50;
  let maxSpeed = 2;
  let isRunning = true; // Btn de play/pause
  
  // Pesos das forças (algoritmo de Reynolds)
  let separationWeight = 1.5;
  let cohesionWeight = 1.0;
  let alignmentWeight = 1.0;
  
  // Raios de percepção
  let separationRadius = 25;
  let cohesionRadius = 50;
  let alignmentRadius = 50;
  
  // Opções de visualização
  let showPerceptionRadius = false;
  let showSeparationRadius = false;
  let showCohesionRadius = false;
  let showAlignmentRadius = false;
  let showVelocityVectors = false;

  // Classe Fish (adaptada para p5.js instance mode)
  class Fish {
    constructor(x, y) {
      this.position = p.createVector(x, y);
      this.velocity = p.createVector(p.random(-1, 1), p.random(-1, 1));
      this.acceleration = p.createVector(0, 0);
      this.maxSpeed = maxSpeed;
      this.maxForce = 0.1;
      this.tailAngle = 0; // Initialize tail angle for wiggling
      this.tailWiggleSpeed = 0.25; // Speed of tail oscillation
    this.tailWiggleAmplitude = p.radians(30); // Max angle of tail wiggle
    }
          
    show() {
        p.push();
        p.translate(this.position.x, this.position.y);
        
        // Rotate to face movement direction
        let angle = this.velocity.heading();
        p.rotate(angle);
        
        // Desenho do peixe vista de cima (elipse + triângulo)
        p.fill(52, 152, 219); // Azul dos peixes
        p.noStroke();
        
        // Corpo do peixe (elipse)
        p.ellipse(0, 0, 16, 8);
        
        // Update tail angle for wiggling effect
        let wiggleSpeed = this.tailWiggleSpeed * (1 + this.velocity.mag() * 0.01);
        this.tailAngle = p.sin(p.frameCount * wiggleSpeed) * this.tailWiggleAmplitude;
        
        // Cauda do peixe
        p.push();
        p.translate(-8, 0); // Move to tail base
        p.rotate(this.tailAngle); // Apply wiggle rotation
        p.beginShape();
        p.vertex(0, 0); // Base of tail (connected to body)
        p.vertex(-6, -4); // Left point of tail
        p.vertex(-6, 4); // Right point of tail
        p.endShape(p.CLOSE);
        p.pop();
        
        p.pop();
      
      // Show perception radius if enabled
      if (showPerceptionRadius) {
        p.push();
        p.noFill();
        p.stroke(100, 150, 255, 100);
        p.strokeWeight(1);
        p.circle(this.position.x, this.position.y, cohesionRadius * 2);
        p.pop();
      }
      
      // Show separation radius if enabled
      if (showSeparationRadius) {
        p.push();
        p.noFill();
        p.stroke(255, 100, 100, 100);
        p.strokeWeight(1);
        p.circle(this.position.x, this.position.y, separationRadius * 2);
        p.pop();
      }
      
      // Show cohesion radius if enabled
      if (showCohesionRadius) {
        p.push();
        p.noFill();
        p.stroke(100, 255, 100, 100);
        p.strokeWeight(1);
        p.circle(this.position.x, this.position.y, cohesionRadius * 2);
        p.pop();
      }
      
      // Show alignment radius if enabled
      if (showAlignmentRadius) {
        p.push();
        p.noFill();
        p.stroke(255, 255, 100, 100);
        p.strokeWeight(1);
        p.circle(this.position.x, this.position.y, alignmentRadius * 2);
        p.pop();
      }
      
      // Show velocity vector if enabled
      if (showVelocityVectors) {
        p.push();
        p.translate(this.position.x, this.position.y);
        p.stroke(255, 255, 0);
        p.strokeWeight(2);
        p.line(0, 0, this.velocity.x * 10, this.velocity.y * 10);
        p.pop();
      }
    }
    
    update() {
      if (!isRunning) return;
      
      // Aplicar regras de Reynolds
      let separation = this.separate();
      let cohesion = this.cohese();
      let alignment = this.align();
      
      // Aplicar pesos às forças
      separation.mult(separationWeight);
      cohesion.mult(cohesionWeight);
      alignment.mult(alignmentWeight);
      
      // Aplicar forças
      this.acceleration.add(separation);
      this.acceleration.add(cohesion);
      this.acceleration.add(alignment);
      
      // Atualizar movimento
      this.velocity.add(this.acceleration);
      this.velocity.limit(this.maxSpeed);
      this.position.add(this.velocity);
      // Reset da aceleração
      this.acceleration.mult(0);
      
      // Wrap around edges - lógica
      if (this.position.x > p.width) this.position.x = 0;
      else if (this.position.x < 0) this.position.x = p.width;
      if (this.position.y > p.height) this.position.y = 0;
      else if (this.position.y < 0) this.position.y = p.height;
    }
    
    // Separação: desviar para evitar sobrelotação de vizinhos locais
    separate() {
      let steer = p.createVector(0, 0);
      let count = 0;
      
      for (let other of fishes) {
        let d = p5.Vector.dist(this.position, other.position);
        if (d > 0 && d < separationRadius) {
          let diff = p5.Vector.sub(this.position, other.position);
          diff.normalize();
          diff.div(d); // Peso inversamente proporcional à distância
          steer.add(diff);
          count++;
        }
      }
      
      if (count > 0) {
        steer.div(count);
        steer.normalize();
        steer.mult(this.maxSpeed);
        let steering = p5.Vector.sub(steer, this.velocity);
        steering.limit(this.maxForce);
        return steering;
      }
      
      return p.createVector(0, 0);
    }
    
    // Coesão: dirigir-se para a posição média dos vizinhos
    cohese() {
      let sum = p.createVector(0, 0);
      let count = 0;
      
      for (let other of fishes) {
        let d = p5.Vector.dist(this.position, other.position);
        if (d > 0 && d < cohesionRadius) {
          sum.add(other.position);
          count++;
        }
      }
      
      if (count > 0) {
        sum.div(count);
        return this.seek(sum);
      }
      
      return p.createVector(0, 0);
    }
    
    // Alinhamento: dirigir-se para a direção média dos vizinhos
    align() {
      let sum = p.createVector(0, 0);
      let count = 0;
      
      for (let other of fishes) {
        let d = p5.Vector.dist(this.position, other.position);
        if (d > 0 && d < alignmentRadius) {
          sum.add(other.velocity);
          count++;
        }
      }
      
      if (count > 0) {
        sum.div(count);
        sum.normalize();
        sum.mult(this.maxSpeed);
        let steer = p5.Vector.sub(sum, this.velocity);
        steer.limit(this.maxForce);
        return steer;
      }
      
      return p.createVector(0, 0);
    }
    
    // Método que calcula e aplica uma força de direcionamento para um alvo
    seek(target) {
      let desired = p5.Vector.sub(target, this.position);
      desired.normalize();
      desired.mult(this.maxSpeed);
      
      let steer = p5.Vector.sub(desired, this.velocity);
      steer.limit(this.maxForce);
      return steer;
    }
  }

  p.setup = function() {
    let container = p.canvas?.parentElement;
    let canvasWidth = container ? container.offsetWidth : 850;
    let canvasHeight = container ? container.offsetHeight : 400;
    
    if (canvasWidth < 400) canvasWidth = 400;
    if (canvasHeight < 250) canvasHeight = 250;
    
    p.createCanvas(canvasWidth, canvasHeight);
    
    // Criar array de peixes
    for (let i = 0; i < numFishes; i++) {
      fishes.push(new Fish(p.random(p.width), p.random(p.height)));
    }
  };

  p.draw = function() {
    // Background azul escuro
    p.background(20, 30, 50);
    
    // Atualizar e mostrar todos os peixes
    for (let fish of fishes) {
      fish.update();
      fish.show();
    }
  };

  // Update functions for external control
  p.updateParameter = function(property, value) {
    switch(property) {
      case 'simulationRunning':
        isRunning = value;
        break;
      case 'fishCount':
        updateFishCount(value);
        break;
      case 'fishSpeed':
        maxSpeed = value;
        for (let fish of fishes) {
          fish.maxSpeed = maxSpeed;
        }
        break;
      case 'forceWeights':
        separationWeight = value.separation || separationWeight;
        cohesionWeight = value.cohesion || cohesionWeight;
        alignmentWeight = value.alignment || alignmentWeight;
        break;
      case 'perceptionRadii':
        separationRadius = value.separation || separationRadius;
        cohesionRadius = value.cohesion || cohesionRadius;
        alignmentRadius = value.alignment || alignmentRadius;
        break;
      case 'visualization':
        showSeparationRadius = value.showSeparationRadius || false;
        showCohesionRadius = value.showCohesionRadius || false;
        showAlignmentRadius = value.showAlignmentRadius || false;
        showVelocityVectors = value.showVelocityVectors || false;
        console.log(`fishAlignment: visualization updated`);
        break;
      case 'showPerceptionRadius':
        showPerceptionRadius = value;
        console.log(`fishAlignment: showPerceptionRadius set to ${showPerceptionRadius}`);
        break;
      case 'reset':
        resetSimulation();
        break;
    }
  };
  
  function updateFishCount(newCount) {
    if (newCount > fishes.length) {
      // Add fish
      for (let i = fishes.length; i < newCount; i++) {
        fishes.push(new Fish(p.random(p.width), p.random(p.height)));
      }
    } else if (newCount < fishes.length) {
      // Remove fish
      fishes.splice(newCount);
    }
    numFishes = newCount;
  }
  
  function resetSimulation() {
    fishes = [];
    for (let i = 0; i < numFishes; i++) {
      fishes.push(new Fish(p.random(p.width), p.random(p.height)));
    }
  }

  p.windowResized = function() {
    let container = p.canvas?.parentElement;
    if (container) {
      let newWidth = Math.max(container.offsetWidth, 400);
      let newHeight = Math.max(container.offsetHeight, 250);
      p.resizeCanvas(newWidth, newHeight);
    }
  };
}

if (typeof window !== "undefined") {
  window.fishAlignment = fishAlignment;
  console.log("fishAlignment registrado globalmente");
}