/* ═══════════════════════════════════════
   PARTICLE SYSTEM — Multi-Layer Depth
   ═══════════════════════════════════════ */

class ParticleSystem {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: -1000, y: -1000, vx: 0, vy: 0, prevX: 0, prevY: 0 };
        this.scrollY = 0;
        this.time = 0;
        this.init();
    }

    init() {
        this.resize();
        this.createParticles();
        this.bindEvents();
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticles() {
        const count = Math.min(100, Math.floor((window.innerWidth * window.innerHeight) / 15000));
        this.particles = [];
        
        const palettes = [
            { r: 212, g: 168, b: 83 },   // gold
            { r: 59, g: 130, b: 246 },    // blue
            { r: 6, g: 182, b: 212 },     // cyan
            { r: 139, g: 92, b: 246 },    // purple
        ];

        for (let i = 0; i < count; i++) {
            const depth = Math.random() * 0.8 + 0.2; // 0.2 to 1.0 (depth)
            const color = palettes[Math.floor(Math.random() * palettes.length)];
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                vx: (Math.random() - 0.5) * 0.3 * depth,
                vy: (Math.random() - 0.5) * 0.3 * depth,
                r: (Math.random() * 2 + 0.5) * depth,
                color,
                depth,
                pulse: Math.random() * Math.PI * 2,
                pulseSpeed: Math.random() * 0.015 + 0.005,
                orbit: Math.random() * Math.PI * 2,
                orbitSpeed: (Math.random() - 0.5) * 0.003,
                orbitRadius: Math.random() * 0.3,
            });
        }
    }

    bindEvents() {
        let resizeTimer;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => { this.resize(); this.createParticles(); }, 200);
        });
        document.addEventListener('mousemove', (e) => {
            this.mouse.vx = e.clientX - this.mouse.prevX;
            this.mouse.vy = e.clientY - this.mouse.prevY;
            this.mouse.prevX = this.mouse.x;
            this.mouse.prevY = this.mouse.y;
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
        window.addEventListener('scroll', () => { this.scrollY = window.scrollY; }, { passive: true });
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.time += 0.016;

        // Draw subtle grid pattern
        this.ctx.strokeStyle = 'rgba(212, 168, 83, 0.015)';
        this.ctx.lineWidth = 0.5;
        const gridSize = 80;
        const offsetX = (this.scrollY * 0.05) % gridSize;
        for (let x = 0; x < this.canvas.width; x += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();
        }
        for (let y = -offsetX; y < this.canvas.height; y += gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }

        this.particles.forEach((p, i) => {
            // Mouse interaction with velocity
            const dx = this.mouse.x - p.x;
            const dy = this.mouse.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const mouseInfluence = 180 * p.depth;
            
            if (dist < mouseInfluence) {
                const force = (mouseInfluence - dist) / mouseInfluence * 0.015;
                p.vx -= dx * force;
                p.vy -= dy * force;
                // Add mouse velocity influence
                p.vx += this.mouse.vx * force * 0.3;
                p.vy += this.mouse.vy * force * 0.3;
            }

            // Orbital motion
            p.orbit += p.orbitSpeed;
            p.x += p.vx + Math.cos(p.orbit) * p.orbitRadius;
            p.y += p.vy + Math.sin(p.orbit) * p.orbitRadius;
            p.pulse += p.pulseSpeed;

            // Damping
            p.vx *= 0.985;
            p.vy *= 0.985;

            // Boundaries with wrap
            if (p.x < -20) p.x = this.canvas.width + 20;
            if (p.x > this.canvas.width + 20) p.x = -20;
            if (p.y < -20) p.y = this.canvas.height + 20;
            if (p.y > this.canvas.height + 20) p.y = -20;

            // Draw particle with depth-based alpha
            const alpha = (0.15 + Math.sin(p.pulse) * 0.12) * p.depth;
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${alpha})`;
            this.ctx.fill();

            // Glow for larger particles
            if (p.r > 1.5) {
                this.ctx.beginPath();
                this.ctx.arc(p.x, p.y, p.r * 3, 0, Math.PI * 2);
                this.ctx.fillStyle = `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${alpha * 0.08})`;
                this.ctx.fill();
            }

            // Draw connections (only between nearby depth-matched particles)
            for (let j = i + 1; j < this.particles.length; j++) {
                const p2 = this.particles[j];
                const depthDiff = Math.abs(p.depth - p2.depth);
                if (depthDiff > 0.3) continue; // Skip if too different in depth
                
                const dx2 = p.x - p2.x;
                const dy2 = p.y - p2.y;
                const d = Math.sqrt(dx2 * dx2 + dy2 * dy2);
                const maxDist = 140 * Math.max(p.depth, p2.depth);
                
                if (d < maxDist) {
                    const lineAlpha = 0.05 * (1 - d / maxDist) * Math.min(p.depth, p2.depth);
                    this.ctx.beginPath();
                    this.ctx.moveTo(p.x, p.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.strokeStyle = `rgba(212, 168, 83, ${lineAlpha})`;
                    this.ctx.lineWidth = 0.4;
                    this.ctx.stroke();
                }
            }
        });

        // Mouse cursor glow
        if (this.mouse.x > 0 && this.mouse.y > 0) {
            const gradient = this.ctx.createRadialGradient(
                this.mouse.x, this.mouse.y, 0,
                this.mouse.x, this.mouse.y, 120
            );
            gradient.addColorStop(0, 'rgba(212, 168, 83, 0.03)');
            gradient.addColorStop(1, 'rgba(212, 168, 83, 0)');
            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(this.mouse.x - 120, this.mouse.y - 120, 240, 240);
        }

        requestAnimationFrame(() => this.animate());
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ParticleSystem('particles-canvas');
});
