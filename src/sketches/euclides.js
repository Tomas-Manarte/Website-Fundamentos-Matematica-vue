// euclides.js — P5 sketch (instance mode)
// Visualiza o algoritmo de Euclides (MDC) passo a passo.
// Controlo: botões STEP e RESET (clique). Teclado desativado (por opção).

export default function euclidesSketch(p) {
  let state = {};
  let steps = [];
  let ui = {};

  function getContainer() {
    return (p.canvas && p.canvas.parentElement) || document.querySelector('.p5-container') || document.body;
  }

  function resizeToContainer() {
    // Use a fixed internal canvas resolution to keep layout visually correct,
    // but scale it to the container via CSS so it still fits responsively.
    const FIXED_WIDTH = 720; // internal pixels for drawing
    // Use a taller fixed height so panels drawn at y >= 420 are visible
    const FIXED_HEIGHT = 620; // matches original max height used in layout

    if (!p.canvas) {
      p.createCanvas(FIXED_WIDTH, FIXED_HEIGHT);
    } else {
      p.resizeCanvas(FIXED_WIDTH, FIXED_HEIGHT);
    }

    // Ensure canvas is visually responsive: scale down to container width if needed
    if (p.canvas && p.canvas.style) {
      p.canvas.style.width = '100%';
      p.canvas.style.height = 'auto';
      p.canvas.style.maxWidth = FIXED_WIDTH + 'px';
      p.canvas.style.display = 'block';
    }

    // Ensure the parent container grows to match the displayed canvas height
    // (prevents cropping when the container had fixed/min height or overflow:hidden).
    try {
      const container = getContainer();
      // allow the browser layout to update then measure
      requestAnimationFrame(() => {
        if (p.canvas && p.canvas.getBoundingClientRect && container && container.style) {
          const rect = p.canvas.getBoundingClientRect();
          // set container height to match displayed canvas height (plus small padding)
          const displayedH = Math.ceil(rect.height) + 8;
          container.style.height = displayedH + 'px';
          container.style.minHeight = displayedH + 'px';
        }
      });
    } catch (e) {
      // no-op if measuring fails
    }

    buildUI();
  }

  function resetSim() {
    state = {
      a: 252,
      b: 105,
      q: null,
      r: null,
      done: false,
      msg: 'Clique em STEP para avançar.'
    };
    steps = [];
    computeDivision();
    buildUI();
  }

  function buildUI() {
    const btnW = Math.min(160, Math.max(120, Math.floor(p.width * 0.18)));
    const right = p.width - 24;

    ui.stepBtn = { x: right - btnW, y: 30, w: btnW, h: 44, label: 'STEP' };
    ui.resetBtn = { x: right - btnW, y: 84, w: btnW, h: 44, label: 'RESET' };
  }

  function computeDivision() {
    if (state.b === 0) {
      state.done = true;
      state.msg = 'b = 0. O algoritmo termina (caso degenerado).';
      return;
    }

    state.q = Math.floor(state.a / state.b);
    state.r = state.a % state.b;

    state.msg = state.done
      ? `Terminado: MDC = ${state.b}`
      : 'Divisão pronta. Clique em STEP para registar e avançar.';
  }

  function doStep() {
    if (state.done) return;

    steps.push(`${state.a} = ${state.b} × ${state.q} + ${state.r}`);

    if (state.r === 0) {
      state.done = true;
      state.msg = `Resto = 0. Terminou: MDC = ${state.b}.`;
      return;
    }

    state.a = state.b;
    state.b = state.r;

    computeDivision();
  }

  function hit(btn) {
    return (
      p.mouseX >= btn.x &&
      p.mouseX <= btn.x + btn.w &&
      p.mouseY >= btn.y &&
      p.mouseY <= btn.y + btn.h
    );
  }

  function drawButton(btn, enabled) {
    if (!btn) return;

    const hovering = hit(btn);

    p.noStroke();
    if (!enabled) p.fill(210);
    else p.fill(hovering ? 225 : 235);
    p.rect(btn.x, btn.y, btn.w, btn.h, 10);

    p.stroke(180);
    p.noFill();
    p.rect(btn.x, btn.y, btn.w, btn.h, 10);

    p.noStroke();
    p.fill(enabled ? 30 : 120);
    p.textSize(13);
    p.textAlign(p.CENTER, p.CENTER);
    p.text(btn.label, btn.x + btn.w / 2, btn.y + btn.h / 2);
    p.textAlign(p.LEFT, p.BASELINE);
  }

  function drawHeader() {
    p.fill(20);
    p.textSize(20);
    p.text('Algoritmo de Euclides — Máximo Divisor Comum (MDC)', 24, 38);

    p.fill(90);
    p.textSize(13);
    p.text(
      'Ideia: repetir divisões sucessivas até o resto ser 0. O último b ≠ 0 é o MDC.',
      24,
      60
    );
  }

  function drawCurrentStateCard(contentW) {
    p.noStroke();
    p.fill(255);
    p.rect(24, 90, contentW, 150, 12);

    p.fill(30);
    p.textSize(15);
    p.text('Estado atual', 44, 120);

    p.fill(70);
    p.textSize(12);
    p.text(state.msg, 44, 138);

    p.fill(40);
    p.textSize(14);
    p.text(`a = ${state.a}`, 44, 156);
    p.text(`b = ${state.b}`, 160, 156);

    if (!state.done) {
      p.text(`q = ⌊a / b⌋ = ${state.q}`, 44, 184);
      p.text(`r = a mod b = ${state.r}`, 260, 184);

      p.fill(25);
      p.textSize(14);
      p.text(`Divisão:  ${state.a} = ${state.b} × ${state.q} + ${state.r}`, 44, 214);

      p.fill(90);
      p.textSize(13);
      p.text('Próximo passo: (a, b) ← (b, r)', 44, 234);
    } else {
      p.fill(20);
      p.textSize(15);
      p.text(`Terminado: resto = 0  ⇒  MDC = ${state.b}`, 44, 196);
    }
  }

  function drawLabeledBar(x, y, maxBar, value, maxV, label, variant) {
    const barW = (value / maxV) * maxBar;

    p.noStroke();
    p.fill(235);
    p.rect(x, y, maxBar, 24, 8);

    // tons neutros, discretos
    const shade = variant === 1 ? 170 : variant === 2 ? 120 : 90;
    p.fill(shade);
    p.rect(x, y, barW, 24, 8);

    p.fill(30);
    p.textSize(13);
    p.text(`${label} = ${value}`, x + 8, y + 16);
  }

  function drawBars(contentW) {
    const x = 24;
    const y = 260;
    const panelH = 140;

    p.noStroke();
    p.fill(255);
    p.rect(x, y, contentW, panelH, 12);

    p.fill(30);
    p.textSize(15);
    p.text('Visual (proporções)', x + 20, y + 28);

    const maxV = Math.max(state.a, state.b, 1);
    const maxBar = contentW - 40;

    drawLabeledBar(x + 20, y + 50, maxBar, state.a, maxV, 'a', 1);
    drawLabeledBar(x + 20, y + 90, maxBar, state.b, maxV, 'b', 2);
    if (state.r !== null) drawLabeledBar(x + 20, y + 130, maxBar, state.r, maxV, 'r', 3);
  }

  function drawStepsPanel(contentW) {
    const panelY = 420;
    const panelH = Math.max(90, p.height - panelY - 20);

    p.noStroke();
    p.fill(255);
    p.rect(24, panelY, contentW, panelH, 12);

    p.fill(30);
    p.textSize(15);
    p.text('Histórico de passos', 44, panelY + 30);

    p.textSize(13);

    if (steps.length === 0) {
      p.fill(110);
      p.text('Ainda sem passos. Clique em STEP para registar o primeiro.', 44, panelY + 58);
      return;
    }

    // Mostra as últimas linhas
    const maxLines = Math.floor((panelH - 50) / 20);
    const start = Math.max(0, steps.length - Math.max(1, maxLines));

    p.fill(30);
    let yy = panelY + 58;
    for (let i = start; i < steps.length; i++) {
      p.text(steps[i], 44, yy);
      yy += 20;
    }
  }

  function drawHelpPanel() {
    // Painel à direita (se houver espaço). Se não houver, não desenha.
    const minRightPanelX = 760;
    const rx = Math.max(p.width - 220, minRightPanelX);

    if (rx + 200 > p.width) return; // sem espaço real

    p.noStroke();
    p.fill(255);
    p.rect(rx, 150, 190, 250, 12);

    p.fill(30);
    p.textSize(15);
    p.text('Controlos', rx + 20, 180);

    p.fill(60);
    p.textSize(12);
    p.text('• STEP: avança 1 divisão', rx + 20, 210);
    p.text('• RESET: volta ao início', rx + 20, 230);

    p.fill(30);
    p.textSize(14);
    p.text('O que observar', rx + 20, 280);

    p.fill(60);
    p.textSize(12);
    p.text('• r diminui até chegar a 0', rx + 20, 310);
    p.text('• O último b ≠ 0 é o MDC', rx + 20, 330);
  }

  // --- Lifecycle (P5) ---
  p.setup = function () {
    p.textFont('sans-serif');
    resizeToContainer();
    resetSim();
  };

  p.draw = function () {
    p.background(248);

    // Área principal (deixa zona à direita para botões; em ecrãs pequenos usa quase tudo)
    const contentW = Math.min(720, p.width - 48);

    drawHeader();
    drawCurrentStateCard(contentW);
    drawBars(contentW);
    drawStepsPanel(contentW);

    drawButton(ui.stepBtn, !state.done);
    drawButton(ui.resetBtn, true);

    drawHelpPanel();
  };

  p.mousePressed = function () {
    if (ui.stepBtn && hit(ui.stepBtn) && !state.done) doStep();
    if (ui.resetBtn && hit(ui.resetBtn)) resetSim();
  };



  // API opcional para integração Vue
  p.updateParameter = function (name, value) {
    if (name === 'reset') resetSim();
    if (name === 'step') doStep();
    if (name === 'set' && Array.isArray(value) && value.length >= 2) {
      const na = Math.max(0, parseInt(value[0], 10) || 252);
      const nb = Math.max(0, parseInt(value[1], 10) || 105);
      state.a = na;
      state.b = nb;
      state.done = false;
      steps = [];
      computeDivision();
    }
  };

  p.windowResized = function () {
    resizeToContainer();
  };
}
