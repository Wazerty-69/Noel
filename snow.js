const canvas = document.getElementById('snow');
const ctx = canvas.getContext('2d');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let width = canvas.width = window.innerWidth;
let height = canvas.height = window.innerHeight;

let flakes = Array.from({length: 70}, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.6 + 0.4,
    o: Math.random() * 0.35 + 0.25,
    d: Math.random() + 0.4
}));

let angle = 0;

function draw() {
    ctx.clearRect(0, 0, width, height);

    flakes.forEach(f => {
        ctx.globalAlpha = f.o;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = '#fdfcf7';
        ctx.fill();
    });
    ctx.globalAlpha = 1;

    angle += 0.004;
    flakes.forEach(f => {
        f.y += f.d;
        f.x += Math.sin(angle) * 0.4;
        if (f.y > height) {
            f.y = -4;
            f.x = Math.random() * width;
        }
    });

    requestAnimationFrame(draw);
}

window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
});

if (!reducedMotion) {
    draw();
}
