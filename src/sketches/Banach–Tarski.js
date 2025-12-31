/*  Banach–Tarski (Ilustração) — p5.js 2D (modo instância)
   Conversão para export default function(p) { ... } para ser usada pelo P5Component.
*/

export default function(p) {
  let W = 820, H = 520;
  let R = 120;                 // raio do disco (reduced)
  let center;                  // centro inicial
  let leftC, rightC;           // centros dos discos de destino
  const pts = [];              // pontos/“átomos”
  let step = 0;                // 0: disco; 1: 5 subconjuntos; 2/3/4: rearranjos
  let showHelp = false;

  const PIECES = 5;            // “cinco pedaços” (metáfora)
  const COLORS = [
    '#7dd3fc', '#fda4af', '#c4b5fd', '#86efac', '#fde68a'
  ];

  // PRNG determinístico para repartições/mapeamentos estáveis
  function mulberry32(a) {
    return function() {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t ^= t + Math.imul(t ^ t >>> 7, 61 | t);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  // gera N pontos uniformes no disco (método da raiz)
  function randomPointInDisk(rand, radius) {
    const u = rand();
    const v = rand();
    const r = Math.sqrt(u) * radius;
    const theta = 2 * Math.PI * v;
    return p.createVector(r * Math.cos(theta), r * Math.sin(theta));
  }

  // cria mapeamento “equidistribuído” index→posição no disco alvo
  function targetMap(count, centerVec, radius) {
    const golden = (Math.sqrt(5) - 1) / 2; // ~0.618...
    const pos = [];
    for (let k = 0; k < count; k++) {
      const t = k + 0.5;
      const theta = 2 * Math.PI * ((t * golden) % 1);
      const r = radius * Math.sqrt(t / count);
      pos.push(p.createVector(centerVec.x + r * Math.cos(theta), centerVec.y + r * Math.sin(theta)));
    }
    return pos;
  }

  // cada ponto saberá o seu “pedaço” e o alvo atual
  class Atom {
    constructor(px, py, pieceIndex, idxInPiece) {
      this.p = p.createVector(px, py);
      this.v = p.createVector(0, 0);
      this.piece = pieceIndex;      // 0..PIECES-1
      this.intra = idxInPiece;      // posição no pedaço
      this.tgt = this.p.copy();     // alvo corrente
      this.base = this.p.copy();    // posição inicial (para step 0)
      this.c = p.color(COLORS[pieceIndex]);
    }
    draw() {
      p.noStroke();
      p.fill(this.c);
      p.circle(this.p.x, this.p.y, 2.2);
    }
    update() {
      // interpola suavemente para o alvo
      this.p.lerp(this.tgt, 0.08);
    }
  }

  p.setup = function() {
    p.createCanvas(W, H);
    center = p.createVector(W/2, H/2);
    leftC  = p.createVector(W/2 - 150, H/2);
    rightC = p.createVector(W/2 + 150, H/2);

    const N = 6500; // nº de pontos (visuais)
    const rand = mulberry32(1234567);

    const pieceBuckets = Array.from({length: PIECES}, () => []);
    for (let i = 0; i < N; i++) {
      const q = randomPointInDisk(rand, R);
      const ang = (Math.atan2(q.y, q.x) + Math.PI) / (2 * Math.PI); // 0..1
      const rh = (Math.floor((q.x*q.y) % 97) & 7) / 8;               // ruído discreto
      const raw = (ang + rh) % 1.0;
      const piece = Math.floor(raw * PIECES) % PIECES;
      const idxInPiece = pieceBuckets[piece].length;
      const atom = new Atom(center.x + q.x, center.y + q.y, piece, idxInPiece);
      pieceBuckets[piece].push(atom);
      pts.push(atom);
    }

    const leftPieces = [0, 1];
    const rightPieces = [2, 3, 4];

    const leftCount = leftPieces.reduce((s, k) => s + pieceBuckets[k].length, 0);
    const rightCount = rightPieces.reduce((s, k) => s + pieceBuckets[k].length, 0);

    const leftTargets = targetMap(leftCount, leftC, R);
    const rightTargets = targetMap(rightCount, rightC, R);

    let cursor = 0;
    for (const k of leftPieces) {
      for (const a of pieceBuckets[k]) {
        a.leftTgt = leftTargets[cursor++];
      }
    }
    cursor = 0;
    for (const k of rightPieces) {
      for (const a of pieceBuckets[k]) {
        a.rightTgt = rightTargets[cursor++];
      }
    }

    const singleTargets = targetMap(pts.length, center, R);
    for (let i = 0; i < pts.length; i++) {
      pts[i].homeTgt = singleTargets[i];
    }

    p.textFont('sans-serif'); // fonte padrão do 2D
    p.textSize(13);
  };

  p.draw = function() {
    p.background('#0b0c1a');
    drawFrame();

    switch (step) {
      case 0: drawStep0(); break;
      case 1: drawStep1(); break;
      case 2: drawStep2(); break;
      case 3: drawStep3(); break;
      case 4: drawStep4(); break;
    }

    if (showHelp) drawHelp();
  };

  function drawFrame() {
    p.noFill();
    p.stroke(255, 40);
    p.strokeWeight(1.2);
    p.circle(center.x, center.y, 2 * R);
    p.circle(leftC.x, leftC.y, 2 * R);
    p.circle(rightC.x, rightC.y, 2 * R);
  }

  function drawCaption(title, lines) {
    const pad = 10;
    const w = 780, h = 88;
    const x = 20;
    p.noStroke();
    p.fill(255, 10);
    p.rect(x, H - h - 20, w, h, 10);
    p.fill('#eaeaea');
    p.textStyle(p.BOLD);
    p.text(title, x + pad, H - h - 20 + pad + 2);
    p.textStyle(p.NORMAL);
    let yy = H - h - 20 + pad + 22;
    for (const line of lines) {
      p.text(line, x + pad, yy);
      yy += 16;
    }
  }

  function drawHelp() {
    const lines = [
      'ESPAÇO — avançar para a etapa seguinte (ou clique na simulação)',
      'H — mostrar/ocultar esta janela de ajuda',
      'Esta é uma ilustração. Usa muitos pontos e permutações para dar intuição.',
      'Mostra como um disco pode ser partido e as partes permutadas para reagrupamento.'
    ];
    drawCaption('Ajuda', lines);
  }

  function drawStep0() {
    for (const a of pts) {
      a.tgt = a.base;
      a.update();
      p.noStroke(); p.fill('#9aa4ff');
      p.circle(a.p.x, a.p.y, 2.0);
    }
    drawCaption(
      'Etapa 0 — Disco inicial (ilustração)',
      [
        'Este disco representa, em 2D, a esfera usada na explicação.',
        'A ilustração usa 5 subconjuntos densos (metáfora dos cinco pedaços).',
        'Clique na simulação ou prima ESPAÇO para avançar.'
      ]
    );
  }

  function drawStep1() {
    for (const a of pts) {
      a.tgt = a.base;
      a.update();
      a.draw();
    }
    drawCaption(
      'Etapa 1 — Decomposição em 5 subconjuntos densos',
      [
        'Colorimos os pontos por uma regra que mistura as cores de forma muito uniforme.',
        'Cada cor aparece em qualquer região do disco (são densas).',
        'Na prova formal, os pedaços são não-mensuráveis e requerem o Axioma da Escolha.'
      ]
    );
  }

  function drawStep2() {
    for (const a of pts) {
      a.tgt = (a.piece === 0 || a.piece === 1) ? a.leftTgt : a.rightTgt;
      a.update();
      a.draw();
    }
    drawCaption(
      'Etapa 2 — Rearranjo por rotações/permutações',
      [
        'Aqui os pontos são permutados (metáfora: rotações) sem esticar nem comprimir.',
        'Algumas partes juntam-se para formar um disco à esquerda, outras para o da direita.',
        'Visualmente dá a sensação de “duplicar” o disco — é essa a intuição do paradoxo.'
      ]
    );
  }

  function drawStep3() {
    for (const a of pts) {
      a.tgt = a.homeTgt;
      a.update();
      a.draw();
    }
    drawCaption(
      'Etapa 3 — Comparação: reconstrução de um disco',
      [
        'Permutamos os pontos para voltar a formar um único disco.',
        'Isto mostra que cada parte está muito espalhada e pode contribuir para reconstruir a forma.',
        'Clique/ESPAÇO para avançar e ver a nota sobre limites desta ilustração.'
      ]
    );
  }

  function drawStep4() {
    for (const a of pts) {
      a.tgt = (a.piece === 0 || a.piece === 1) ? a.leftTgt : a.rightTgt;
      a.update();
      a.draw();
    }
    drawCaption(
      'Etapa 4 — Limitações desta ilustração',
      [
        'Isto não duplica massa ou área — são apenas pontos visuais permutados.',
        'A prova matemática envolve conjuntos não-mensuráveis e o Axioma da Escolha.',
        'Computadores não conseguem construir esses conjuntos explicitamente; isto é apenas intuição.'
      ]
    );
  }

  p.keyPressed = function() {
    if (p.key === ' ') {
      step = (step + 1) % 5;
    } else if (p.key === 'h' || p.key === 'H') {
      showHelp = !showHelp;
    }
  };

  // Allow clicking the canvas to advance steps (keeps keyboard control)
  p.mousePressed = function(event) {
    // Only advance if click occurred inside the canvas bounds
    if (p.mouseX >= 0 && p.mouseX <= p.width && p.mouseY >= 0 && p.mouseY <= p.height) {
      step = (step + 1) % 5;
    }
  };

}
