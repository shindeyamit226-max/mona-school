/* ═══════════════════════════════════════
   THREE.JS 3D SCENE — MAXIMUM IMPACT
   Huge Objects | Close Camera | Dramatic
   ═══════════════════════════════════════ */

class ThreeScene {
    constructor() {
        this.container = document.getElementById('three-container');
        if (!this.container || typeof THREE === 'undefined') return;
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.objects = [];
        this.mouse = { x: 0, y: 0 };
        this.clock = new THREE.Clock();
        this.currentPage = 'home';
        this.init();
    }

    init() {
        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.5;
        this.container.appendChild(this.renderer.domElement);
        this.camera.position.z = 4.5;

        // Brighter lights
        this.scene.add(new THREE.AmbientLight(0x606080, 0.6));
        const key = new THREE.PointLight(0xd4a853, 3, 50); key.position.set(5, 4, 5); this.scene.add(key); this.keyLight = key;
        const fill = new THREE.PointLight(0x3b82f6, 2, 40); fill.position.set(-5, -2, 4); this.scene.add(fill);
        const rim = new THREE.PointLight(0x8b5cf6, 1.5, 30); rim.position.set(0, 6, -4); this.scene.add(rim);
        const accent = new THREE.PointLight(0x06b6d4, 1, 25); accent.position.set(3, -4, 3); this.scene.add(accent);

        this.scene.fog = new THREE.FogExp2(0x060d1a, 0.04);
        this.createSceneForPage('home');
        window.addEventListener('resize', () => this.onResize());
        document.addEventListener('mousemove', (e) => {
            this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });
        this.animate();
    }

    createSceneForPage(page) {
        this.objects.forEach(o => this.scene.remove(o));
        this.objects = [];

        const gold = new THREE.MeshStandardMaterial({ color: 0xd4a853, roughness: 0.15, metalness: 0.9, emissive: 0xd4a853, emissiveIntensity: 0.08 });
        const goldGlass = new THREE.MeshPhysicalMaterial({ color: 0xd4a853, roughness: 0.02, metalness: 0.95, clearcoat: 1, clearcoatRoughness: 0.05, reflectivity: 1, emissive: 0xd4a853, emissiveIntensity: 0.05 });
        const blue = new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.2, metalness: 0.8, emissive: 0x3b82f6, emissiveIntensity: 0.05 });
        const cyan = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.2, metalness: 0.8, emissive: 0x06b6d4, emissiveIntensity: 0.05 });
        const purple = new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.25, metalness: 0.75, emissive: 0x8b5cf6, emissiveIntensity: 0.04 });
        const glass = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.93, roughness: 0.02, ior: 1.52, thickness: 1, clearcoat: 1, emissive: 0xd4a853, emissiveIntensity: 0.02 });
        const wire = new THREE.MeshBasicMaterial({ color: 0xd4a853, wireframe: true, transparent: true, opacity: 0.12 });
        const wireBlue = new THREE.MeshBasicMaterial({ color: 0x3b82f6, wireframe: true, transparent: true, opacity: 0.08 });

        // BIG objects — scale 1.5-3x, closer positions
        const configs = {
            home: [
                // Giant gold icosahedron — hero piece
                { geo: new THREE.IcosahedronGeometry(1.6, 2), mat: goldGlass, x: 3.2, y: 1.5, z: -1 },
                // Large torus knot
                { geo: new THREE.TorusKnotGeometry(0.9, 0.25, 128, 24, 2, 3), mat: cyan, x: -3, y: -1.5, z: -1.5 },
                // Big octahedron
                { geo: new THREE.OctahedronGeometry(1.1, 0), mat: blue, x: -2.8, y: 2.2, z: -2 },
                // Large torus
                { geo: new THREE.TorusGeometry(1.2, 0.3, 32, 100), mat: gold, x: 0.5, y: -2.5, z: -2 },
                // Dodecahedron
                { geo: new THREE.DodecahedronGeometry(0.8, 0), mat: purple, x: 3.5, y: -2, z: -2 },
                // Wireframe sphere (huge background)
                { geo: new THREE.IcosahedronGeometry(2.8, 1), mat: wire, x: -1, y: 0, z: -6 },
                // Glass sphere
                { geo: new THREE.SphereGeometry(0.5, 64, 64), mat: glass, x: 1.5, y: 3, z: -1.5 },
                // Small accent spheres
                { geo: new THREE.SphereGeometry(0.25, 32, 32), mat: gold, x: -4, y: -0.5, z: -1 },
                { geo: new THREE.SphereGeometry(0.2, 32, 32), mat: cyan, x: 4, y: 3, z: -2 },
            ],
            'the-school': [
                { geo: new THREE.SphereGeometry(1.3, 64, 64), mat: goldGlass, x: 3, y: 1, z: -1.5 },
                { geo: new THREE.BoxGeometry(1.5, 1.5, 1.5), mat: blue, x: -3, y: 1.5, z: -2 },
                { geo: new THREE.ConeGeometry(0.8, 2, 32), mat: cyan, x: -2, y: -2, z: -1.5 },
                { geo: new THREE.IcosahedronGeometry(2, 1), mat: wire, x: 0, y: 0, z: -5 },
            ],
            'about-us': [
                { geo: new THREE.IcosahedronGeometry(1.4, 1), mat: goldGlass, x: 3, y: 1.5, z: -1 },
                { geo: new THREE.TorusGeometry(1.1, 0.25, 32, 80), mat: blue, x: -3, y: 1.5, z: -1.5 },
                { geo: new THREE.OctahedronGeometry(0.8), mat: cyan, x: -2, y: -2, z: -1.5 },
                { geo: new THREE.SphereGeometry(0.5, 64, 64), mat: glass, x: 2, y: -2, z: -1 },
            ],
            'principal-desk': [
                { geo: new THREE.SphereGeometry(1.2, 64, 64), mat: goldGlass, x: 3.5, y: 1, z: -1.5 },
                { geo: new THREE.BoxGeometry(1.2, 1.8, 1.2), mat: blue, x: -3, y: 0, z: -2 },
                { geo: new THREE.CylinderGeometry(0.6, 0.6, 2.5, 32), mat: cyan, x: -2, y: -0.5, z: -2 },
            ],
            admission: [
                { geo: new THREE.TorusGeometry(1.5, 0.2, 32, 100), mat: goldGlass, x: 3, y: 0.5, z: -1.5 },
                { geo: new THREE.CylinderGeometry(0.5, 0.5, 2.5, 32), mat: blue, x: -3.5, y: 0, z: -2 },
                { geo: new THREE.CylinderGeometry(0.5, 0.5, 2.5, 32), mat: blue, x: -1.5, y: 0, z: -2 },
                { geo: new THREE.BoxGeometry(3, 0.15, 0.8), mat: gold, x: -2.5, y: 1.4, z: -2 },
                { geo: new THREE.IcosahedronGeometry(2, 1), mat: wire, x: 1, y: -1, z: -5 },
            ],
            academics: [
                { geo: new THREE.BoxGeometry(2, 0.15, 1.5), mat: goldGlass, x: 2.5, y: 1, z: -1.5 },
                { geo: new THREE.BoxGeometry(2, 0.15, 1.5), mat: blue, x: 2.5, y: 1.2, z: -1.5 },
                { geo: new THREE.SphereGeometry(0.8, 64, 64), mat: cyan, x: -3, y: 1.5, z: -1.5 },
                { geo: new THREE.TorusGeometry(0.9, 0.18, 32, 80), mat: purple, x: -2, y: -2, z: -2 },
            ],
            facilities: [
                { geo: new THREE.BoxGeometry(1.5, 2.5, 1.5), mat: blue, x: 3, y: 0, z: -2 },
                { geo: new THREE.CylinderGeometry(0.9, 0.9, 0.2, 6), mat: goldGlass, x: 3, y: 1.5, z: -2 },
                { geo: new THREE.SphereGeometry(0.7, 64, 64), mat: glass, x: -3, y: 1, z: -1.5 },
                { geo: new THREE.IcosahedronGeometry(1, 1), mat: cyan, x: -2, y: -1.5, z: -2 },
                { geo: new THREE.DodecahedronGeometry(0.6), mat: purple, x: 1, y: -2, z: -1.5 },
            ],
            results: [
                { geo: new THREE.CylinderGeometry(0.5, 0.9, 1.5, 32), mat: goldGlass, x: 3, y: 0.5, z: -1.5 },
                { geo: new THREE.TorusGeometry(0.7, 0.15, 32, 80), mat: gold, x: 3, y: 1.8, z: -1.5 },
                { geo: new THREE.OctahedronGeometry(1), mat: blue, x: -3, y: 1, z: -1.5 },
                { geo: new THREE.DodecahedronGeometry(0.65), mat: cyan, x: -2, y: -1.5, z: -2 },
            ],
            gallery: [
                { geo: new THREE.BoxGeometry(1.8, 1.2, 1), mat: blue, x: 3, y: 0.8, z: -1.5 },
                { geo: new THREE.CylinderGeometry(0.35, 0.35, 0.8, 32), mat: goldGlass, x: 3, y: 0.8, z: -0.5 },
                { geo: new THREE.SphereGeometry(0.7, 64, 64), mat: purple, x: -3, y: 1.5, z: -1.5 },
                { geo: new THREE.TorusKnotGeometry(0.6, 0.18, 100, 16), mat: cyan, x: -2, y: -1.5, z: -2 },
            ],
            contact: [
                { geo: new THREE.SphereGeometry(1.1, 64, 64), mat: goldGlass, x: 3, y: 0.5, z: -1.5 },
                { geo: new THREE.ConeGeometry(0.6, 1.5, 32), mat: blue, x: -3, y: 0.5, z: -1.5 },
                { geo: new THREE.TorusGeometry(1.1, 0.2, 32, 80), mat: cyan, x: -1.5, y: -2, z: -2 },
            ],
            faqs: [
                { geo: new THREE.IcosahedronGeometry(1.2, 2), mat: goldGlass, x: 3, y: 1.5, z: -1.5 },
                { geo: new THREE.OctahedronGeometry(0.8), mat: blue, x: -3, y: 1, z: -1.5 },
                { geo: new THREE.TorusGeometry(1, 0.15, 32, 80), mat: cyan, x: -1.5, y: -2, z: -2 },
            ],
        };

        (configs[page] || configs.home).forEach(c => this.addObj(c.geo, c.mat, c.x, c.y, c.z));
        this.currentPage = page;
    }

    addObj(geo, mat, x, y, z) {
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, z);
        mesh.userData = {
            ox: x, oy: y, oz: z,
            fs: Math.random() * 0.4 + 0.15,
            fa: Math.random() * 0.3 + 0.1,
            rx: (Math.random() - 0.5) * 0.01,
            ry: (Math.random() - 0.5) * 0.01,
            rz: (Math.random() - 0.5) * 0.005,
            ph: Math.random() * Math.PI * 2,
        };
        this.scene.add(mesh);
        this.objects.push(mesh);
    }

    onResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    animate() {
        requestAnimationFrame(() => this.animate());
        const t = this.clock.getElapsedTime();
        this.objects.forEach(o => {
            const d = o.userData;
            o.position.y = d.oy + Math.sin(t * d.fs + d.ph) * d.fa;
            o.position.x = d.ox + Math.cos(t * d.fs * 0.6 + d.ph) * d.fa * 0.4;
            o.rotation.x += d.rx; o.rotation.y += d.ry; o.rotation.z += d.rz;
            // Mouse parallax (smooth)
            o.position.x += (this.mouse.x * 0.25 + d.ox - o.position.x) * 0.015;
            o.position.y += (this.mouse.y * 0.2 + d.oy - o.position.y) * 0.015;
        });
        this.camera.position.x += (this.mouse.x * 0.4 - this.camera.position.x) * 0.015;
        this.camera.position.y += (this.mouse.y * 0.3 - this.camera.position.y) * 0.015;
        this.camera.lookAt(0, 0, 0);
        if (this.keyLight) {
            this.keyLight.position.x = 5 + Math.sin(t * 0.3) * 3;
            this.keyLight.position.y = 4 + Math.cos(t * 0.4) * 2;
        }
        this.renderer.render(this.scene, this.camera);
    }
}

let threeScene;
document.addEventListener('DOMContentLoaded', () => { threeScene = new ThreeScene(); });
