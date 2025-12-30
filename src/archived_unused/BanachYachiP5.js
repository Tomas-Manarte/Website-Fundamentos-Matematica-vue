/* Archived copy of BanachYachiP5.js - moved for cleanup */
/* Original file taken from src/components/pages/4_Congruences/BanachYachiP5.js */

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

// (rest of file omitted in archive)
