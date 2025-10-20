// Fish Separation - By G. Catoja
console.log("fishSeparation.js a carregar...");

function fishSeparation(p) {
    let fishes = [];
    let numFishes = 50;
    let maxSpeed = 2;
    let isRunning = true; // BTn de play/pause
    let perceptionRadius = 50;
    let maxForce = 0.1;
    let separationWeight = 1.5;
    let repulsionRadiusMultiplier = 0.5;
    let showPerceptionRadius = false;
    let showRepulsionRadius = false;

    // Classe Fish (adaptada para p5.js instance mode
    class Fish {
        constructor(x, y) {
            this.position = p.createVector(x, y);
            this.velocity = p.createVector(p.random(-1, 1), p.random(-1, 1));
            this.acceleration = p.createVector(0, 0);
            this.maxSpeed = maxSpeed;
            // raio onde o peixe detecta outros peixes
            this.perceptionRadius = perceptionRadius;
            // Limita as forças aplicadas pra não serem mt fortes
            this.maxForce = maxForce;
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
            
            // Raios só quando explicitamente ativados
            if (showPerceptionRadius) {
                p.push();
                p.noFill();
                p.stroke(52, 152, 219, 50);
                p.strokeWeight(1);
                p.circle(this.position.x, this.position.y, this.perceptionRadius * 2);
                p.pop();
            }
            
            if (showRepulsionRadius) {
                p.push();
                p.noFill();
                p.stroke(255, 100, 100, 50);
                p.strokeWeight(1);
                let repulsionRadius = (this.perceptionRadius / 2) * repulsionRadiusMultiplier;
                p.circle(this.position.x, this.position.y, repulsionRadius * 2);
                p.pop();
            }
        }

        update(fishes) {
            // Set the weight of each force - lógica 
            let separation_weight = separationWeight;

            // Apply the forces - lógica 
            this.acceleration.add(this.separation(fishes).mult(separation_weight));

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

  
        separation(fishes) {
            // Init steering vector pra accumular forças repulsivas
            let steer = p.createVector(0, 0);
            let neighbor_count = 0;
            
            // Calcula raio de repulsão baseado no multiplicador
            let repulsionRadius = (this.perceptionRadius / 2) * repulsionRadiusMultiplier;

            // Pra cada peixe no range add um vector ao steering vector apontando longe desse peixe
            for (let other of fishes) {
                let distance = p5.Vector.dist(this.position, other.position);
                if (other !== this && distance < repulsionRadius) {
                    let diff = p5.Vector.sub(this.position, other.position);
                    // Apply inverse square law: divide by distance squared para aumentar repulsão pra boids mais próximos
                    diff.div(distance * distance);

                    steer.add(diff);
                    neighbor_count++;
                }
            }
            // Se há vizinhos no range, average e ajusta a steering force
            if (neighbor_count > 0) {
                steer.div(neighbor_count);
                steer.setMag(this.maxSpeed);
                steer.sub(this.velocity);
                steer.limit(this.maxForce);
            }
            return steer;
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
        
        // Draw com controlos
        for (let fish of fishes) {
            fish.show();
            if (isRunning) {
                fish.update(fishes);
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
        } else if (param === 'separationForce') {
            separationWeight = parseFloat(value);
        } else if (param === 'perceptionRadius') {
            perceptionRadius = parseFloat(value);
            // Atualiza raio de percepção de todos os peixes
            for (let fish of fishes) {
                fish.perceptionRadius = perceptionRadius;
            }
        } else if (param === 'repulsionRadiusMultiplier') {
            repulsionRadiusMultiplier = parseFloat(value);
        } else if (param === 'showPerceptionRadius') {
            showPerceptionRadius = value;
        } else if (param === 'showRepulsionRadius') {
            showRepulsionRadius = value;
        } else if (param === 'reset') {
            // Reinicia simul e reseta todos os valores
            fishes = [];
            numFishes = 50;
            maxSpeed = 2;
            separationWeight = 1.5;
            perceptionRadius = 50;
            repulsionRadiusMultiplier = 0.5;
            showPerceptionRadius = false;
            showRepulsionRadius = false;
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
                // Altura fixa p/ mobile
                newHeight = 250;
            }
            
            p.resizeCanvas(newWidth, newHeight);
            console.log(`Canvas redimensionado: ${newWidth}x${newHeight}`);
        }
    };
}

// Registrar globalmente
if (typeof window !== "undefined") {
    window.fishSeparation = fishSeparation;
    console.log("fishSeparation registrado globalmente");
}
