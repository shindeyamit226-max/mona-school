/* ═══════════════════════════════════════
   APP.JS — Peak Level + Robust Loading
   ═══════════════════════════════════════ */

(function () {
    'use strict';

    let currentPage = 'home';
    let contentReady = false;

    const $ = id => document.getElementById(id);
    const app = $('app');
    const loader = $('loader');
    const loaderBar = $('loader-bar');
    const loaderPercent = $('loader-percent');
    const header = $('main-header');
    const scrollProgress = $('scroll-progress');
    const backToTop = $('back-to-top');
    const mobileMenuBtn = $('mobile-menu-btn');
    const mobileMenu = $('mobile-menu');
    const mobileClose = $('mobile-close');
    const themeToggle = $('theme-toggle');
    const navLinks = document.querySelectorAll('.nav-link[data-page]');
    const cursor = $('cursor');

    // ═══════ CUSTOM CURSOR ═══════
    function initCursor() {
        if (!cursor || window.innerWidth <= 768) return;
        let cx = 0, cy = 0, tx = 0, ty = 0;
        document.addEventListener('mousemove', (e) => { tx = e.clientX; ty = e.clientY; });
        (function loop() {
            cx += (tx - cx) * 0.15; cy += (ty - cy) * 0.15;
            cursor.style.transform = `translate(${cx}px, ${cy}px)`;
            requestAnimationFrame(loop);
        })();
        const targets = 'a, button, .btn, .card, .topper-card, .facility-card, .gallery-item, .faq-item, .nav-link, .mobile-link, input, textarea, select';
        document.addEventListener('mouseover', (e) => { if (e.target.closest(targets)) cursor.classList.add('hovering'); });
        document.addEventListener('mouseout', (e) => { if (e.target.closest(targets)) cursor.classList.remove('hovering'); });
        document.addEventListener('mousedown', () => cursor.classList.add('clicking'));
        document.addEventListener('mouseup', () => cursor.classList.remove('clicking'));
    }

    // ═══════ LOADER — hides only after content is ready ═══════
    function runLoader(callback) {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 12 + 4;
            if (progress > 90) progress = 90; // Cap at 90 until content ready
            if (loaderBar) loaderBar.style.width = progress + '%';
            if (loaderPercent) loaderPercent.textContent = Math.round(progress) + '%';
        }, 180);

        // When content is ready, finish the bar
        function finishLoader() {
            clearInterval(interval);
            let p = 90;
            const finish = setInterval(() => {
                p += 5;
                if (p > 100) p = 100;
                if (loaderBar) loaderBar.style.width = p + '%';
                if (loaderPercent) loaderPercent.textContent = Math.round(p) + '%';
                if (p >= 100) {
                    clearInterval(finish);
                    setTimeout(() => { if (loader) loader.classList.add('hidden'); }, 300);
                }
            }, 50);
        }

        // Give content time to render, then finish
        setTimeout(finishLoader, 1200);
    }

    // ═══════ ROUTING ═══════
    function handleRoute() {
        const hash = window.location.hash.slice(1) || 'home';
        const page = PAGE_ALIASES[hash] || hash;
        const target = PAGES[page] ? page : 'home';
        currentPage = target;
        renderPage(target);
        updateActiveNav(target);
        try { if (threeScene) threeScene.createSceneForPage(target); } catch(e) {}
        window.scrollTo({ top: 0 });
    }

    function renderPage(page) {
        try {
            const html = PAGES[page]();
            if (!html || html.length < 10) {
                console.error('Page content empty:', page);
                app.innerHTML = '<div style="text-align:center;padding:10rem 2rem;"><h2>Page not found</h2><a href="#home" class="btn btn-gold" style="margin-top:1rem;">Go Home</a></div>';
            } else {
                app.innerHTML = html;
            }
        } catch(e) {
            console.error('Page render error:', page, e);
            app.innerHTML = '<div style="text-align:center;padding:10rem 2rem;"><h2>Error loading page</h2><a href="#home" class="btn btn-gold" style="margin-top:1rem;">Go Home</a></div>';
        }

        // Force visible immediately — no transition delay on first load
        app.style.opacity = '1';
        app.style.transform = 'translateY(0)';
        contentReady = true;

        // Init features after a tick
        setTimeout(() => {
            try { initScrollAnimations(); } catch(e) { console.warn('Scroll anim error:', e); }
            try { initTilt(); } catch(e) {}
            try { initCounters(); } catch(e) {}
            try { initFAQs(); } catch(e) {}
            try { initMagnetic(); } catch(e) {}
        }, 100);
    }

    function updateActiveNav(page) {
        navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('data-page') === page));
        if (mobileMenu) mobileMenu.classList.remove('open');
    }

    // ═══════ SCROLL ═══════
    function onScroll() {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (header) header.classList.toggle('scrolled', scrollY > 60);
        if (docHeight > 0 && scrollProgress) scrollProgress.style.width = (scrollY / docHeight * 100) + '%';
        if (backToTop) backToTop.classList.toggle('visible', scrollY > 600);
        const heroContent = document.querySelector('.hero-content');
        if (heroContent && scrollY < 800) {
            heroContent.style.transform = `translateY(${scrollY * 0.12}px)`;
            heroContent.style.opacity = Math.max(0, 1 - scrollY / 700);
        }
    }

    // ═══════ SCROLL ANIMATIONS ═══════
    function initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger').forEach(el => observer.observe(el));

        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);
            ScrollTrigger.getAll().forEach(t => t.kill());

            gsap.utils.toArray('.card').forEach((card, i) => {
                gsap.from(card, { scrollTrigger: { trigger: card, start: 'top 88%' }, opacity: 0, y: 45, duration: 0.7, delay: (i % 3) * 0.1, ease: 'power3.out' });
            });
            gsap.utils.toArray('.topper-card').forEach((card, i) => {
                gsap.from(card, { scrollTrigger: { trigger: card, start: 'top 88%' }, opacity: 0, y: 30, scale: 0.93, duration: 0.6, delay: (i % 4) * 0.08, ease: 'back.out(1.2)' });
            });
            gsap.utils.toArray('.timeline-item').forEach((item, i) => {
                gsap.from(item, { scrollTrigger: { trigger: item, start: 'top 85%' }, opacity: 0, x: -35, duration: 0.7, delay: i * 0.12, ease: 'power3.out' });
            });
            gsap.utils.toArray('.stat-number[data-count]').forEach(el => {
                const target = parseInt(el.getAttribute('data-count'));
                if (!target) return;
                gsap.from(el, { scrollTrigger: { trigger: el, start: 'top 85%' }, textContent: 0, duration: 2.5, snap: { textContent: 1 }, ease: 'power2.out',
                    onUpdate() { const v = Math.round(parseFloat(el.textContent)); el.textContent = v + (v >= target ? '+' : ''); }
                });
            });
            gsap.utils.toArray('.facility-card').forEach((card, i) => {
                gsap.from(card, { scrollTrigger: { trigger: card, start: 'top 90%' }, opacity: 0, y: 40, rotation: (i % 2 === 0 ? -2 : 2), duration: 0.7, delay: (i % 3) * 0.1, ease: 'power3.out' });
            });
            gsap.utils.toArray('.gallery-item').forEach((item, i) => {
                gsap.from(item, { scrollTrigger: { trigger: item, start: 'top 90%' }, opacity: 0, scale: 0.9, duration: 0.6, delay: (i % 3) * 0.1, ease: 'power2.out' });
            });
            gsap.utils.toArray('.faq-item').forEach((item, i) => {
                gsap.from(item, { scrollTrigger: { trigger: item, start: 'top 88%' }, opacity: 0, x: -20, duration: 0.5, delay: i * 0.08, ease: 'power2.out' });
            });
            gsap.utils.toArray('.section-header').forEach(h => {
                gsap.from(h, { scrollTrigger: { trigger: h, start: 'top 85%' }, opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' });
            });
            gsap.utils.toArray('.admission-table, .fees-table').forEach(table => {
                gsap.from(table, { scrollTrigger: { trigger: table, start: 'top 85%' }, opacity: 0, y: 30, duration: 0.7, ease: 'power3.out' });
            });

            // Hero entrance
            gsap.from('.hero-badge', { opacity: 0, y: -20, duration: 0.8, delay: 0.2, ease: 'power3.out' });
            gsap.from('.hero h1', { opacity: 0, y: 40, duration: 1, delay: 0.4, ease: 'power3.out' });
            gsap.from('.hero p', { opacity: 0, y: 30, duration: 0.8, delay: 0.6, ease: 'power3.out' });
            gsap.from('.hero-actions', { opacity: 0, y: 25, duration: 0.7, delay: 0.8, ease: 'power3.out' });
            gsap.from('.hero-stats', { opacity: 0, y: 20, duration: 0.6, delay: 1, ease: 'power3.out' });
            gsap.from('.page-header h1', { opacity: 0, y: 30, duration: 0.8, delay: 0.1, ease: 'power3.out' });
        }
    }

    // ═══════ TILT ═══════
    function initTilt() {
        if (typeof VanillaTilt === 'undefined') return;
        document.querySelectorAll('.card, .facility-card').forEach(el => {
            if (el.dataset.tiltInit) return;
            VanillaTilt.init(el, { max: 4, speed: 400, glare: true, 'max-glare': 0.08, perspective: 1200, scale: 1.01 });
            el.dataset.tiltInit = 'true';
        });
    }

    // ═══════ MAGNETIC ═══════
    function initMagnetic() {
        document.querySelectorAll('.btn-gold, .btn-outline, .nav-cta').forEach(btn => {
            if (btn.dataset.magnetic) return;
            btn.dataset.magnetic = 'true';
            btn.addEventListener('mousemove', (e) => {
                const r = btn.getBoundingClientRect();
                btn.style.transform = `translate(${(e.clientX-r.left-r.width/2)*0.2}px,${(e.clientY-r.top-r.height/2)*0.2}px)`;
            });
            btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
        });
    }

    // ═══════ COUNTERS ═══════
    function initCounters() {
        document.querySelectorAll('.stat-number[data-count]').forEach(el => {
            if (el.dataset.countInit) return;
            el.dataset.countInit = 'true';
            const target = parseInt(el.getAttribute('data-count'));
            if (!target) return;
            const obs = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) { animateCounter(el, target); obs.unobserve(el); }
                });
            }, { threshold: 0.5 });
            obs.observe(el);
        });
    }

    function animateCounter(el, target) {
        const dur = 2200, start = performance.now();
        (function tick(now) {
            const p = Math.min((now - start) / dur, 1);
            el.textContent = Math.round((1 - Math.pow(1 - p, 4)) * target) + (p >= 1 ? '+' : '');
            if (p < 1) requestAnimationFrame(tick);
        })(start);
    }

    // ═══════ FAQ ═══════
    function initFAQs() {
        document.querySelectorAll('.faq-item').forEach(item => {
            if (item.dataset.faqInit) return;
            item.dataset.faqInit = 'true';
            const q = item.querySelector('.faq-question');
            if (q) q.addEventListener('click', (e) => { e.stopPropagation(); item.classList.toggle('open'); });
        });
    }

    // ═══════ THEME ═══════
    const savedTheme = localStorage.getItem('mona-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    if (themeToggle) themeToggle.textContent = savedTheme === 'dark' ? '🌙' : '☀️';

    function toggleTheme() {
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        themeToggle.textContent = next === 'dark' ? '🌙' : '☀️';
        localStorage.setItem('mona-theme', next);
    }

    // ═══════ EVENTS ═══════
    function bindEvents() {
        window.addEventListener('hashchange', handleRoute);
        window.addEventListener('scroll', onScroll, { passive: true });
        if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.add('open'));
        if (mobileClose) mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
        document.querySelectorAll('.mobile-link').forEach(l => l.addEventListener('click', () => mobileMenu.classList.remove('open')));
        if (themeToggle) themeToggle.addEventListener('click', toggleTheme);
        if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

        // Ripple
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.btn');
            if (!btn) return;
            const r = btn.getBoundingClientRect(), sz = Math.max(r.width, r.height);
            const rip = document.createElement('span');
            rip.style.cssText = `position:absolute;width:${sz}px;height:${sz}px;left:${e.clientX-r.left-sz/2}px;top:${e.clientY-r.top-sz/2}px;background:rgba(255,255,255,.2);border-radius:50%;transform:scale(0);animation:ripple .6s ease-out;pointer-events:none;z-index:10;`;
            btn.style.position = 'relative'; btn.style.overflow = 'hidden';
            btn.appendChild(rip);
            setTimeout(() => rip.remove(), 700);
        });
    }

    // Ripple keyframe
    const s = document.createElement('style');
    s.textContent = '@keyframes ripple{to{transform:scale(4);opacity:0}}';
    document.head.appendChild(s);

    // ═══════ INIT ═══════
    function init() {
        // Render content FIRST
        handleRoute();
        bindEvents();
        onScroll();
        initCursor();

        // Then run loader (which waits for content)
        runLoader();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
