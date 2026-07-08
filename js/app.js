/* ═══════════════════════════════════════
   APP.JS — Peak Level
   Custom Cursor | Loader | Tilt | Magnetic
   Advanced GSAP | Smooth Routing
   ═══════════════════════════════════════ */

(function () {
    'use strict';

    let currentPage = 'home';

    // DOM
    const app = document.getElementById('app');
    const loader = document.getElementById('loader');
    const loaderBar = document.getElementById('loader-bar');
    const loaderPercent = document.getElementById('loader-percent');
    const header = document.getElementById('main-header');
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileClose = document.getElementById('mobile-close');
    const themeToggle = document.getElementById('theme-toggle');
    const navLinks = document.querySelectorAll('.nav-link[data-page]');
    const cursor = document.getElementById('cursor');

    // ═══════ CUSTOM CURSOR ═══════
    function initCursor() {
        if (!cursor || window.innerWidth <= 768) return;

        let cx = 0, cy = 0, tx = 0, ty = 0;

        document.addEventListener('mousemove', (e) => {
            tx = e.clientX;
            ty = e.clientY;
        });

        function updateCursor() {
            cx += (tx - cx) * 0.15;
            cy += (ty - cy) * 0.15;
            cursor.style.transform = `translate(${cx}px, ${cy}px)`;
            requestAnimationFrame(updateCursor);
        }
        updateCursor();

        // Hover detection
        const hoverTargets = 'a, button, .btn, .card, .topper-card, .facility-card, .gallery-item, .faq-item, .nav-link, .mobile-link, input, textarea, select, [data-tilt]';
        document.addEventListener('mouseover', (e) => {
            if (e.target.closest(hoverTargets)) {
                cursor.classList.add('hovering');
            }
        });
        document.addEventListener('mouseout', (e) => {
            if (e.target.closest(hoverTargets)) {
                cursor.classList.remove('hovering');
            }
        });

        // Click animation
        document.addEventListener('mousedown', () => cursor.classList.add('clicking'));
        document.addEventListener('mouseup', () => cursor.classList.remove('clicking'));
    }

    // ═══════ LOADER ═══════
    function runLoader() {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.random() * 15 + 5;
            if (progress > 100) progress = 100;
            if (loaderBar) loaderBar.style.width = progress + '%';
            if (loaderPercent) loaderPercent.textContent = Math.round(progress) + '%';
            if (progress >= 100) {
                clearInterval(interval);
                setTimeout(() => {
                    if (loader) loader.classList.add('hidden');
                }, 400);
            }
        }, 200);
    }

    // ═══════ ROUTING ═══════
    function handleRoute() {
        const hash = window.location.hash.slice(1) || 'home';
        const page = PAGE_ALIASES[hash] || hash;
        const target = PAGES[page] ? page : 'home';

        currentPage = target;
        renderPage(target);
        updateActiveNav(target);
        if (threeScene) threeScene.createSceneForPage(target);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderPage(page) {
        app.style.opacity = '0';
        app.style.transform = 'translateY(24px)';

        setTimeout(() => {
            app.innerHTML = PAGES[page]();
            requestAnimationFrame(() => {
                app.style.opacity = '1';
                app.style.transform = 'translateY(0)';
            });
            setTimeout(() => {
                initScrollAnimations();
                initTilt();
                initCounters();
                initFAQs();
                initMagnetic();
            }, 150);
        }, 350);
    }

    function updateActiveNav(page) {
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('data-page') === page);
        });
        mobileMenu.classList.remove('open');
    }

    // ═══════ SCROLL ═══════
    function onScroll() {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;

        header.classList.toggle('scrolled', scrollY > 60);
        if (docHeight > 0) scrollProgress.style.width = (scrollY / docHeight * 100) + '%';
        backToTop.classList.toggle('visible', scrollY > 600);

        // Parallax hero
        const heroContent = document.querySelector('.hero-content');
        if (heroContent && scrollY < 800) {
            heroContent.style.transform = `translateY(${scrollY * 0.12}px)`;
            heroContent.style.opacity = Math.max(0, 1 - scrollY / 700);
        }
    }

    // ═══════ SCROLL ANIMATIONS (GSAP + IO) ═══════
    function initScrollAnimations() {
        // Intersection Observer for CSS classes
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('visible');
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger').forEach(el => observer.observe(el));

        // GSAP ScrollTrigger enhancements
        if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
            gsap.registerPlugin(ScrollTrigger);

            // Kill old triggers
            ScrollTrigger.getAll().forEach(t => t.kill());

            // Cards stagger
            gsap.utils.toArray('.card').forEach((card, i) => {
                gsap.from(card, {
                    scrollTrigger: { trigger: card, start: 'top 88%', toggleActions: 'play none none none' },
                    opacity: 0, y: 45, duration: 0.7, delay: (i % 3) * 0.1,
                    ease: 'power3.out',
                });
            });

            // Topper cards with scale
            gsap.utils.toArray('.topper-card').forEach((card, i) => {
                gsap.from(card, {
                    scrollTrigger: { trigger: card, start: 'top 88%' },
                    opacity: 0, y: 30, scale: 0.93, duration: 0.6,
                    delay: (i % 4) * 0.08, ease: 'back.out(1.2)',
                });
            });

            // Timeline items
            gsap.utils.toArray('.timeline-item').forEach((item, i) => {
                gsap.from(item, {
                    scrollTrigger: { trigger: item, start: 'top 85%' },
                    opacity: 0, x: -35, duration: 0.7, delay: i * 0.12,
                    ease: 'power3.out',
                });
            });

            // Stat numbers
            gsap.utils.toArray('.stat-number[data-count]').forEach(el => {
                const target = parseInt(el.getAttribute('data-count'));
                if (!target) return;
                gsap.from(el, {
                    scrollTrigger: { trigger: el, start: 'top 85%' },
                    textContent: 0, duration: 2.5, snap: { textContent: 1 },
                    ease: 'power2.out',
                    onUpdate() {
                        const v = Math.round(parseFloat(el.textContent));
                        el.textContent = v + (v >= target ? '+' : '');
                    }
                });
            });

            // Facility cards parallax
            gsap.utils.toArray('.facility-card').forEach((card, i) => {
                gsap.from(card, {
                    scrollTrigger: { trigger: card, start: 'top 90%' },
                    opacity: 0, y: 40, rotation: (i % 2 === 0 ? -2 : 2),
                    duration: 0.7, delay: (i % 3) * 0.1, ease: 'power3.out',
                });
            });

            // Gallery items
            gsap.utils.toArray('.gallery-item').forEach((item, i) => {
                gsap.from(item, {
                    scrollTrigger: { trigger: item, start: 'top 90%' },
                    opacity: 0, scale: 0.9, duration: 0.6,
                    delay: (i % 3) * 0.1, ease: 'power2.out',
                });
            });

            // Hero badge entrance
            gsap.from('.hero-badge', { opacity: 0, y: -20, duration: 0.8, delay: 0.2, ease: 'power3.out' });
            gsap.from('.hero h1', { opacity: 0, y: 40, duration: 1, delay: 0.4, ease: 'power3.out' });
            gsap.from('.hero p', { opacity: 0, y: 30, duration: 0.8, delay: 0.6, ease: 'power3.out' });
            gsap.from('.hero-actions', { opacity: 0, y: 25, duration: 0.7, delay: 0.8, ease: 'power3.out' });
            gsap.from('.hero-stats', { opacity: 0, y: 20, duration: 0.6, delay: 1, ease: 'power3.out' });

            // FAQ items
            gsap.utils.toArray('.faq-item').forEach((item, i) => {
                gsap.from(item, {
                    scrollTrigger: { trigger: item, start: 'top 88%' },
                    opacity: 0, x: -20, duration: 0.5, delay: i * 0.08,
                    ease: 'power2.out',
                });
            });

            // Section headers
            gsap.utils.toArray('.section-header').forEach(h => {
                gsap.from(h, {
                    scrollTrigger: { trigger: h, start: 'top 85%' },
                    opacity: 0, y: 30, duration: 0.8, ease: 'power3.out',
                });
            });

            // Tables
            gsap.utils.toArray('.admission-table, .fees-table').forEach(table => {
                gsap.from(table, {
                    scrollTrigger: { trigger: table, start: 'top 85%' },
                    opacity: 0, y: 30, duration: 0.7, ease: 'power3.out',
                });
            });

            // Page headers
            gsap.from('.page-header h1', { opacity: 0, y: 30, duration: 0.8, delay: 0.1, ease: 'power3.out' });
            gsap.from('.breadcrumb', { opacity: 0, duration: 0.6, delay: 0.3 });
        }
    }

    // ═══════ TILT EFFECT (Vanilla Tilt) ═══════
    function initTilt() {
        if (typeof VanillaTilt === 'undefined') return;
        document.querySelectorAll('.card, .facility-card').forEach(el => {
            if (el.dataset.tiltInit) return;
            VanillaTilt.init(el, {
                max: 4, speed: 400, glare: true, 'max-glare': 0.08,
                perspective: 1200, scale: 1.01,
            });
            el.dataset.tiltInit = 'true';
        });
    }

    // ═══════ MAGNETIC BUTTONS ═══════
    function initMagnetic() {
        document.querySelectorAll('.btn-gold, .btn-outline, .nav-cta').forEach(btn => {
            if (btn.dataset.magnetic) return;
            btn.dataset.magnetic = 'true';

            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
                btn.style.transition = 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
                setTimeout(() => { btn.style.transition = ''; }, 400);
            });
        });
    }

    // ═══════ COUNTERS ═══════
    function initCounters() {
        document.querySelectorAll('.stat-number[data-count]').forEach(el => {
            if (el.dataset.countInit) return;
            el.dataset.countInit = 'true';
            const target = parseInt(el.getAttribute('data-count'));
            if (!target) return;

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter(el, target);
                        observer.unobserve(el);
                    }
                });
            }, { threshold: 0.5 });
            observer.observe(el);
        });
    }

    function animateCounter(el, target) {
        const duration = 2200;
        const start = performance.now();
        function update(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            el.textContent = Math.round(eased * target) + (progress >= 1 ? '+' : '');
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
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
    function toggleTheme() {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        themeToggle.textContent = next === 'dark' ? '🌙' : '☀️';
        localStorage.setItem('mona-theme', next);
    }

    const savedTheme = localStorage.getItem('mona-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);
    if (themeToggle) themeToggle.textContent = savedTheme === 'dark' ? '🌙' : '☀️';

    // ═══════ EVENTS ═══════
    function bindEvents() {
        window.addEventListener('hashchange', handleRoute);
        window.addEventListener('scroll', onScroll, { passive: true });

        mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.add('open'));
        mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => mobileMenu.classList.remove('open'));
        });

        themeToggle.addEventListener('click', toggleTheme);
        backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

        // Ripple on buttons
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.btn');
            if (!btn) return;
            const ripple = document.createElement('span');
            const rect = btn.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.cssText = `position:absolute;width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px;background:rgba(255,255,255,.2);border-radius:50%;transform:scale(0);animation:ripple .6s ease-out;pointer-events:none;z-index:10;`;
            btn.style.position = 'relative'; btn.style.overflow = 'hidden';
            btn.appendChild(ripple);
            setTimeout(() => ripple.remove(), 700);
        });
    }

    // Add ripple keyframe
    const style = document.createElement('style');
    style.textContent = '@keyframes ripple{to{transform:scale(4);opacity:0}}';
    document.head.appendChild(style);

    // ═══════ SMOOTH TRANSITIONS ═══════
    app.style.transition = 'opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1), transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';

    // ═══════ INIT ═══════
    function init() {
        runLoader();
        initCursor();
        handleRoute();
        bindEvents();
        onScroll();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
