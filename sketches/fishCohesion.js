// Fish Cohesion - By G. Catoja
console.log("fishCohesion.js a carregar...");

function fishCohesion(p) {
    let fishes = [];
    let numFishes = 50;
    let maxSpeed = 2;
    let isRunning = true; // BTn de play/pause
    let perceptionRadius = 60; // Aumentado para mais interação
    let maxForce = 0.1;
    let separationWeight = 2.0; // Aumentado para evitar que fiquem num ponto
    let cohesionWeight = 1.5;   // Reduzido ligeiramente
    let repulsionRadiusMultiplier = 0.5; // Controlo do raio de repulsão
    let showPerceptionRadius = false;
    let showCohesionCenter = false;

    // Classe Fish (adaptada para p5.js instance mode)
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
            
            // Raio de perceção só quando explicitamente ativado
            if (showPerceptionRadius) {
                p.push();
                p.noFill();
                p.stroke(52, 152, 219, 50);
                p.strokeWeight(1);
                p.circle(this.position.x, this.position.y, this.perceptionRadius * 2);
                p.pop();
            }
            
            // Centro de coesão só quando explicitamente ativado
            if (showCohesionCenter) {
                let center = this.getCohesionCenter(fishes);
                if (center && p.createVector(0, 0).dist(center) > 0) {
                    p.push();
                    // Apenas o círculo do centro, sem linha
                    p.fill(255, 100, 100, 120);
                    p.noStroke();
                    p.circle(center.x, center.y, 12);
                    
                    // Raio de coesão (círculo em volta do centro)
                    p.noFill();
                    p.stroke(255, 100, 100, 80);
                    p.strokeWeight(2);
                    p.circle(center.x, center.y, 30); // Raio visual de coesão
                    p.pop();
                }
            }
        }

        update(fishes) {
            // Apply the forces correctly
            let separationForce = this.separation(fishes);
            separationForce.mult(separationWeight);
            this.acceleration.add(separationForce);
            
            let cohesionForce = this.cohesion(fishes);
            cohesionForce.mult(cohesionWeight);
            this.acceleration.add(cohesionForce);
            
            this.velocity.add(this.acceleration);
            this.velocity.limit(this.maxSpeed);
            this.position.add(this.velocity);
            // Reset acceleration
            this.acceleration.mult(0);
            
            // Wrap around edges
            if (this.position.x > p.width) this.position.x -= p.width;
            else if (this.position.x < 0) this.position.x += p.width;
            if (this.position.y > p.height) this.position.y -= p.height;
            else if (this.position.y < 0) this.position.y += p.height;
        }

        /**
         * Calculates a steering force to prevent the boid from crowding its neighbors,
         * making the boids steer away from it's neighbours
         *
         * Returns a Vector to move the boid away from nearby neighbors.
         * Returns a zero vector if no neighbors are within range.
         */
        separation(fishes) {
            // Initialize a steering vector to accumulate repulsive forces
            let steer = p.createVector(0, 0);
            let neighbor_count = 0;
            
            // For each fish in range add a vector to the steering vector pointing away from that fish
            for (let other of fishes) {
                let distance = p5.Vector.dist(this.position, other.position);
                let repulsionRadius = this.perceptionRadius * repulsionRadiusMultiplier;
                if (other !== this && distance < repulsionRadius) {
                    let diff = p5.Vector.sub(this.position, other.position);
                    // Apply inverse square law: divide by distance squared to increase repulsion for closer boids
                    diff.div(distance * distance);
                    
                    steer.add(diff);
                    neighbor_count++;
                }
            }
            // If there are neighbors within range, average and adjust the steering force
            if (neighbor_count > 0) {
                steer.div(neighbor_count);
                steer.setMag(this.maxSpeed);
                steer.sub(this.velocity);
                steer.limit(this.maxForce);
            }
            return steer;
        }

        cohesion(fishes) {
            // Move toward the average position of neighbors
            let sum = p.createVector(0, 0);
            let count = 0;
            for (let other of fishes) {
                let d = p5.Vector.dist(this.position, other.position);
                if (other !== this && d < this.perceptionRadius) {
                    sum.add(other.position);
                    count++;
                }
            }
            if (count > 0) {
                sum.div(count);
                sum.sub(this.position);
                sum.setMag(this.maxSpeed);
                sum.sub(this.velocity);
                sum.limit(this.maxForce);
                return sum;
            }
            return p.createVector(0, 0);
        }

        // Método auxiliar para obter o centro de coesão (para visualização)
        getCohesionCenter(fishes) {
            let sum = p.createVector(0, 0);
            let count = 0;
            for (let other of fishes) {
                let d = p5.Vector.dist(this.position, other.position);
                if (other !== this && d < this.perceptionRadius) {
                    sum.add(other.position);
                    count++;
                }
            }
            if (count > 0) {
                sum.div(count);
                return sum;
            }
            return null;
        }
    }

    p.setup = function() {
        console.log("Setup fishCohesion iniciado");
        
        let container = p.canvas?.parentElement || document.querySelector('.p5-container');
        let canvasWidth = container ? container.offsetWidth : 800;
        let canvasHeight = container ? container.offsetHeight : 400;
        
        // Garante dimensoes máx conforme layout
        canvasWidth = Math.max(canvasWidth, 400);
        
        // Altura adaptativa: desktop vs mobile
        if (window.innerWidth >= 1400) {
            // Desktop: altura para combinar exatamente com os controlos
            canvasHeight = Math.max(canvasHeight, 500); // Aumentado para 500px
        } else {
            // Mobile: altura fixa de 250px
            canvasHeight = 250;
        }
        
        p.createCanvas(canvasWidth, canvasHeight);
        console.log(`Canvas criado: ${canvasWidth}x${canvasHeight}`);
        
        // Setup inicial dos peixes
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
        
        // Ajusta num peixes dinâmicamente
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

    // Atualiza params externos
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
        } else if (param === 'cohesionForce') {
            cohesionWeight = parseFloat(value);
        } else if (param === 'perceptionRadius') {
            perceptionRadius = parseFloat(value);
            // Atualiza raio de percepção de todos os peixes
            for (let fish of fishes) {
                fish.perceptionRadius = perceptionRadius;
            }
        } else if (param === 'showPerceptionRadius') {
            showPerceptionRadius = value;
        } else if (param === 'showCohesionCenter') {
            showCohesionCenter = value;
        } else if (param === 'repulsionRadiusMultiplier') {
            repulsionRadiusMultiplier = parseFloat(value);
        } else if (param === 'reset') {
            // Reinicia simul e reseta todos os valores
            fishes = [];
            numFishes = 50;
            maxSpeed = 2;
            separationWeight = 2.0;  // Valores corrigidos
            cohesionWeight = 1.5;
            perceptionRadius = 60;
            repulsionRadiusMultiplier = 0.5; // Reset do multiplicador
            showPerceptionRadius = false;
            showCohesionCenter = false;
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
                // Desktop: altura para combinar exatamente com controlos
                newHeight = Math.max(container.offsetHeight, 500); // Aumentado para 500px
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
    window.fishCohesion = fishCohesion;
    console.log("fishCohesion registrado globalmente");
}