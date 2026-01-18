export default function(p) {
  let func_num = 1; // Mude para 1, 2 ou 3
  let start_x = -1; // Ponto inicial (agora arrastável em qualquer lugar)
  let x = start_x;  // Valor atual das iterações
  let num_iterations = 0;
  const max_iterations = 10000;
  const tolerance = 0.0001;
  let dragging = false; // Estado de arrasto
  let unitDivisor = 16; // controla o "zoom": maior divisor -> menos zoom (mais unidades visíveis)

  function y(val) {
    if (func_num == 1) {
      return (val + 2) / 2;
    } else if (func_num == 2) {
      return p.cos(val);
    } else if (func_num == 3) {
      return p.exp(-val);
    } else if (func_num == 4) {
      return val*val*val;
    } else if (func_num == 5) {
      return (val + 1/val) / 2;
    } else {
      return val;
    }
  }

  // Texto representativo da função selecionada
  function labelFor(n) {
    switch (n) {
      case 1: return 'f(x) = (x + 2)/2'
      case 2: return 'f(x) = cos(x)'
      case 3: return 'f(x) = exp(-x)'
      case 4: return 'f(x) = x^3'
      case 5: return 'f(x) = ((x + 1)/x)/2'
      default: return 'f(x)'
    }
  }

  function computeFixedPoint() {
    x = start_x;
    num_iterations = 0;
    while (num_iterations < max_iterations && p.abs(y(x) - x) > tolerance) {
      x = y(x);
      num_iterations++;
    }
  }

  function resetStartX() {
    start_x = 0; // Volta para o centro (ou muda para outro valor seguro, ex: -1)
    computeFixedPoint();
  }

  p.setup = function() {
    // criar canvas que preenche o container (largura x altura) evitando esticar pelo CSS
    let cw = 600, ch = 300; // fallback sensato
    try {
      const c = p._userNode || (p.canvas && p.canvas.parentElement);
      if (c) {
        cw = c.clientWidth || cw;
        ch = c.clientHeight || ch; // respeita o wrapper (ex: 300px)
      }
    } catch (e) {}
    // garantir mínimos
    cw = Math.max(300, Math.round(cw));
    ch = Math.max(240, Math.round(ch));
    const cnv = p.createCanvas(cw, ch);
    const parent = p._userNode || (p.canvas && p.canvas.parentElement);
    if (parent) cnv.parent(parent);
    computeFixedPoint(); // Computa inicialmente
  }

  p.windowResized = function() {
    // redimensionar canvas quando a janela/container muda
    try {
      const c = p._userNode || (p.canvas && p.canvas.parentElement);
      if (c) {
        const cw = Math.max(300, Math.round(c.clientWidth || 300));
        const ch = Math.max(240, Math.round(c.clientHeight || 300));
        p.resizeCanvas(cw, ch);
      }
    } catch (e) {}
  }

  p.draw = function() {
    p.background(220);
    p.translate(p.width/2, p.height/2);
    p.scale(1, -1);

    // Unidade gráfica responsiva — quanto maior o divisor, menos zoom
    const unit = p.min(p.width, p.height) / unitDivisor; // pixels por unidade (redução do zoom)

    // Grade com subdivisões (linhas menores) e linhas principais mais visíveis
    const cols = Math.ceil((p.width/2) / unit) + 1;
    const rows = Math.ceil((p.height/2) / unit) + 1;
    const minor = unit / 4; // subdivisões

    // Minor grid (very light)
    p.stroke(235);
    p.strokeWeight(0.4);
    for (let x = -p.width/2; x <= p.width/2; x += minor) {
      p.line(x, -p.height/2, x, p.height/2);
    }
    for (let y = -p.height/2; y <= p.height/2; y += minor) {
      p.line(-p.width/2, y, p.width/2, y);
    }

    // Major grid (soft)
    p.stroke(210);
    p.strokeWeight(0.8);
    for (let i = -cols; i <= cols; i++) {
      const x = i * unit;
      p.line(x, -p.height/2, x, p.height/2);
    }
    for (let j = -rows; j <= rows; j++) {
      const y = j * unit;
      p.line(-p.width/2, y, p.width/2, y);
    }

    // Eixos X e Y (visíveis sobre a grelha)
    p.stroke(0, 0, 0, 120);
    p.strokeWeight(1);
    p.line(-p.width/2, 0, p.width/2, 0); // eixo X
    p.line(0, -p.height/2, 0, p.height/2); // eixo Y

    // y = x
    // diagonal y = x (eixo principal)
    p.stroke(20, 60, 160);
    p.strokeWeight(2);
    p.line(-p.width/2, -p.height/2, p.width/2, p.height/2);

    // Função f(x) — desenhada com escala responsiva para evitar zoom excessivo
    p.stroke(200, 30, 30);
    p.strokeWeight(2);
    p.noFill();
    p.beginShape();
    for (let px = -p.width/2; px < p.width/2; px++) {
      let vx = px / unit;
      let vy = y(vx);
      // Limita valores extremos para manter estabilidade visual
      if (p.abs(vy) > 1000) vy = 1000 * (vy > 0 ? 1 : -1);
      p.vertex(px, vy * unit);
    }
    p.endShape();

    // Teia de aranha (cobweb) clássica — iteração correta: vertical parte de y0
    p.stroke(0, 120, 0, 200);
    p.strokeWeight(2);
    let current = start_x;
    let steps = p.min(num_iterations, 100);
    let y0 = 0; // só no primeiro passo começa no eixo x

    for (let i = 0; i < steps; i++) {
      const fx = y(current);

      // vertical: (x_i, y0) -> (x_i, f(x_i))
      p.line(current * unit, y0 * unit, current * unit, fx * unit);

      // horizontal: (x_i, f(x_i)) -> (f(x_i), f(x_i)) na reta y=x
      p.line(current * unit, fx * unit, fx * unit, fx * unit);

      // próximo passo começa em (x_{i+1}, x_{i+1})
      y0 = fx;
      current = fx;
    }

    // Ponto inicial (arrastável) - desenhado no eixo x (x0, 0)
    let px = p.constrain(start_x * unit, -p.width/2 + 12, p.width/2 - 12); // Garante que fica dentro
    p.fill(255, 165, 0); // Laranja
    p.noStroke();
    p.ellipse(px, 0, 16, 16);

    // Ponto fixo
    if (p.abs(y(x) - x) <= tolerance) {
      p.fill(0, 200, 0);
      p.ellipse(x * unit, x * unit, 12, 12);
    }

    // Textos
    p.push();
    p.scale(1, -1);
    p.fill(0);
    p.textSize(11);
    p.textAlign(p.CENTER);
    p.text("y = x", p.width/2 - 30, -p.height/2 + 20);
    // mostrar expressão/nome da função selecionada
    p.text(labelFor(func_num), p.width/2 - 100, p.height/2 - 12);
    p.textAlign(p.LEFT);
    p.text(`Início x0: ${start_x.toFixed(3)} (arraste o ponto no eixo x)`, -p.width/2 + 10, -p.height/2 + 20);
    if (p.abs(y(x) - x) <= tolerance) {
      p.text(`Fixo: ${x.toFixed(4)} (${num_iterations} iters)`, -p.width/2 + 10, -p.height/2 + 40);
    }
    p.text(`Escala: 1 unidade = ${Math.round(unit)} px`, -p.width/2 + 10, -p.height/2 + 60);
    p.text("Clique 'R' para reposicionar o ponto inicial.", -p.width/2 + 10, p.height/2 - 30);
    p.pop();
  }

  p.mousePressed = function() {
    // Inicia arrasto apenas se o clique ocorreu dentro do canvas
    // (evita que cliques fora da área da simulação alterem o ponto)
    if (typeof p.mouseX === 'number' && typeof p.mouseY === 'number') {
      if (p.mouseX >= 0 && p.mouseX <= p.width && p.mouseY >= 0 && p.mouseY <= p.height) {
        dragging = true;
        // Atualiza imediatamente com a posição do rato
        p.mouseDragged();
        return;
      }
    }
    dragging = false;
  }

  p.mouseDragged = function() {
    // Só arrasta quando o arrasto iniciou no canvas e o rato está dentro do canvas
    if (!dragging) return;
    if (typeof p.mouseX !== 'number' || typeof p.mouseY !== 'number') return;
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

    const unit = p.min(p.width, p.height) / unitDivisor;
    let new_x = (p.mouseX - p.width/2) / unit;
    // Limite amplo, mas evita extremos que quebrem (ex: divisão por zero na func 4)
    if (p.abs(new_x) < 50) { // Domínio grande
      start_x = new_x;
      computeFixedPoint();
    }
  }

  p.mouseReleased = function() {
    dragging = false;
  }

  p.keyPressed = function() {
    if (p.key === 'r' || p.key === 'R') {
      resetStartX();
    }
  }

  // Expor actualização de parâmetros (p.ex. via P5Component)
  p.updateParameter = function(name, value) {
    if (name === 'func_num') {
      func_num = Number(value) || 1;
      computeFixedPoint();
    } else if (name === 'start_x') {
      start_x = Number(value) || 0;
      computeFixedPoint();
    } else if (name === 'unit_divisor' || name === 'zoom') {
      const v = Number(value) || unitDivisor
      // manter valores razoáveis
      unitDivisor = Math.max(2, Math.min(50, Math.round(v)))
    }
  }
}