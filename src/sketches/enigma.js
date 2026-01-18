// Placeholder p5 sketch (instance mode)
// Most basic simulation placeholder for the Enigma machine.
// Colleague can replace this file later with the real simulation.

export default function (p) {
  // Enigma simulation in p5 instance mode
  let canvas;

// =============================================
// ENIGMA SIMULATOR (FULLY FUNCTIONING)
// =============================================

// Lamp states
let lamps = {};
let flashEndTime = {};
const FLASH_DURATION = 500;

// German QWERTZ lampboard layout
const QWERTZ = ['Q','W','E','R','T','Z','U','I','O',
                'A','S','D','F','G','H','J','K',
                'P','Y','X','C','V','B','N','M','L'];

// Rotor wiring
const ROTORS = {
  I:   "EKMFLGDQVZNTOWYHXUSPAIBRCJ",
  II:  "AJDKSIRUXBLHWTMCQGZNPYFVOE",
  III: "BDFHJLCPRTXVZNYEIWGAKMUSQO",
  IV:  "ESOVPZJAYQUIRHXLNFTGKDCMWB",
  V:   "VZBRGITYUPSDNHLXAWMJQOFECK"
};

// Rotor turnover notches
const NOTCHES = { I:'Q', II:'E', III:'V', IV:'J', V:'Z' };

// Reflector B (common)
const REFLECTOR_B = "YRUHQSLDPXNGOKMIEBFZCWVJAT";

// Rotor objects
let rotor = [
  { type: 'III', pos: 0, ring: 0 }, // Left-most rotor
  { type: 'II', pos: 0, ring: 0 },  // Middle rotor
  { type: 'I', pos: 0, ring: 0 }    // Right-most rotor
];

// Plugboard (Steckerbrett)
let plugboard = {};  // Maps letter -> swapped letter
let cables = [];     // Array of {from: 'A', to: 'B', color: [r,g,b]}
let dragCable = null; // Currently dragging cable

// Output paper
let outputText = "";
let inputText = "";

// UI dropdown
let dropdown = null;

// Cable colors
const CABLE_COLORS = [
  [255, 80, 80], [80, 255, 80], [80, 80, 255], [255, 255, 80],
  [255, 80, 255], [80, 255, 255], [255, 150, 80], [150, 80, 255],
  [255, 180, 200], [180, 255, 180], [255, 220, 100], [200, 150, 255],
  [100, 255, 200]
];


// =============================================
// HELPERS
// =============================================

// Shifts a letter by n (+/-)
  function shift(c, n) {
    return String.fromCharCode((c.charCodeAt(0) - 65 + n + 26) % 26 + 65);
  }


// =============================================
// ROTOR STEPPING (WITH DOUBLE-STEP)
// =============================================
  function stepRotors() {
    const r0 = rotor[2];  // right (index 2 now)
    const r1 = rotor[1];  // middle
    const r2 = rotor[0];  // left (index 0 now)

    const n0 = NOTCHES[r0.type];
    const n1 = NOTCHES[r1.type];

    let atNotchRight = (String.fromCharCode(65 + r0.pos) === n0);
    let atNotchMiddle = (String.fromCharCode(65 + r1.pos) === n1);

    // Double-step: if middle rotor is at its notch, it steps AND causes left rotor to step
    if (atNotchMiddle) {
      r1.pos = (r1.pos + 1) % 26;
      r2.pos = (r2.pos + 1) % 26;
    }
    // Normal step: if right rotor is at its notch, middle rotor steps
    else if (atNotchRight) {
      r1.pos = (r1.pos + 1) % 26;
    }

    // Right rotor always steps
    r0.pos = (r0.pos + 1) % 26;
  }


// =============================================
// ROTOR FORWARD/BACKWARD PASS
// =============================================
  function rotorForward(r, c) {
    const wiring = ROTORS[r.type];
    let pos = r.pos - r.ring;

    let idx = (c.charCodeAt(0) - 65 + pos + 26) % 26;
    let out = wiring[idx];

    return shift(out, -pos);
  }

  function rotorBackward(r, c) {
    const wiring = ROTORS[r.type];
    let pos = r.pos - r.ring;

    let shifted = shift(c, pos);
    let idx = wiring.indexOf(shifted);

    return String.fromCharCode(65 + ((idx - pos + 26) % 26));
  }


// =============================================
// REFLECTOR
// =============================================
  function reflect(c) {
    return REFLECTOR_B[c.charCodeAt(0) - 65];
  }


// =============================================
// PLUGBOARD SWAP
// =============================================
  function plugboardSwap(letter) {
    return plugboard[letter] || letter;
  }


// =============================================
// FULL ENIGMA ENCRYPTION
// =============================================
  function enigmaEncrypt(letter) {
    stepRotors();

    // Plugboard input
    let c = plugboardSwap(letter);

    // Forward rotors (right → left, so indices 2 → 1 → 0)
    c = rotorForward(rotor[2], c);
    c = rotorForward(rotor[1], c);
    c = rotorForward(rotor[0], c);

    // Reflect
    c = reflect(c);

    // Backwards rotors (left → right, so indices 0 → 1 → 2)
    c = rotorBackward(rotor[0], c);
    c = rotorBackward(rotor[1], c);
    c = rotorBackward(rotor[2], c);

    // Plugboard output
    c = plugboardSwap(c);

    return c;
  }


// =============================================
// P5 SETUP + DRAW
// =============================================
  // p5 lifecycle
  function resizeCanvasToParent() {
    try {
      const parent = p._userNode || (p.canvas && p.canvas.parentElement);
      if (!parent) return;
      
      const w = Math.max(900, Math.round(parent.clientWidth || 900));
      const h = Math.max(820, Math.round(parent.clientHeight || Math.round(w * 0.6)));
      p.resizeCanvas(w, h);
    } catch (e) {}
  }

  p.setup = function() {
    canvas = p.createCanvas(900, 850);
    const parent = p._userNode || (p.canvas && p.canvas.parentElement);
    if (parent) canvas.parent(parent);
    p.textAlign(p.CENTER, p.CENTER);
    p.textStyle(p.BOLD);

    for (let l of QWERTZ) {
      lamps[l] = false;
      flashEndTime[l] = 0;
    }

    window.addEventListener('resize', resizeCanvasToParent);
    setTimeout(resizeCanvasToParent, 0);
  };

  p.draw = function() {
    p.background(15, 25, 35);
    drawRotors();
    drawLampboard();
    drawPlugboard();
    drawOutputPaper();
    drawDropdown();
    updateFlashingLamps();
  };


// =============================================
// DRAW ROTORS (your rectangular silver layout)
// =============================================
  function drawRotors() {
    p.push();
    p.translate(120, 30);

    for (let i = 0; i < 3; i++) {
      let r = rotor[i];
      let x = i * 220 + 100;

      p.fill(180); p.stroke(120); p.strokeWeight(4);
      p.rect(x - 60, 20, 120, 160, 10);

      let prev = String.fromCharCode(65 + (r.pos + 25) % 26);
      let curr = String.fromCharCode(65 + r.pos);
      let next = String.fromCharCode(65 + (r.pos + 1) % 26);

      p.stroke(120);
      p.line(x - 60, 73, x + 60, 73);
      p.line(x - 60, 127, x + 60, 127);

      p.stroke(180);
      p.fill(0);

      p.textSize(22); p.text(next, x, 50);
      p.textSize(40); p.text(curr, x, 100);
      p.textSize(22); p.text(prev, x, 150);

      p.stroke(0);
      p.fill(255, 200, 100);
      p.textSize(18);
      p.text(`Rotor ${1 + i}: ${r.type}`, x, 210);
      p.fill(150, 180, 220);
      p.textSize(14);
      p.text(`Ring: ${String.fromCharCode(65 + r.ring)}`, x, 230);
    }
    p.pop();
  }


// =============================================
// LAMPBOARD
// =============================================
  function drawLampboard() {
    p.push();
    p.translate(120, 250);

    const cols = 9, sz = 52, sp = 62;
    for (let i = 0; i < 26; i++) {
      let l = QWERTZ[i];
      let x = (i % cols) * sp + 50;
      let y = p.floor(i / cols) * sp + 60;

      if (lamps[l]) {
        p.fill(255, 240, 100); p.stroke(255, 200, 50); p.strokeWeight(5);
      } else {
        p.fill(40); p.stroke(90); p.strokeWeight(1);
      }
      p.circle(x, y, sz);
      p.fill(lamps[l] ? 0 : 220);
      p.noStroke(); p.textSize(20); p.text(l, x, y);
    }
    p.pop();
  }


// =============================================
// PLUGBOARD PANEL
// =============================================
  function drawPlugboard() {
    p.push();
    p.translate(100, 510);

    // Title
    p.fill(255, 200, 100);
    p.noStroke();
    p.textSize(20);
    p.textAlign(p.LEFT, p.CENTER);
    p.text("PLUGBOARD (Steckerbrett)", 20, -15);

    // Background panel
    p.fill(30, 35, 45);
    p.stroke(100);
    p.strokeWeight(2);
    p.rect(0, 0, 700, 200, 8);

    // Draw sockets for all 26 letters
    const socketSpacing = 26;
    for (let i = 0; i < 26; i++) {
      let l = String.fromCharCode(65 + i);
      let x = 25 + i * socketSpacing;
      let y = 100;

      // Socket
      p.fill(20);
      p.stroke(80);
      p.strokeWeight(2);
      p.circle(x, y, 18);

      // Letter label
      p.fill(plugboard[l] ? 150 : 180);
      p.noStroke();
      p.textSize(12);
      p.textAlign(p.CENTER, p.CENTER);
      p.text(l, x, y + 30);
    }

    // Draw existing cables
    p.strokeWeight(4);
    for (let cable of cables) {
      let fromIdx = cable.from.charCodeAt(0) - 65;
      let toIdx = cable.to.charCodeAt(0) - 65;
      let x1 = 25 + fromIdx * socketSpacing;
      let x2 = 25 + toIdx * socketSpacing;
      let y1 = 100;
      let y2 = 100;

      // Arc cable
      p.stroke(cable.color[0], cable.color[1], cable.color[2]);
      p.noFill();
      let midY = y1 - p.abs(x2 - x1) * 0.3;
      p.bezier(x1, y1, x1, midY, x2, midY, x2, y2);

      // Plugs at ends
      p.fill(cable.color[0], cable.color[1], cable.color[2]);
      p.noStroke();
      p.circle(x1, y1, 12);
      p.circle(x2, y2, 12);
    }

    // Draw dragging cable
    if (dragCable) {
      let fromIdx = dragCable.from.charCodeAt(0) - 65;
      let x1 = 25 + fromIdx * socketSpacing;
      let y1 = 100;
      let x2 = p.mouseX - 100;
      let y2 = p.mouseY - 510;

      p.stroke(dragCable.color[0], dragCable.color[1], dragCable.color[2]);
      p.strokeWeight(4);
      p.noFill();
      let midY = p.min(y1, y2) - 30;
      p.bezier(x1, y1, x1, midY, x2, midY, x2, y2);

      p.fill(dragCable.color[0], dragCable.color[1], dragCable.color[2]);
      p.noStroke();
      p.circle(x1, y1, 12);
      p.circle(x2, y2, 12);
    }

    p.pop();
  }


// =============================================
// OUTPUT PAPER STRIP
// =============================================
  function drawOutputPaper() {
    p.push();
    p.translate(820, 30);  // NEW POSITION

    // Paper background
    p.fill(245, 240, 220);
    p.stroke(100);
    p.strokeWeight(2);
    p.rect(0, 0, 350, 680, 5);  // TALLER

    // Title
    p.fill(100);
    p.noStroke();
    p.textSize(16);
    p.textAlign(p.LEFT, p.TOP);
    p.text("INPUT:", 15, 15);
    p.text("OUTPUT:", 15, 355);

    // Clear button
    p.fill(200, 80, 80);
    p.stroke(150, 50, 50);
    p.strokeWeight(2);
    p.rect(260, 15, 75, 35, 5);
    p.fill(255);
    p.noStroke();
    p.textSize(14);
    p.textAlign(p.CENTER, p.CENTER);
    p.text("CLEAR", 297.5, 32.5);

    // Input text area
    p.fill(60, 80, 120);
    p.noStroke();
    p.textSize(16);
    p.textAlign(p.LEFT, p.TOP);
    p.textFont('monospace');
    
    let formattedInput = formatTextWrapped(inputText, 22);
    p.text(formattedInput, 15, 50);

    // Output text area
    p.fill(20, 100, 40);
    let formattedOutput = formatTextWrapped(outputText, 22);
    p.text(formattedOutput, 15, 390);

    p.textFont('sans-serif');
    p.pop();
  }


// Format text with spaces every 5 characters (standard Enigma format)
  function formatTextWrapped(txt, charsPerLine) {
    let formatted = "";
    let lineLength = 0;
    
    for (let i = 0; i < txt.length; i++) {
      if (i > 0 && i % 5 === 0) {
        formatted += " ";
        lineLength++;
      }
      
      if (lineLength >= charsPerLine) {
        formatted += "\n";
        lineLength = 0;
      }
      
      formatted += txt[i];
      lineLength++;
    }
    return formatted;
}


// =============================================
// DROPDOWN MENU FOR ROTOR SELECTION
// =============================================
  function drawDropdown() {
    if (!dropdown) return;

    // Determine title based on mode
    let title = "";
    if (dropdown.mode === 'type') title = "SELECT ROTOR TYPE";
    else if (dropdown.mode === 'letter') title = "SET STARTING POSITION";
    else if (dropdown.mode === 'ring') title = "SET RING SETTING";

    // Title background
    p.fill(60, 70, 90);
    p.stroke(200);
    p.strokeWeight(2);
    p.rect(dropdown.x - 60, dropdown.y - 35, 120, 30, 8, 8, 0, 0);

    // Title text
    p.fill(255, 200, 100);
    p.noStroke();
    p.textSize(11);
    p.textAlign(p.CENTER, p.CENTER);
    p.text(title, dropdown.x, dropdown.y - 20);

    // Dropdown options
    p.fill(40, 40, 60);
    p.stroke(200);
    p.strokeWeight(2);
    p.rect(dropdown.x - 60, dropdown.y, 120, dropdown.options.length * 30 + 10, 0, 0, 8, 8);

    for (let i = 0; i < dropdown.options.length; i++) {
      let opt = dropdown.options[i];
      let y = dropdown.y + 25 + i * 30;

      if (p.mouseX > dropdown.x - 60 && p.mouseX < dropdown.x + 60 && p.mouseY > y - 15 && p.mouseY < y + 15) {
        p.fill(100, 150, 255);
      } else {
        p.fill(200);
      }
      p.noStroke();
      p.textSize(16);
      p.textAlign(p.CENTER, p.CENTER);
      p.text(opt, dropdown.x, y);
    }
  }

  p.mousePressed = function() {
    // Check clear button
    if (p.mouseX > 1080 && p.mouseX < 1155 && p.mouseY > 45 && p.mouseY < 80) {
      inputText = "";
      outputText = "";
      return;
    }

    // Check plugboard first
    if (handlePlugboardClick()) return;

    // Click rotor - match the actual rotor drawing positions
    for (let i = 0; i < 3; i++) {
      let x = 120 + i * 220 + 100;  // Same as drawRotors calculation
      let y = 30 + 100;  // Translate (30) + center of rotor display (100)
      
      // Check if click is within rotor rectangle
      if (p.mouseX > x - 60 && p.mouseX < x + 60 && p.mouseY > y - 50 && p.mouseY < y + 80) {

        // Open rotor type dropdown
        dropdown = {
          x: x,
          y: y + 90,  // Position below the rotor
          rotorIndex: i,
          mode: 'type',
          options: ['I', 'II', 'III', 'IV', 'V']
        };
        return;
      }
    }

    // Dropdown selection
    if (dropdown) {
      for (let j = 0; j < dropdown.options.length; j++) {
        let yy = dropdown.y + 25 + j * 30;

        if (p.mouseY > yy - 15 && p.mouseY < yy + 15) {

          if (dropdown.mode === 'type') {
            rotor[dropdown.rotorIndex].type = dropdown.options[j];

            // Next: letter menu
            dropdown.mode = 'letter';
            dropdown.options = [];
            for (let k = 0; k < 26; k++) dropdown.options.push(String.fromCharCode(65 + k));
            return;  // KEY FIX: return here so dropdown stays open

          } else if (dropdown.mode === 'letter') {
            rotor[dropdown.rotorIndex].pos = j;
            
            // Next: ring setting menu
            dropdown.mode = 'ring';
            dropdown.options = [];
            for (let k = 0; k < 26; k++) dropdown.options.push(String.fromCharCode(65 + k));
            return;  // KEY FIX: return here so dropdown stays open

          } else if (dropdown.mode === 'ring') {
            rotor[dropdown.rotorIndex].ring = j;
            dropdown = null;  // Close dropdown after ring setting
            return;
          }
        }
      }

      // Click outside dropdown closes it
      if (p.mouseX < dropdown.x - 70 || p.mouseX > dropdown.x + 70 || p.mouseY < dropdown.y || p.mouseY > dropdown.y + dropdown.options.length * 30 + 10) {
        dropdown = null;
      }
    }
  };


// =============================================
// PLUGBOARD INTERACTION
// =============================================
  function handlePlugboardClick() {
    const plugX = 100;
    const plugY = 510;
    const socketSpacing = 26;

    // Check if click is in plugboard area
    if (p.mouseY < plugY || p.mouseY > plugY + 200) return false;

    // Check each socket
    for (let i = 0; i < 26; i++) {
      let l = String.fromCharCode(65 + i);
      let x = plugX + 25 + i * socketSpacing;
      let y = plugY + 100;

      if (p.dist(p.mouseX, p.mouseY, x, y) < 15) {
        // Left-click to remove cable if already wired
        if (plugboard[l]) {
          removeCable(l);
          return true;
        }

        // Start dragging new cable (only if not wired)
        dragCable = {
          from: l,
          color: CABLE_COLORS[cables.length % CABLE_COLORS.length]
        };
        return true;
      }
    }

    return false;
  }


  p.mouseReleased = function() {
    if (!dragCable) return;

    const plugX = 100;
    const plugY = 510;
    const socketSpacing = 26;

    // Check if released on a socket
    for (let i = 0; i < 26; i++) {
      let l = String.fromCharCode(65 + i);
      let x = plugX + 25 + i * socketSpacing;
      let y = plugY + 100;

      if (p.dist(p.mouseX, p.mouseY, x, y) < 15) {
        // Can't connect to same letter or already connected letters
        if (l !== dragCable.from && !plugboard[l] && !plugboard[dragCable.from]) {
          cables.push({ from: dragCable.from, to: l, color: dragCable.color });
          plugboard[dragCable.from] = l;
          plugboard[l] = dragCable.from;
        }
        break;
      }
    }

    dragCable = null;
  };


  function removeCable(letter) {
    let partner = plugboard[letter];
    if (!partner) return;

    delete plugboard[letter];
    delete plugboard[partner];

    cables = cables.filter(c => !(c.from === letter || c.to === letter || c.from === partner || c.to === partner));
  }


// =============================================
// KEY INPUT → ENIGMA → LIGHT LAMP
// =============================================
  p.keyPressed = function() {
    let k = p.key.toUpperCase();
    if (k.length !== 1 || k < 'A' || k > 'Z') return;

    let out = enigmaEncrypt(k);

    lamps[out] = true;
    flashEndTime[out] = p.millis() + FLASH_DURATION;

    // Add to output paper
    inputText += k;
    outputText += out;
  };


// =============================================
// TURN OFF LAMPS AFTER FLASH
// =============================================
  function updateFlashingLamps() {
    let now = p.millis();
    for (let l of QWERTZ) {
      if (lamps[l] && now > flashEndTime[l]) lamps[l] = false;
    }
  }

  // API stub used by P5Component or other code
  p.updateParameter = function (name, value) {
    // optional external control (not used by default)
    if (name === 'clear') {
      if (value) { inputText = ''; outputText = ''; }
    }
  };

  // Cleanup when component is removed
  p.onRemove = function () {
    window.removeEventListener('resize', resizeCanvasToParent);
  };
}
