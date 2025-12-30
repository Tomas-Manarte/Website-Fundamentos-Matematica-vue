export default function(p) {
  const func_num = 2; // use cos(x) for static demo
  const start_x = 1.0;

  function y(val) {
    if (func_num === 1) return (val + 2) / 2;
    if (func_num === 2) return p.cos(val);
    if (func_num === 3) return p.exp(-val);
    return val;
  }

  function computeFixedPoint(x0) {
    let x = x0;
    for (let i = 0; i < 100; i++) {
      const nx = y(x);
      if (Math.abs(nx - x) < 1e-6) break;
      x = nx;
    }
    return x;
  }

  p.setup = function() {
    const c = p._userNode || (p.canvas && p.canvas.parentElement);
    const cw = c ? Math.max(300, c.clientWidth) : 400;
    const ch = c ? Math.max(200, c.clientHeight || 300) : 300;
    const cnv = p.createCanvas(cw, ch);
    p.pixelDensity(1);
    const parent = p._userNode || (p.canvas && p.canvas.parentElement);
    if (parent) cnv.parent(parent);
  }

  p.draw = function() {
    p.background(245);
    // simple transform: origin center
    p.translate(p.width/2, p.height/2);
    p.scale(1, -1);

    const unit = Math.min(p.width, p.height) / 8; // fixed scale for small demo

    // grid
    p.stroke(230);
    p.strokeWeight(1);
    for (let gx = -p.width/2; gx <= p.width/2; gx += unit/2) p.line(gx, -p.height/2, gx, p.height/2);
    for (let gy = -p.height/2; gy <= p.height/2; gy += unit/2) p.line(-p.width/2, gy, p.width/2, gy);

    // y = x
    p.stroke(30, 80, 160);
    p.strokeWeight(2);
    p.line(-p.width/2, -p.height/2, p.width/2, p.height/2);

    // f(x)
    p.stroke(200, 40, 40);
    p.strokeWeight(2);
    p.noFill();
    p.beginShape();
    for (let px = -p.width/2; px <= p.width/2; px++) {
      const vx = px / unit;
      let vy = y(vx);
      if (!isFinite(vy)) vy = 0;
      p.vertex(px, vy * unit);
    }
    p.endShape();

    // approximate fixed point starting from start_x
    const fx = computeFixedPoint(start_x);
    p.fill(0, 180, 0);
    p.noStroke();
    p.ellipse(fx * unit, fx * unit, 8, 8);

    // labels (drawn inverted back)
    p.push();
    p.scale(1, -1);
    p.fill(0);
    p.textSize(12);
    p.textAlign(p.CENTER);
    p.text('y = x', p.width/2 - 30, -p.height/2 + 18);
    p.text('y = f(x)', p.width/2 - 60, p.height/2 - 14);
    p.pop();
  }
}
