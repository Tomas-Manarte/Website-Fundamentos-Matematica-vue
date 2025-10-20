// Fish Random Movement - By G. Catoja
console.log("fishRandomMovement.js a carregar...");

function fishRandomMovement(p) {
  let fishes = [];
  let numFishes = 50;
  let maxSpeed = 2;
  let isRunning = true; // BTn de play/pause

  // Classe Fish  (adaptada para p5.js instance mode
  class Fish {
    constructor(x, y) {
      this.position = p.createVector(x, y);
      this.velocity = p.createVector(p.random(-1, 1), p.random(-1, 1));
      this.acceleration = p.createVector(0, 0);
      this.maxSpeed = maxSpeed;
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
    }
    
    update() {
      // Adicionar movimento random constante 
      let randomForce = p.createVector(p.random(-0.1, 0.1), p.random(-0.1, 0.1));
      this.acceleration.add(randomForce);
      
      // Lógica 
      this.velocity.add(this.acceleration);
      this.velocity.limit(this.maxSpeed);
      this.position.add(this.velocity);
      // Reset aceleration
      this.acceleration.mult(0);
      
      // Wrap around edges - lógica 
      if (this.position.x > p.width) this.position.x -= p.width;
      else if (this.position.x < 0) this.position.x += p.width;
      if (this.position.y > p.height) this.position.y -= p.height;
      else if (this.position.y < 0) this.position.y += p.height;
    }
  }

  p.setup = function() {
    // Canvas responsivo - adapta-se ao container
    let container = p.canvas?.parentElement;
    let canvasWidth = container ? container.offsetWidth : 850;
    let canvasHeight = container ? container.offsetHeight : 400;
    
        // Garante dimensoes máx conforme layout
        canvasWidth = Math.max(canvasWidth, 400);
        
        // Altura adaptativa: desktop vs mobile
        if (window.innerWidth >= 1400) {
            // Desktop: altura mínima para combinar com controlos
            canvasHeight = Math.max(canvasHeight, 450);
        } else {
            // Mobile: altura fixa de 250px
            canvasHeight = 250;
        }
        
        p.createCanvas(canvasWidth, canvasHeight);
        console.log(`Canvas criado: ${canvasWidth}x${canvasHeight}`);
        
        // Setup 
        for (let i = 0; i < numFishes; i++) {
            fishes.push(new Fish(p.random(p.width), p.random(p.height)));
        }
  };

  p.draw = function() {
    // Background azul escuro igual à simulação completa
    p.background(20, 30, 50);
    
    // Draw  com controlos
    for (let fish of fishes) {
      fish.show();
      if (isRunning) {
        fish.update();
      }
    }
    
    // Ajusta num peixes 
    if (fishes.length !== numFishes) {
      if (fishes.length < numFishes) {
        // Add peixes
        for (let i = fishes.length; i < numFishes; i++) {
          fishes.push(new Fish(p.random(p.width), p.random(p.height)));
        }
      } else {
        // Delete peixes
        fishes = fishes.slice(0, numFishes);
      }
    }
  };

  // Atualiza params extern
  p.updateParameter = function(param, value) {
    if (param === 'fishCount') {
      numFishes = parseInt(value);
    } else if (param === 'fishSpeed') {
      maxSpeed = parseFloat(value);
      // Atualiza velocidade máx dos peixes
      for (let fish of fishes) {
        fish.maxSpeed = maxSpeed;
      }
    } else if (param === 'simulationRunning') {
      isRunning = value;
    } else if (param === 'reset') {
      // Reinicia simul
      fishes = [];
      for (let i = 0; i < numFishes; i++) {
        fishes.push(new Fish(p.random(p.width), p.random(p.height)));
      }
    }
  };

  // Redimensiona canvas quando a janela muda
  p.windowResized = function() {
    let container = p.canvas?.parentElement;
    if (container) {
      let newWidth = Math.max(container.offsetWidth, 400);
      let newHeight;
      
      // Altura adaptatvel baseada no ecra
      if (window.innerWidth >= 1400) {
        // Desktop: altura flexível, mínimo para combinar com controlos
        newHeight = Math.max(container.offsetHeight, 450);
      } else {
        // Altura fixa  p/ mobile
        newHeight = 250;
      }
      
      p.resizeCanvas(newWidth, newHeight);
      console.log(`Canvas redimensionado: ${newWidth}x${newHeight}`);
    }
  };
}


if (typeof window !== "undefined") {
    window.fishRandomMovement = fishRandomMovement;
    console.log("fishRandomMovement registrado globalmente");
}
