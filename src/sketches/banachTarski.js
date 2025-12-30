/*  Banach–Tarski (Ilustração) — p5.js 2D
    Controlo:
      ESPAÇO: próximo passo (0..4)
      H: ajuda
    Evita WEBGL e fontes externas; não usa nomes reservados (como 'id').
*/

let W = 820, H = 520;
let R = 170;                 // raio do disco
let center;                  // centro inicial
let leftC, rightC;           // centros dos discos de destino
let pts = [];                // pontos/“átomos”
let step = 0;                // 0: disco; 1: 5 subconjuntos; 2/3/4: rearrumações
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
  return createVector(r * Math.cos(theta), r * Math.sin(theta));
}

// cria mapeamento “equidistribuído” index→posição no disco alvo
function targetMap(count, centerVec, radius) {
  // sequência de “amostragem” quase uniforme por espiral
  const golden = (Math.sqrt(5) - 1) / 2; // ~0.618...
  const pos = [];
  for (let k = 0; k < count; k++) {
    const t = k + 0.5;
    const theta = 2 * Math.PI * ((t * golden) % 1);
    const r = radius * Math.sqrt(t / count);
    pos.push(p5.Vector.add(centerVec, createVector(r * Math.cos(theta), r * Math.sin(theta))));
  }
  return pos;
}

// cada ponto saberá o seu “pedaço” e o alvo atual
class Atom {
  constructor(px, py, pieceIndex, idxInPiece) {
    this.p = createVector(px, py);
    this.v = createVector(0, 0);
    this.piece = pieceIndex;      // 0..PIECES-1
    this.intra = idxInPiece;      // posição no pedaço
    this.tgt = this.p.copy();     // alvo corrente
    this.base = this.p.copy();    // posição inicial (para step 0)
    this.c = color(COLORS[pieceIndex]);
  }
  draw() {
    noStroke();
    fill(this.c);
    circle(this.p.x, this.p.y, 2.2);
  }
  update() {
    // interpola suavemente para o alvo
    this.p.lerp(this.tgt, 0.08);
  }
}

function setup() {
  createCanvas(W, H);
  center = createVector(W/2, H/2);
  leftC  = createVector(W/2 - 210, H/2);
  rightC = createVector(W/2 + 210, H/2);

  const N = 6500; // nº de pontos (visuais)
  const rand = mulberry32(1234567);

  // atribuímos “pedaços” por um hash geométrico (intercalados e densos)
  // regra: piece = floor( (angle + radial_hash) * PIECES ) mod PIECES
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

  // pré-computar alvos para as fases:
  // Fase 2: “reconstruir” um disco a partir dos pedaços (A,B) e outro com (C,D,E)
  const leftPieces = [0, 1];
  const rightPieces = [2, 3, 4];

  const leftCount = leftPieces.reduce((s, k) => s + pieceBuckets[k].length, 0);
  const rightCount = rightPieces.reduce((s, k) => s + pieceBuckets[k].length, 0);

  const leftTargets = targetMap(leftCount, leftC, R);
  const rightTargets = targetMap(rightCount, rightC, R);

  // distribuir dentro de cada grupo mantendo bijetividade (apenas permutação)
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

  // Fase 3: “voltar” a um disco único (só para comparar)
  const singleTargets = targetMap(pts.length, center, R);
  for (let i = 0; i < pts.length; i++) {
    pts[i].homeTgt = singleTargets[i];
  }

  textFont('sans-serif'); // fonte padrão do 2D
  textSize(13);
}

function draw() {
  background('#0b0c1a');
  drawFrame();

  // animação por step
  switch (step) {
    case 0: drawStep0(); break;
    case 1: drawStep1(); break;
    case 2: drawStep2(); break;
    case 3: drawStep3(); break;
    case 4: drawStep4(); break;
  }

  if (showHelp) drawHelp();
}

function drawFrame() {
  noFill();
  stroke(255, 40);
  strokeWeight(1.2);
  circle(center.x, center.y, 2 * R);
  circle(leftC.x, leftC.y, 2 * R);
  circle(rightC.x, rightC.y, 2 * R);
}

function drawCaption(title, lines) {
  const pad = 10;
  const w = 780, h = 88;
  const x = 20, y = 20;
  noStroke();
  fill(255, 10);
  rect(x, H - h - 20, w, h, 10);
  fill('#eaeaea');
  textStyle(BOLD);
  text(title, x + pad, H - h - 20 + pad + 2);
  textStyle(NORMAL);
  let yy = H - h - 20 + pad + 22;
  for (const line of lines) {
    text(line, x + pad, yy);
    yy += 16;
  }
}

function drawHelp() {
  const lines = [
    'ESPAÇO – Avançar etapas',
    'H – Mostrar/ocultar ajuda',
    'Esta é uma ilustração: usa muitos pontos e permutações densas',
    'para sugerir a decomposição em 5 pedaços e as rearrumações por rotações.'
  ];
  drawCaption('Ajuda', lines);
}

function drawStep0() {
  // Posição base (disco único, sem cores)
  for (const a of pts) {
    a.tgt = a.base;
    a.update();
    noStroke(); fill('#9aa4ff');
    circle(a.p.x, a.p.y, 2.0);
  }
  drawCaption(
    'Etapa 0 — Um “átomo” contínuo (o disco)',
    [
      'Este disco representa a esfera (em 2D para visualização).',
      'A ilustração usará 5 subconjuntos densos (metáfora dos “cinco pedaços”).',
      'Prima ESPAÇO para ver a decomposição.'
    ]
  );
}

function drawStep1() {
  // mostrar os 5 subconjuntos misturados
  for (const a of pts) {
    a.tgt = a.base;
    a.update();
    a.draw();
  }
  drawCaption(
    'Etapa 1 — Decomposição em 5 subconjuntos densos',
    [
      'Colorimos os pontos por uma regra geométrica que os intercala fortemente.',
      'Cada cor é densa no disco (qualquer região contém pontos de cada cor).',
      'Na prova, os pedaços são não-mensuráveis e obtidos com o Axioma da Escolha.'
    ]
  );
}

function drawStep2() {
  // rearrumar pedaços (A,B) → disco esquerdo; (C,D,E) → disco direito
  for (const a of pts) {
    a.tgt = (a.piece === 0 || a.piece === 1) ? a.leftTgt : a.rightTgt;
    a.update();
    a.draw();
  }
  drawCaption(
    'Etapa 2 — Rearrumação por rotações/permutações',
    [
      'Sem esticar nem comprimir: apenas “permutações” (metáfora de rotações do grupo livre).',
      'Os pedaços {A,B} formam um disco completo à esquerda; {C,D,E} outro à direita.',
      'Visualmente parece “duplicar” o disco — é o espírito do paradoxo.'
    ]
  );
}

function drawStep3() {
  // regressar a um disco (comparação)
  for (const a of pts) {
    a.tgt = a.homeTgt;
    a.update();
    a.draw();
  }
  drawCaption(
    'Etapa 3 — Comparação: volta a um disco único',
    [
      'Voltamos a permutar os pontos para refazer um único disco.',
      'Isto sublinha que cada pedaço é altamente “espalhado” e pode reconstituir a forma.',
      'Prima ESPAÇO para ver a nota sobre o que é e não é feito aqui.'
    ]
  );
}

function drawStep4() {
  // igual à etapa 2, mas com nota crítica
  for (const a of pts) {
    a.tgt = (a.piece === 0 || a.piece === 1) ? a.leftTgt : a.rightTgt;
    a.update();
    a.draw();
  }
  drawCaption(
    'Etapa 4 — O que esta simulação NÃO faz (e porquê)',
    [
      'Não há verdadeira “duplicação de massa/área”: só permutamos pontos visuais.',
      'Na matemática, a decomposição usa conjuntos não-mensuráveis + Axioma da Escolha.',
      'Computadores não conseguem construir esses conjuntos explicitamente.'
    ]
  );
}

function keyPressed() {
  if (key === ' ') {
    step = (step + 1) % 5;
  } else if (key === 'h' || key === 'H') {
    showHelp = !showHelp;
  }
}

