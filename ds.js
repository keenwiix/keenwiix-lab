// ============================================
// KEENWIIX DESIGN SYSTEM — INTERACTIONS
// ============================================

(function () {
    'use strict';

    // ==========================================
    // HEADER SCROLL EFFECT
    // ==========================================
    const header = document.querySelector('.site-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }, { passive: true });
    }

    // ==========================================
    // MOBILE MENU
    // ==========================================
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    const body = document.body;

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            const isActive = hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            body.style.overflow = isActive ? 'hidden' : '';
            hamburger.setAttribute('aria-expanded', isActive);
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                body.style.overflow = '';
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                body.style.overflow = '';
                hamburger.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // ==========================================
    // SMOOTH SCROLL (anchor links)
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#' || href.length < 2) return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offset = 100;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================
    // SCROLL PROGRESS
    // ==========================================
    const progressBtn = document.querySelector('.scroll-progress');
    if (progressBtn) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const maxHeight = document.documentElement.scrollHeight - window.innerHeight;
            const percentage = maxHeight > 0 ? Math.round((scrolled / maxHeight) * 100) : 0;

            progressBtn.textContent = percentage + '%';
            progressBtn.classList.toggle('visible', scrolled > 500);
        }, { passive: true });

        progressBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==========================================
    // REVEAL ANIMATIONS
    // ==========================================
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion && 'IntersectionObserver' in window) {
        const animatableSelectors = [
            '.color-swatch',
            '.radius-item',
            '.type-row',
            '.comp-block',
            '.ds-card-comp',
            '.pattern-card'
        ];

        const elements = document.querySelectorAll(animatableSelectors.join(','));

        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('animate');
                    }, (index % 6) * 80);
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        elements.forEach(el => revealObserver.observe(el));
    } else {
        document.querySelectorAll('.color-swatch, .radius-item, .type-row, .comp-block, .ds-card-comp, .pattern-card').forEach(el => {
            el.classList.add('animate');
        });
    }

    // ==========================================
    // COPY COLOR ON CLICK ⭐ — фишка DS
    // ==========================================
    const colorSwatches = document.querySelectorAll('.color-swatch');

    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', async () => {
            const hex = swatch.getAttribute('data-copy');
            if (!hex) return;

            try {
                await navigator.clipboard.writeText(hex);

                // Визуальный фидбек
                swatch.classList.add('copied');

                const nameEl = swatch.querySelector('.swatch-name');
                if (nameEl) {
                    const originalText = nameEl.textContent;
                    // Получаем оригинальное имя (без ✓)
                    const cleanText = originalText.replace(/\s*✓$/, '');
                    nameEl.dataset.original = cleanText;
                }

                setTimeout(() => {
                    swatch.classList.remove('copied');
                }, 1500);
            } catch (err) {
                // Fallback для старых браузеров
                const textarea = document.createElement('textarea');
                textarea.value = hex;
                textarea.style.position = 'fixed';
                textarea.style.opacity = '0';
                document.body.appendChild(textarea);
                textarea.select();
                try {
                    document.execCommand('copy');
                    swatch.classList.add('copied');
                    setTimeout(() => swatch.classList.remove('copied'), 1500);
                } catch (e) {
                    console.warn('Copy failed', e);
                }
                document.body.removeChild(textarea);
            }
        });
    });

    // ==========================================
    // DS STACK — subtle mouse effect (desktop)
    // ==========================================
    const dsStack = document.querySelector('.ds-stack');
    const heroVisual = document.querySelector('.hero-visual');

    if (dsStack && heroVisual && window.matchMedia('(min-width: 1024px)').matches && !prefersReducedMotion) {
        let rafId = null;

        heroVisual.addEventListener('mousemove', (e) => {
            if (rafId) return;
            rafId = requestAnimationFrame(() => {
                const rect = heroVisual.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;

                const rotateY = -15 + x * 20;
                const rotateX = 8 - y * 20;

                dsStack.style.animation = 'none';
                dsStack.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
                rafId = null;
            });
        }, { passive: true });

        heroVisual.addEventListener('mouseleave', () => {
            dsStack.style.animation = '';
            dsStack.style.transform = '';
        });
    }

    // ==========================================
    // ACTIVE NAV LINK ON SCROLL
    // ==========================================
    const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
    const sections = Array.from(navLinks)
        .map(link => {
            const id = link.getAttribute('href');
            return { link, section: document.querySelector(id) };
        })
        .filter(item => item.section);

    if (sections.length) {
        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY + 150;

            sections.forEach(({ link, section }) => {
                const top = section.offsetTop;
                const bottom = top + section.offsetHeight;

                if (scrollPos >= top && scrollPos < bottom) {
                    link.style.color = 'var(--text)';
                } else {
                    link.style.color = '';
                }
            });
        }, { passive: true });
    }

    // ==========================================
    // CONSOLE SIGNATURE
    // ==========================================
    console.log(
        '%cKeenwiix Design System',
        'font-family: "Alex Brush", cursive; font-size: 28px; color: #F5F5F5; padding: 8px;'
    );
    console.log(
        '%cA system, not a style guide.',
        'font-family: Inter, sans-serif; font-size: 12px; color: #A0A0A0;'
    );

})();