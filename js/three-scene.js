/* ═══════════════════════════════════════
   THREE.JS 3D SCENE — Peak Level
   Complex Geometry | Better Materials | Depth
   ═══════════════════════════════════════ */

class ThreeScene {
    constructor() {
        this.container = document.getElementById('three-container');
        if (!this.container || typeof THREE === 'undefined') return;

        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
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
        this.renderer.toneMappingExposure = 1.2;
        this.container.appendChild(this.renderer.domElement);

        this.camera.position.z = 6;

        // Ambient
        this.scene.add(new THREE.AmbientLight(0x404060, 0.4));

        // Key light (gold)
        const keyLight = new THREE.PointLight(0xd4a853, 2, 40);
        keyLight.position.set(6, 4, 6);
        this.scene.add(keyLight);
        this.keyLight = keyLight;

        // Fill light (blue)
        const fillLight = new THREE.PointLight(0x3b82f6, 1.2, 30);
        fillLight.position.set(-5, -2, 4);
        this.scene.add(fillLight);

        // Rim light (purple)
        const rimLight = new THREE.PointLight(0x8b5cf6, 0.8, 25);
        rimLight.position.set(0, 5, -5);
        this.scene.add(rimLight);

        // Fog for depth
        this.scene.fog = new THREE.FogExp2(0x060d1a, 0.06);

        this.createSceneForPage('home');
        window.addEventListener('resize', () => this.onResize());
        document.addEventListener('mousemove', (e) => {
            this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
            this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        });
        this.animate();
    }

    createSceneForPage(page) {
        this.objects.forEach(obj => this.scene.remove(obj));
        this.objects = [];

        // Shared materials
        const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4a853, roughness: 0.2, metalness: 0.8, emissive: 0xd4a853, emissiveIntensity: 0.05 });
        const goldGlass = new THREE.MeshPhysicalMaterial({ color: 0xd4a853, roughness: 0.05, metalness: 0.9, clearcoat: 1, clearcoatRoughness: 0.1, reflectivity: 1 });
        const blueMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: 0.3, metalness: 0.7, emissive: 0x3b82f6, emissiveIntensity: 0.03 });
        const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.25, metalness: 0.75, emissive: 0x06b6d4, emissiveIntensity: 0.03 });
        const purpleMat = new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.3, metalness: 0.65, emissive: 0x8b5cf6, emissiveIntensity: 0.03 });
        const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transmission: 0.92, roughness: 0.03, ior: 1.52, thickness: 0.8, clearcoat: 1 });
        const wireMat = new THREE.MeshBasicMaterial({ color: 0xd4a853, wireframe: true, transparent: true, opacity: 0.15 });

        const configs = {
            home: [
                { geo: new THREE.IcosahedronGeometry(0.9, 2), mat: goldGlass, x: 3.5, y: 2, z: -2 },
                { geo: new THREE.OctahedronGeometry(0.55, 0), mat: blueMat, x: -3.5, y: 1.8, z: -1.5 },
                { geo: new THREE.TorusGeometry(0.65, 0.18, 32, 80), mat: cyanMat, x: -2.5, y: -2, z: -3 },
                { geo: new THREE.DodecahedronGeometry(0.45, 0), mat: purpleMat, x: 4, y: -1.5, z: -2.5 },
                { geo: new THREE.TorusKnotGeometry(0.4, 0.12, 128, 16, 2, 3), mat: goldMat, x: 0, y: 3.2, z: -4 },
                { geo: new THREE.IcosahedronGeometry(1.4, 1), mat: wireMat, x: -1, y: -1, z: -5 },
                { geo: new THREE.SphereGeometry(0.2, 16, 16), mat: goldMat, x: 2, y: -2.5, z: -1 },
            ],
            'the-school': [
                { geo: new THREE.SphereGeometry(0.7, 64, 64), mat: goldGlass, x: 3.5, y: 1.5, z: -2 },
                { geo: new THREE.BoxGeometry(0.9, 0.9, 0.9), mat: blueMat, x: -3.5, y: 2, z: -3 },
                { geo: new THREE.ConeGeometry(0.45, 1.2, 32), mat: cyanMat, x: -2, y: -1.8, z: -2 },
            ],
            'about-us': [
                { geo: new THREE.IcosahedronGeometry(0.7, 1), mat: goldGlass, x: 3.5, y: 1.5, z: -2 },
                { geo: new THREE.TorusGeometry(0.6, 0.15, 32, 60), mat: blueMat, x: -3, y: 2, z: -2.5 },
                { geo: new THREE.OctahedronGeometry(0.4), mat: cyanMat, x: -2, y: -2, z: -2 },
                { geo: new THREE.SphereGeometry(0.25, 32, 32), mat: purpleMat, x: 2, y: -2, z: -1.5 },
            ],
            'principal-desk': [
                { geo: new THREE.SphereGeometry(0.65, 64, 64), mat: goldGlass, x: 3.5, y: 1.5, z: -2 },
                { geo: new THREE.BoxGeometry(0.8, 1.2, 0.8), mat: blueMat, x: -3, y: 0.5, z: -3 },
                { geo: new THREE.CylinderGeometry(0.3, 0.3, 1.6, 32), mat: cyanMat, x: -2.5, y: 0, z: -2.5 },
            ],
            admission: [
                { geo: new THREE.TorusGeometry(0.85, 0.12, 32, 80), mat: goldGlass, x: 3.5, y: 1, z: -2 },
                { geo: new THREE.CylinderGeometry(0.3, 0.3, 1.8, 32), mat: blueMat, x: -3.5, y: 0, z: -3 },
                { geo: new THREE.CylinderGeometry(0.3, 0.3, 1.8, 32), mat: blueMat, x: -2, y: 0, z: -3 },
                { geo: new THREE.BoxGeometry(2.2, 0.08, 0.5), mat: goldMat, x: -2.75, y: 1, z: -3 },
            ],
            academics: [
                { geo: new THREE.BoxGeometry(1.3, 0.08, 0.9), mat: goldGlass, x: 3, y: 1.2, z: -2 },
                { geo: new THREE.BoxGeometry(1.3, 0.08, 0.9), mat: blueMat, x: 3, y: 1.35, z: -2 },
                { geo: new THREE.SphereGeometry(0.4, 32, 32), mat: cyanMat, x: -3, y: 1.8, z: -2 },
                { geo: new THREE.TorusGeometry(0.5, 0.1, 32, 60), mat: purpleMat, x: -2, y: -2, z: -3 },
            ],
            facilities: [
                { geo: new THREE.BoxGeometry(1, 1.8, 1), mat: blueMat, x: 3.5, y: 0.5, z: -3 },
                { geo: new THREE.CylinderGeometry(0.55, 0.55, 0.15, 6), mat: goldGlass, x: 3.5, y: 1.6, z: -3 },
                { geo: new THREE.SphereGeometry(0.35, 64, 64), mat: glassMat, x: -3, y: 1.2, z: -2 },
                { geo: new THREE.IcosahedronGeometry(0.55, 1), mat: cyanMat, x: -2, y: -1.5, z: -2.5 },
            ],
            results: [
                { geo: new THREE.CylinderGeometry(0.3, 0.55, 0.9, 32), mat: goldGlass, x: 3, y: 1, z: -2 },
                { geo: new THREE.TorusGeometry(0.45, 0.1, 32, 60), mat: goldMat, x: 3, y: 2.2, z: -2 },
                { geo: new THREE.OctahedronGeometry(0.55), mat: blueMat, x: -3, y: 1, z: -2 },
                { geo: new THREE.DodecahedronGeometry(0.35), mat: cyanMat, x: -2, y: -1.8, z: -2 },
            ],
            gallery: [
                { geo: new THREE.BoxGeometry(1.1, 0.8, 0.7), mat: blueMat, x: 3, y: 1, z: -2 },
                { geo: new THREE.CylinderGeometry(0.22, 0.22, 0.5, 32), mat: goldGlass, x: 3, y: 1, z: -1.3 },
                { geo: new THREE.SphereGeometry(0.35, 32, 32), mat: purpleMat, x: -3, y: 1.8, z: -2 },
                { geo: new THREE.TorusKnotGeometry(0.35, 0.1, 100, 16), mat: cyanMat, x: -2, y: -1.2, z: -3 },
            ],
            contact: [
                { geo: new THREE.SphereGeometry(0.55, 64, 64), mat: goldGlass, x: 3, y: 1, z: -2 },
                { geo: new THREE.ConeGeometry(0.35, 0.9, 32), mat: blueMat, x: -3, y: 1, z: -2 },
                { geo: new THREE.TorusGeometry(0.65, 0.12, 32, 60), mat: cyanMat, x: -2, y: -1.8, z: -3 },
            ],
        };

        const pageConfig = configs[page] || configs['home'];
        pageConfig.forEach(c => this.addFloatingGeometry(c.geo, c.mat, c.x, c.y, c.z));
        this.currentPage = page;
    }

    addFloatingGeometry(geometry, material, x, y, z) {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(x, y, z);
        mesh.userData = {
            originalPos: { x, y, z },
            floatSpeed: Math.random() * 0.4 + 0.2,
            floatAmplitude: Math.random() * 0.25 + 0.08,
            rotateSpeed: {
                x: (Math.random() - 0.5) * 0.008,
                y: (Math.random() - 0.5) * 0.008,
                z: (Math.random() - 0.5) * 0.004,
            },
            phase: Math.random() * Math.PI * 2,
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
        const time = this.clock.getElapsedTime();

        this.objects.forEach(obj => {
            const d = obj.userData;
            obj.position.y = d.originalPos.y + Math.sin(time * d.floatSpeed + d.phase) * d.floatAmplitude;
            obj.position.x = d.originalPos.x + Math.cos(time * d.floatSpeed * 0.6 + d.phase) * d.floatAmplitude * 0.4;
            obj.rotation.x += d.rotateSpeed.x;
            obj.rotation.y += d.rotateSpeed.y;
            obj.rotation.z += d.rotateSpeed.z;
            // Smooth mouse parallax
            obj.position.x += (this.mouse.x * 0.12 - (obj.position.x - d.originalPos.x - Math.cos(time * d.floatSpeed * 0.6 + d.phase) * d.floatAmplitude * 0.4)) * 0.02;
            obj.position.y += (this.mouse.y * 0.12 - (obj.position.y - d.originalPos.y - Math.sin(time * d.floatSpeed + d.phase) * d.floatAmplitude)) * 0.02;
        });

        // Subtle camera sway
        this.camera.position.x += (this.mouse.x * 0.3 - this.camera.position.x) * 0.02;
        this.camera.position.y += (this.mouse.y * 0.2 - this.camera.position.y) * 0.02;
        this.camera.lookAt(0, 0, 0);

        // Animate key light
        if (this.keyLight) {
            this.keyLight.position.x = 6 + Math.sin(time * 0.3) * 2;
            this.keyLight.position.y = 4 + Math.cos(time * 0.4) * 1;
        }

        this.renderer.render(this.scene, this.camera);
    }
}

let threeScene;
document.addEventListener('DOMContentLoaded', () => { threeScene = new ThreeScene(); });
