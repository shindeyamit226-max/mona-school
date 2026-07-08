/* ═══════════════════════════════════════
   PARTICLE SYSTEM — BIG & BOLD
   Larger Particles | Stronger Glow | More Visible
   ═══════════════════════════════════════ */

class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: -1000, y: -1000, vx: 0, vy: 0, px: 0, py: 0 };
        this.time = 0;
        this.init();
    }

    init() { this.resize(); this.create(); this.bind(); this.loop(); }

    resize() { this.canvas.width = window.innerWidth; this.canvas.height = window.innerHeight; }

    create() {
        const count = Math.min(120, Math.floor((this.canvas.width * this.canvas.height) / 10000));
        this.particles = [];
        const colors = [
            { r: 212, g: 168, b: 83 },   // gold
            { r: 59, g: 130, b: 246 },    // blue
            { r: 6, g: 182, b: 212 },     // cyan
            { r: 139, g: 92, b: 246 },    // purple
            { r: 240, g: 212, b: 138 },   // light gold
        ];
        for (let i = 0; i < count; i++) {
            const depth = Math.random() * 0.7 + 0.3;
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.5 * depth,
                vy: (Math.random() - 0.5) * 0.5 * depth,
                r: (Math.random() * 3 + 1) * depth,  // BIGGER particles
                color: colors[Math.floor(Math.random() * colors.length)],
                depth,
                pulse: Math.random() * Math.PI * 2,
                pulseSpeed: Math.random() * 0.02 + 0.008,
                orbit: Math.random() * Math.PI * 2,
                orbitSpeed: (Math.random() - 0.5) * 0.004,
                orbitR: Math.random() * 0.5,
            });
        }
    }

    bind() {
        let rt;
        window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { this.resize(); this.create(); }, 200); });
        document.addEventListener('mousemove', (e) => {
            this.mouse.vx = e.clientX - this.mouse.px; this.mouse.vy = e.clientY - this.mouse.py;
            this.mouse.px = this.mouse.x; this.mouse.py = this.mouse.y;
            this.mouse.x = e.clientX; this.mouse.y = e.clientY;
        });
    }

    loop() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.time += 0.016;

        // Subtle grid
        this.ctx.strokeStyle = 'rgba(212, 168, 83, 0.02)';
        this.ctx.lineWidth = 0.5;
        const gs = 100;
        for (let x = 0; x < this.canvas.width; x += gs) { this.ctx.beginPath(); this.ctx.moveTo(x, 0); this.ctx.lineTo(x, this.canvas.height); this.ctx.stroke(); }
        for (let y = 0; y < this.canvas.height; y += gs) { this.ctx.beginPath(); this.ctx.moveTo(0, y); this.ctx.lineTo(this.canvas.width, y); this.ctx.stroke(); }

        this.particles.forEach((p, i) => {
            // Mouse repel
            const dx = this.mouse.x - p.x, dy = this.mouse.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const range = 250 * p.depth;
            if (dist < range) {
                const f = (range - dist) / range * 0.02;
                p.vx -= dx * f; p.vy -= dy * f;
                p.vx += this.mouse.vx * f * 0.4; p.vy += this.mouse.vy * f * 0.4;
            }

            p.orbit += p.orbitSpeed;
            p.x += p.vx + Math.cos(p.orbit) * p.orbitR;
            p.y += p.vy + Math.sin(p.orbit) * p.orbitR;
            p.pulse += p.pulseSpeed;
            p.vx *= 0.98; p.vy *= 0.98;

            if (p.x < -30) p.x = this.canvas.width + 30;
            if (p.x > this.canvas.width + 30) p.x = -30;
            if (p.y < -30) p.y = this.canvas.height + 30;
            if (p.y > this.canvas.height + 30) p.y = -30;

            // Draw particle — BIGGER and brighter
            const alpha = (0.25 + Math.sin(p.pulse) * 0.18) * p.depth;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${alpha})`;
            this.ctx.fill();

            // Glow halo
            const glowR = p.r * 5;
            const grad = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowR);
            grad.addColorStop(0, `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${alpha * 0.15})`);
            grad.addColorStop(1, `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, 0)`);
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, glowR, 0, Math.PI * 2);
            this.ctx.fillStyle = grad;
            this.ctx.fill();

            // Connections
            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                if (Math.abs(p.depth - p2.depth) > 0.35) continue;
                const ddx = p.x - p2.x, ddy = p.y - p2.y;
                const d = Math.sqrt(ddx * ddx + ddy * ddy);
                const maxD = 160 * Math.max(p.depth, p2.depth);
                if (d < maxD) {
                    const la = 0.08 * (1 - d / maxD) * Math.min(p.depth, p2.depth);
                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y); this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `rgba(212, 168, 83, ${la})`;
                    this.ctx.lineWidth = 0.6;
                    this.ctx.stroke();
                }
            }
        });

        // Mouse cursor glow — BIG
        if (this.mouse.x > 0 && this.mouse.y > 0) {
            const g = this.ctx.createRadialGradient(this.mouse.x, this.mouse.y, 0, this.mouse.x, this.mouse.y, 200);
            g.addColorStop(0, 'rgba(212, 168, 83, 0.06)');
            g.addColorStop(0.5, 'rgba(212, 168, 83, 0.02)');
            g.addColorStop(1, 'rgba(212, 168, 83, 0)');
            this.ctx.fillStyle = g;
            this.ctx.fillRect(this.mouse.x - 200, this.mouse.y - 200, 400, 400);
        }

        requestAnimationFrame(() => this.loop());
    }
}

document.addEventListener('DOMContentLoaded', () => { new ParticleSystem('particles-canvas'); });
