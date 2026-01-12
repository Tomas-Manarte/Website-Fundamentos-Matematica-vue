// Placeholder p5 sketch (instance mode)
// Most basic simulation placeholder for the Enigma machine.
// Colleague can replace this file later with the real simulation.

export default function (p) {
	let canvas;

	function resizeCanvasToParent() {
		if (!p.canvas || !p.canvas.parentElement) return;
		const parent = p.canvas.parentElement;
		const w = Math.max(300, parent.clientWidth || 720);
		const h = Math.round(w * 0.58);
		p.resizeCanvas(w, h);
	}

	p.setup = function () {
		canvas = p.createCanvas(720, 420);
		p.textAlign(p.CENTER, p.CENTER);
		p.noStroke();
		console.info('enigma: placeholder sketch mounted');
		window.addEventListener('resize', resizeCanvasToParent);
		// initial resize to fit container if available
		setTimeout(resizeCanvasToParent, 0);
	};

	p.draw = function () {
		p.background(28, 40, 85);
		p.fill(255);
		p.textSize(Math.max(18, p.width * 0.06));
		p.text('Simulação da Máquina Enigma', p.width / 2, p.height / 2 - 10);
		p.textSize(Math.max(12, p.width * 0.03));
		p.text('Placeholder — substituir este ficheiro com a simulação real', p.width / 2, p.height / 2 + 30);
	};

	// API stub used by P5Component or other code
	p.updateParameter = function () {
		// placeholder: does nothing for now
	};

	// Cleanup when component is removed
	p.onRemove = function () {
		window.removeEventListener('resize', resizeCanvasToParent);
	};
}
