/* ════════════════════════════════════════════════════════
   FRIEREN: BEYOND JOURNEY'S END — script.js
   Animations, Interactions & Dynamic Effects
   ════════════════════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {

    /* ════════════════════════════════════
       1. PAGE LOADER
    ════════════════════════════════════ */
    const loader = document.querySelector('.page-loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.classList.add('gone');
                setTimeout(() => loader.remove(), 900);
            }, 1800);
        });
    }

    /* ════════════════════════════════════
       2. CUSTOM CURSOR
    ════════════════════════════════════ */
    const cursor = document.querySelector('.cursor');
    const cursorTrail = document.querySelector('.cursor-trail');

    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (cursor) {
            cursor.style.left = mouseX + 'px';
            cursor.style.top = mouseY + 'px';
        }
    });

    // Smooth trail loop
    function trailLoop() {
        trailX += (mouseX - trailX) * 0.12;
        trailY += (mouseY - trailY) * 0.12;
        if (cursorTrail) {
            cursorTrail.style.left = trailX + 'px';
            cursorTrail.style.top = trailY + 'px';
        }
        requestAnimationFrame(trailLoop);
    }
    trailLoop();

    // Hover states
    const hoverTargets = document.querySelectorAll(
        'a, button, .char-card, .arc-card, .magic-card, .world-card, .aside-card, .cta-btn'
    );
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => cursor && cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor && cursor.classList.remove('hover'));
    });

    /* ════════════════════════════════════
       3. NAVBAR SCROLL BEHAVIOR
    ════════════════════════════════════ */
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 80) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }, { passive: true });
    }

    // Mobile nav toggle
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('open');
        });
    }

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
                if (navLinks) navLinks.classList.remove('open');
            }
        });
    });

    /* ════════════════════════════════════
       4. STAR FIELD GENERATOR
    ════════════════════════════════════ */
    function generateStars(containerId, count = 80, small = false) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const fragment = document.createDocumentFragment();
        for (let i = 0; i < count; i++) {
            const star = document.createElement('div');
            const size = small
                ? Math.random() * 1.5 + 0.5
                : Math.random() * 2.5 + 0.5;

            star.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: white;
                border-radius: 50%;
                left: ${Math.random() * 100}%;
                top:  ${Math.random() * 100}%;
                opacity: ${Math.random() * 0.7 + 0.1};
                animation: starTwinkle ${Math.random() * 4 + 2}s ease-in-out ${Math.random() * 4}s infinite;
            `;
            fragment.appendChild(star);
        }
        container.appendChild(fragment);
    }

    // Inject twinkle keyframes
    const twinkleStyle = document.createElement('style');
    twinkleStyle.textContent = `
        @keyframes starTwinkle {
            0%, 100% { opacity: 0.1; transform: scale(1); }
            50%       { opacity: 0.9; transform: scale(1.3); }
        }
    `;
    document.head.appendChild(twinkleStyle);

    generateStars('heroStars', 120);
    generateStars('legacyStars', 100, true);

    /* ════════════════════════════════════
       5. FLOATING RUNES (HERO)
    ════════════════════════════════════ */
    const runeContainer = document.getElementById('heroRunes');
    if (runeContainer) {
        const runeChars = ['ᚠ', 'ᚢ', 'ᚦ', 'ᚨ', 'ᚱ', 'ᚲ', 'ᚷ', 'ᚹ', 'ᚺ', 'ᚾ', 'ᛁ', 'ᛃ', '✦', '◈', '⧖', 'Ψ', 'Ω', 'Σ', 'Δ', 'Φ'];
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < 15; i++) {
            const rune = document.createElement('div');
            const char = runeChars[Math.floor(Math.random() * runeChars.length)];
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const dur = Math.random() * 20 + 15;
            const size = Math.random() * 1.2 + 0.6;

            rune.style.cssText = `
                position: absolute;
                left: ${x}%;
                top:  ${y}%;
                font-family: 'Cormorant Garamond', serif;
                font-size: ${size}rem;
                color: rgba(212, 175, 55, ${Math.random() * 0.15 + 0.05});
                animation: runeFloat ${dur}s ease-in-out ${Math.random() * -20}s infinite;
                pointer-events: none;
                user-select: none;
            `;
            rune.textContent = char;
            fragment.appendChild(rune);
        }
        runeContainer.appendChild(fragment);

        const runeStyle = document.createElement('style');
        runeStyle.textContent = `
            @keyframes runeFloat {
                0%, 100% { transform: translateY(0) rotate(0deg);    opacity: 0.3; }
                25%       { transform: translateY(-30px) rotate(5deg);  opacity: 0.8; }
                75%       { transform: translateY(20px)  rotate(-5deg); opacity: 0.2; }
            }
        `;
        document.head.appendChild(runeStyle);
    }

    /* ════════════════════════════════════
       6. MAGIC PARTICLES (MAGIC SECTION)
    ════════════════════════════════════ */
    const magicParticles = document.getElementById('magicParticles');
    if (magicParticles) {
        const colors = ['#c084fc', '#a3c4dc', '#d4af37', '#4dd9c0', '#7c5cbf'];
        const fragment = document.createDocumentFragment();

        for (let i = 0; i < 60; i++) {
            const p = document.createElement('div');
            const col = colors[Math.floor(Math.random() * colors.length)];
            const sz = Math.random() * 3 + 1;
            const dur = Math.random() * 12 + 8;
            const x = Math.random() * 100;

            p.style.cssText = `
                position: absolute;
                left: ${x}%;
                bottom: -10px;
                width:  ${sz}px;
                height: ${sz}px;
                border-radius: 50%;
                background: ${col};
                box-shadow: 0 0 ${sz * 3}px ${col};
                animation: magicFloat ${dur}s ease-in ${Math.random() * -dur}s infinite;
                pointer-events: none;
            `;
            fragment.appendChild(p);
        }
        magicParticles.appendChild(fragment);

        const mpStyle = document.createElement('style');
        mpStyle.textContent = `
            @keyframes magicFloat {
                0%   { transform: translateY(0) translateX(0); opacity: 0; }
                10%  { opacity: 0.8; }
                90%  { opacity: 0.3; }
                100% { transform: translateY(-100vh) translateX(${(Math.random() - 0.5) * 100}px); opacity: 0; }
            }
        `;
        document.head.appendChild(mpStyle);
    }

    /* ════════════════════════════════════
       7. METEORS RAIN (LEGACY SECTION)
    ════════════════════════════════════ */
    const meteorsRain = document.getElementById('meteorsRain');
    if (meteorsRain) {
        const fragment = document.createDocumentFragment();
        for (let i = 0; i < 18; i++) {
            const meteor = document.createElement('div');
            const len = Math.random() * 120 + 60;
            const dur = Math.random() * 2 + 1;
            const delay = Math.random() * 6;
            const x = Math.random() * 120 - 10;

            meteor.style.cssText = `
                position: absolute;
                top: -20px;
                left: ${x}%;
                width: ${len}px;
                height: 1px;
                background: linear-gradient(90deg, rgba(255,255,255,0), rgba(212,175,55,0.8), rgba(255,255,255,0));
                transform: rotate(-30deg);
                transform-origin: right center;
                animation: meteorFall ${dur}s ease-in ${delay}s infinite;
                pointer-events: none;
            `;
            fragment.appendChild(meteor);
        }
        meteorsRain.appendChild(fragment);

        const metStyle = document.createElement('style');
        metStyle.textContent = `
            @keyframes meteorFall {
                0%   { transform: rotate(-30deg) translateX(-200px); opacity: 0; }
                10%  { opacity: 1; }
                80%  { opacity: 1; }
                100% { transform: rotate(-30deg) translateX(600px); opacity: 0; }
            }
        `;
        document.head.appendChild(metStyle);
    }

    /* ════════════════════════════════════
       8. MANA TOGGLE BUTTON (MAGIC SECTION)
    ════════════════════════════════════ */
    const manaToggleBtn = document.getElementById('manaToggle');
    const manaToggleText = document.getElementById('manaToggleText');
    const manaPerceived = document.getElementById('manaPerceived');
    let manaReleased = false;

    if (manaToggleBtn && manaPerceived) {
        manaToggleBtn.addEventListener('click', () => {
            manaReleased = !manaReleased;

            if (manaToggleText) {
                manaToggleText.textContent = manaReleased ? 'Suprimir Mana' : 'Liberar Mana';
            }

            manaPerceived.style.width = manaReleased ? '100%' : '3%';
            manaPerceived.style.background = manaReleased
                ? 'linear-gradient(90deg, #7c5cbf, #c084fc, #ffffff)'
                : 'linear-gradient(90deg, #5c4d7d, #7c5cbf)';

            // Flash effect
            manaToggleBtn.style.boxShadow = manaReleased
                ? '0 0 60px rgba(200,130,255,0.6)'
                : '0 0 0px rgba(200,130,255,0)';

            // Screen flash
            const flash = document.createElement('div');
            flash.style.cssText = `
                position: fixed; inset: 0; z-index: 9997; pointer-events: none;
                background: rgba(200,130,255,0.08);
                animation: flashOut 0.6s ease-out forwards;
            `;
            document.body.appendChild(flash);
            const flashStyle = document.createElement('style');
            flashStyle.textContent = `@keyframes flashOut { to { opacity: 0; } }`;
            document.head.appendChild(flashStyle);
            setTimeout(() => flash.remove(), 700);
        });
    }

    /* ════════════════════════════════════
       9. GSAP ANIMATIONS
    ════════════════════════════════════ */
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        /* ── GSAP Reveal Elements ── */
        const revealEls = document.querySelectorAll('.gs_reveal');

        revealEls.forEach(el => {
            let xFrom = 0, yFrom = 60;

            if (el.classList.contains('gs_reveal_fromLeft')) { xFrom = -80; yFrom = 0; }
            if (el.classList.contains('gs_reveal_fromRight')) { xFrom = 80; yFrom = 0; }

            gsap.fromTo(el,
                { x: xFrom, y: yFrom, autoAlpha: 0 },
                {
                    x: 0, y: 0, autoAlpha: 1,
                    duration: 1.2,
                    ease: 'expo.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 88%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        });

        /* ── Stat Bars — trigger when in view ── */
        const statFills = document.querySelectorAll('.stat-fill');
        statFills.forEach(fill => {
            const targetWidth = fill.style.getPropertyValue('--fill') || fill.style.width;
            fill.style.width = '0%';

            ScrollTrigger.create({
                trigger: fill,
                start: 'top 90%',
                onEnter: () => {
                    fill.style.transition = 'width 1.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s';
                    fill.style.width = targetWidth;
                }
            });
        });

        /* ── Hero Parallax ── */
        gsap.to('.hero-content', {
            y: 100,
            ease: 'none',
            scrollTrigger: {
                trigger: '.hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true
            }
        });

        /* ── Section Titles Underline Animate ── */
        const sectionTitles = document.querySelectorAll('.section-title');
        sectionTitles.forEach(title => {
            gsap.fromTo(title,
                { '--underline-w': '0px' },
                {
                    '--underline-w': '50px',
                    duration: 0.8,
                    ease: 'power2.out',
                    scrollTrigger: { trigger: title, start: 'top 85%' }
                }
            );
        });

        /* ── Arc Cards Stagger ── */
        const arcCards = document.querySelectorAll('.arc-card');
        if (arcCards.length) {
            gsap.fromTo(arcCards,
                { y: 50, autoAlpha: 0 },
                {
                    y: 0, autoAlpha: 1,
                    stagger: 0.1,
                    duration: 0.9,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.arcs-grid',
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        }

        /* ── World Cards Stagger ── */
        const worldCards = document.querySelectorAll('.world-card');
        if (worldCards.length) {
            gsap.fromTo(worldCards,
                { y: 40, autoAlpha: 0 },
                {
                    y: 0, autoAlpha: 1,
                    stagger: 0.08,
                    duration: 0.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.world-grid',
                        start: 'top 82%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        }

        /* ── Magic Cards Stagger ── */
        const magicCards = document.querySelectorAll('.magic-cards-grid .magic-card');
        if (magicCards.length) {
            gsap.fromTo(magicCards,
                { y: 50, autoAlpha: 0 },
                {
                    y: 0, autoAlpha: 1,
                    stagger: 0.12,
                    duration: 0.9,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.magic-cards-grid',
                        start: 'top 82%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        }

        /* ── Char Cards Stagger ── */
        const charCards = document.querySelectorAll('.char-card');
        if (charCards.length) {
            gsap.fromTo(charCards,
                { y: 60, autoAlpha: 0 },
                {
                    y: 0, autoAlpha: 1,
                    stagger: 0.12,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.chars-grid',
                        start: 'top 85%',
                        toggleActions: 'play none none reverse'
                    }
                }
            );
        }

        /* ── Legacy Stats Count Up ── */
        const legacyStats = document.querySelectorAll('.legacy-stat-num');
        legacyStats.forEach(stat => {
            ScrollTrigger.create({
                trigger: stat,
                start: 'top 85%',
                once: true,
                onEnter: () => {
                    const raw = stat.textContent.trim();
                    const num = parseFloat(raw.replace(/[^0-9.]/g, ''));
                    const pre = raw.replace(/[0-9.]+/, '').split(num.toString())[0] || '';
                    const suf = raw.replace(/[^a-zA-Z+#]/g, '') || '';

                    if (!isNaN(num)) {
                        let start = 0;
                        const dur = 2000;
                        const step = timestamp => {
                            if (!start) start = timestamp;
                            const prog = Math.min((timestamp - start) / dur, 1);
                            const ease = 1 - Math.pow(1 - prog, 3);
                            const curr = num * ease;
                            stat.textContent = pre + (Number.isInteger(num) ? Math.round(curr) : curr.toFixed(1)) + suf;
                            if (prog < 1) requestAnimationFrame(step);
                        };
                        requestAnimationFrame(step);
                    }
                }
            });
        });

        /* ── Meteors Scene Parallax ── */
        gsap.to('.meteors-text', {
            y: -40,
            ease: 'none',
            scrollTrigger: {
                trigger: '.meteors-scene',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });

        /* ── Story BG Text Parallax ── */
        gsap.to('.story-bg-text', {
            y: 80,
            ease: 'none',
            scrollTrigger: {
                trigger: '.story-section',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
            }
        });

    } // end GSAP block

    /* ════════════════════════════════════
       10. CHAR CARD MOUSE PARALLAX
    ════════════════════════════════════ */
    document.querySelectorAll('.char-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const dx = (e.clientX - cx) / rect.width;
            const dy = (e.clientY - cy) / rect.height;
            const tiltX = dy * -6;
            const tiltY = dx * 6;

            card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-8px)`;
            card.style.transition = 'transform 0.1s linear, box-shadow 0.5s';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
            card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.5s';
        });
    });

    /* ════════════════════════════════════
       11. MAGIC CARD GLOW
    ════════════════════════════════════ */
    document.querySelectorAll('.magic-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            card.style.setProperty('--mouse-x', x + '%');
            card.style.setProperty('--mouse-y', y + '%');
            card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(212,175,55,0.06), rgba(255,255,255,0.02) 50%)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.background = '';
        });
    });

    /* ════════════════════════════════════
       12. ASIDE CARD ORNAMENTS
    ════════════════════════════════════ */
    const asideStyle = document.createElement('style');
    asideStyle.textContent = `
        .aside-card::after {
            content: '';
            position: absolute;
            bottom: 10px; right: 10px;
            width: 20px; height: 20px;
            border-right: 1px solid rgba(212,175,55,0.2);
            border-bottom: 1px solid rgba(212,175,55,0.2);
        }
        .aside-card::before {
            content: '';
            position: absolute;
            top: 10px; left: 10px;
            width: 20px; height: 20px;
            border-left: 1px solid rgba(212,175,55,0.2);
            border-top:  1px solid rgba(212,175,55,0.2);
        }
        .nav-links.open {
            display: flex;
            flex-direction: column;
            position: fixed;
            top: 0; left: 0; right: 0;
            background: rgba(13,17,32,0.98);
            padding: 5rem 2rem 2rem;
            gap: 1.5rem;
            z-index: 999;
            backdrop-filter: blur(20px);
        }
        .nav-links.open .nav-link {
            font-size: 1.2rem;
            letter-spacing: 3px;
        }
        .webgl-section.gs_reveal {
            opacity: 1 !important;
            visibility: visible !important;
        }
    `;
    document.head.appendChild(asideStyle);

    /* ════════════════════════════════════
       13. SECTION ACTIVE NAV HIGHLIGHT
    ════════════════════════════════════ */
    const sections = document.querySelectorAll('section[id]');
    const navAnchors = document.querySelectorAll('.nav-link');

    const observerOpts = { rootMargin: '-40% 0px -40% 0px', threshold: 0 };
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navAnchors.forEach(a => {
                    a.style.color = a.getAttribute('href') === `#${id}`
                        ? 'var(--gold)'
                        : '';
                });
            }
        });
    }, observerOpts);

    sections.forEach(s => sectionObserver.observe(s));

    /* ════════════════════════════════════
       14. ARC CARD NUMBER PULSE ON HOVER
    ════════════════════════════════════ */
    document.querySelectorAll('.arc-card').forEach(card => {
        const num = card.querySelector('.arc-number');
        card.addEventListener('mouseenter', () => {
            if (num) num.style.transform = 'scale(1.05)';
        });
        card.addEventListener('mouseleave', () => {
            if (num) num.style.transform = '';
        });
    });

    /* ════════════════════════════════════
       15. HERO CHARACTER MOUSE PARALLAX
    ════════════════════════════════════ */
    const heroChar = document.querySelector('.hero-character');
    if (heroChar) {
        document.addEventListener('mousemove', (e) => {
            const dx = (e.clientX / window.innerWidth - 0.5) * 20;
            const dy = (e.clientY / window.innerHeight - 0.5) * 10;
            heroChar.style.transform = `translate(${dx}px, ${dy}px)`;
            heroChar.style.transition = 'transform 0.6s ease-out';
        });
    }

    /* ════════════════════════════════════
       16. WORLD CARD SCROLL REVEAL
           (Fallback if no GSAP)
    ════════════════════════════════════ */
    if (typeof IntersectionObserver !== 'undefined') {
        const cardObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry, i) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        entry.target.style.visibility = 'visible';
                    }, i * 80);
                }
            });
        }, { threshold: 0.1 });

        // Only apply to elements not already handled by GSAP
        if (typeof gsap === 'undefined') {
            document.querySelectorAll('.world-card, .aside-card').forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
                cardObserver.observe(el);
            });
        }
    }

    /* ════════════════════════════════════
       17. ARC FAN CAROUSEL 3D
    ════════════════════════════════════ */
    const arcItems = document.querySelectorAll('.arc-fan-item');
    const arcDotsContainer = document.getElementById('arcDots');
    const btnPrev = document.getElementById('arcPrev');
    const btnNext = document.getElementById('arcNext');
    let arcIndex = 0;

    if (arcItems.length > 0 && arcDotsContainer) {
        // Create dots
        arcItems.forEach((_, i) => {
            const dot = document.createElement('div');
            dot.className = 'arc-dot' + (i === 0 ? ' active' : '');
            dot.addEventListener('click', () => updateArcCarousel(i));
            arcDotsContainer.appendChild(dot);
        });

        const dots = document.querySelectorAll('.arc-dot');

        function updateArcCarousel(index) {
            arcIndex = index;

            // Update dots
            dots.forEach((dot, i) => {
                dot.classList.toggle('active', i === index);
            });

            // Update items
            arcItems.forEach((item, i) => {
                item.classList.remove('arc-active');

                let offset = i - arcIndex;
                let rotY = offset * -25;
                let transZ = Math.abs(offset) * -80;
                let transX = offset * 40;
                let scale = 1 - Math.abs(offset) * 0.05;
                let opacity = 1 - Math.abs(offset) * 0.15;
                let zIndex = 100 - Math.abs(offset);

                if (offset === 0) {
                    item.classList.add('arc-active');
                    item.style.transform = `translate(-50%, -50%) translateZ(0) scale(1)`;
                    item.style.filter = 'brightness(1)';
                    item.style.opacity = 1;
                    item.style.zIndex = 100;
                    item.style.left = '50%';
                    item.style.top = '50%';
                } else {
                    item.style.transform = `translate(-50%, -50%) translateX(${transX}px) translateZ(${transZ}px) rotateY(${rotY}deg) scale(${scale})`;
                    item.style.filter = 'brightness(0.6)';
                    item.style.opacity = opacity > 0 ? opacity : 0;
                    item.style.zIndex = zIndex;
                    item.style.left = '50%';
                    item.style.top = '50%';
                }
            });
        }

        arcItems.forEach(item => {
            item.style.transformOrigin = 'center center';
        });
        updateArcCarousel(0);

        if (btnPrev) btnPrev.addEventListener('click', () => {
            let nextIndex = arcIndex - 1;
            if (nextIndex < 0) nextIndex = arcItems.length - 1;
            updateArcCarousel(nextIndex);
        });
        if (btnNext) btnNext.addEventListener('click', () => {
            let nextIndex = arcIndex + 1;
            if (nextIndex >= arcItems.length) nextIndex = 0;
            updateArcCarousel(nextIndex);
        });
    }

    /* ════════════════════════════════════
       18. HIMMEL SPLIT SLIDER
    ════════════════════════════════════ */
    const splitSection = document.getElementById('himmelSplit');
    const sideA = document.getElementById('himmelSideA');
    const sideB = document.getElementById('himmelSideB');
    const splitLine = document.getElementById('himmelLine');

    if (splitSection && sideA && sideB && splitLine) {
        splitSection.addEventListener('mousemove', (e) => {
            const rect = splitSection.getBoundingClientRect();
            let xPos = ((e.clientX - rect.left) / rect.width) * 100;
            xPos = Math.max(0, Math.min(100, xPos));

            sideA.style.clipPath = `polygon(0 0, ${xPos}% 0, ${xPos}% 100%, 0 100%)`;
            sideB.style.clipPath = `polygon(${xPos}% 0, 100% 0, 100% 100%, ${xPos}% 100%)`;
            splitLine.style.left = `${xPos}%`;
        });

        splitSection.addEventListener('touchmove', (e) => {
            const rect = splitSection.getBoundingClientRect();
            let xPos = ((e.touches[0].clientX - rect.left) / rect.width) * 100;
            xPos = Math.max(0, Math.min(100, xPos));

            sideA.style.clipPath = `polygon(0 0, ${xPos}% 0, ${xPos}% 100%, 0 100%)`;
            sideB.style.clipPath = `polygon(${xPos}% 0, 100% 0, 100% 100%, ${xPos}% 100%)`;
            splitLine.style.left = `${xPos}%`;
        }, { passive: true });
    }

    /* ════════════════════════════════════
       19. MEMORIES PARALLAX ASSÍNCRONO
    ════════════════════════════════════ */
    const memItems = document.querySelectorAll('.mem-item');
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && memItems.length > 0) {
        memItems.forEach((item, i) => {
            const speed = 100 + (i * 80); // Speed factor based on index

            gsap.to(item, {
                y: -speed,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.memories-section',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true
                }
            });
        });
    }

    /* ════════════════════════════════════
       20. LANDO NORRIS STYLE DYNAMIC ANIMATIONS
    ════════════════════════════════════ */

    // --- 1. Lenis Smooth Scroll --- DISABLED
    // if (typeof Lenis !== 'undefined') {
    //     const lenis = new Lenis({
    //         duration: 0.0,  // Reduced from 1.2 for faster scrolling
    //         easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    //         direction: 'vertical',
    //         gestureDirection: 'vertical',
    //         smooth: true,
    //         mouseMultiplier: 1,
    //         smoothTouch: false,
    //         touchMultiplier: 2,
    //         infinite: false,
    //     });

    //     // Integrate Lenis with GSAP ScrollTrigger
    //     if (typeof ScrollTrigger !== 'undefined') {
    //         lenis.on('scroll', ScrollTrigger.update);
    //         gsap.ticker.add((time) => {
    //             lenis.raf(time * 1000);
    //         });
    //         gsap.ticker.lagSmoothing(0);
    //     } else {
    //         function raf(time) {
    //             lenis.raf(time);
    //             requestAnimationFrame(raf);
    //         }
    //         requestAnimationFrame(raf);
    //     }
    // }

    // --- 2. SplitType & Staggered Reveals ---
    if (typeof SplitType !== 'undefined' && typeof gsap !== 'undefined') {
        const textElements = document.querySelectorAll('.section-title, .section-subtitle, .hero-quote p, .story-text p, .arc-card h3');

        textElements.forEach((el) => {
            const split = new SplitType(el, { types: 'lines, words' });

            // Re-wrap lines to prevent overflow clipping during animation
            split.lines.forEach(line => {
                const wrapper = document.createElement('div');
                wrapper.classList.add('line-wrapper');
                wrapper.style.overflow = 'hidden';
                line.parentNode.insertBefore(wrapper, line);
                wrapper.appendChild(line);
            });

            gsap.from(split.words, {
                y: '120%',
                opacity: 0,
                rotationZ: 3,
                duration: 0.8,
                stagger: 0.02,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%",
                    toggleActions: "play none none none"
                }
            });
        });
    }

    // --- 3. Liquid Cursor Fragments ---
    if (typeof gsap !== 'undefined') {
        const fragments = [
            document.querySelector('.cf-1'),
            document.querySelector('.cf-2'),
            document.querySelector('.cf-3')
        ];

        if (fragments[0]) {
            // Adjust speeds to create the "liquid lag" effect
            const delays = [0.1, 0.3, 0.5];

            window.addEventListener('mousemove', (e) => {
                fragments.forEach((f, i) => {
                    gsap.to(f, {
                        opacity: f.classList.contains('cf-1') ? 0.9 : (f.classList.contains('cf-2') ? 0.5 : 0.2),
                        scale: 1,
                        duration: 0.3
                    });

                    gsap.to(f, {
                        left: e.clientX,
                        top: e.clientY,
                        duration: 1 + delays[i],
                        ease: "elastic.out(1, 0.5)"
                    });
                });
            });

            window.addEventListener('mouseout', () => {
                fragments.forEach(f => {
                    gsap.to(f, { opacity: 0, scale: 0, duration: 0.5 });
                });
            });
        }
    }

    // --- 4. Preloader & Hero Entrance ---
    if (typeof gsap !== 'undefined') {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            const tl = gsap.timeline();
            const words = preloader.querySelectorAll('.preloader-word');
            const bar = preloader.querySelector('.preloader-progress-bar');
            const heroContent = document.querySelectorAll('.hero-content > *');

            // Block scrolling
            document.body.style.overflow = 'hidden';
            window.scrollTo(0, 0);

            tl.to(words, {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out"
            })
                .to(bar, {
                    width: "100%",
                    duration: 1.5,
                    ease: "power2.inOut"
                })
                .to(preloader, {
                    y: "-100%",
                    duration: 1,
                    ease: "power4.inOut",
                    onComplete: () => {
                        document.body.style.overflow = '';
                        preloader.remove();
                    }
                });

            if (heroContent.length > 0) {
                tl.fromTo(heroContent, {
                    y: 40, opacity: 0
                }, {
                    y: 0, opacity: 1,
                    duration: 1,
                    stagger: 0.15,
                    ease: "power3.out"
                }, "-=0.5");
            }
        }
    }

}); // end DOMContentLoaded
/* ════════════════════════════════════
   21. INTERAÇÃO 1 — COLECIONÁVEIS: Hover Aura + Focus Dim
════════════════════════════════════ */
const collectGrid = document.querySelector('.collectibles-grid');
const collectCards = document.querySelectorAll('.collect-card');

if (collectGrid && collectCards.length) {
    // Trigger stat bar fills on scroll
    const collectObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.cs-fill').forEach(fill => {
                    const w = fill.style.getPropertyValue('--w');
                    fill.style.width = w;
                });
            }
        });
    }, { threshold: 0.3 });

    collectCards.forEach(card => {
        collectObserver.observe(card);

        card.addEventListener('mouseenter', () => {
            collectGrid.classList.add('has-hover');
            card.classList.add('is-hovered');
        });

        card.addEventListener('mouseleave', () => {
            collectGrid.classList.remove('has-hover');
            card.classList.remove('is-hovered');
        });
    });
}

/* ════════════════════════════════════
   22. INTERAÇÃO 3 — ERA DOS HERÓIS / NOVA JORNADA
════════════════════════════════════ */
const eraSection = document.querySelector('.era-section');
const eraHimmelBtn = document.getElementById('eraHimmel');
const eraFernBtn = document.getElementById('eraFern');
const eraSceneHimmel = document.getElementById('eraSceneHimmel');
const eraSceneFern = document.getElementById('eraSceneFern');

function switchEra(era) {
    if (!eraSection) return;

    if (era === 'fern') {
        eraSection.classList.add('era-is-fern');
        eraHimmelBtn && eraHimmelBtn.classList.remove('active');
        eraFernBtn && eraFernBtn.classList.add('active');
        eraSceneHimmel && eraSceneHimmel.classList.remove('active');
        eraSceneFern && eraSceneFern.classList.add('active');
    } else {
        eraSection.classList.remove('era-is-fern');
        eraFernBtn && eraFernBtn.classList.remove('active');
        eraHimmelBtn && eraHimmelBtn.classList.add('active');
        eraSceneFern && eraSceneFern.classList.remove('active');
        eraSceneHimmel && eraSceneHimmel.classList.add('active');
    }
}

// Start with himmel active
if (eraSceneHimmel) eraSceneHimmel.classList.add('active');

if (eraHimmelBtn) eraHimmelBtn.addEventListener('click', () => switchEra('himmel'));
if (eraFernBtn) eraFernBtn.addEventListener('click', () => switchEra('fern'));

// Hover preview (not full switch, just visual hint)
if (eraHimmelBtn) {
    eraHimmelBtn.addEventListener('mouseenter', () => {
        if (!eraHimmelBtn.classList.contains('active') && typeof gsap !== 'undefined') {
            gsap.to('.era-overlay-himmel', { opacity: 0.5, duration: 0.4 });
        }
    });
    eraHimmelBtn.addEventListener('mouseleave', () => {
        if (!eraHimmelBtn.classList.contains('active') && typeof gsap !== 'undefined') {
            gsap.to('.era-overlay-himmel', { opacity: 0, duration: 0.4 });
        }
    });
}

if (eraFernBtn) {
    eraFernBtn.addEventListener('mouseenter', () => {
        if (!eraFernBtn.classList.contains('active') && typeof gsap !== 'undefined') {
            gsap.to('.era-overlay-fern', { opacity: 0.5, duration: 0.4 });
        }
    });
    eraFernBtn.addEventListener('mouseleave', () => {
        if (!eraFernBtn.classList.contains('active') && typeof gsap !== 'undefined') {
            gsap.to('.era-overlay-fern', { opacity: 0, duration: 0.4 });
        }
    });
}

/* ════════════════════════════════════
   23. MEMORIES: Fade-in & Float on Scroll
════════════════════════════════════ */
const memCards = document.querySelectorAll('.mem-card');
if (memCards.length) {
    const memCardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.2 });
    memCards.forEach(c => memCardObserver.observe(c));
}

/* ════════════════════════════════════
   24. COLLECTIBLES: Add cursor hover to new cards
════════════════════════════════════ */
collectCards.forEach(card => {
    card.addEventListener('mouseenter', () => cursor && cursor.classList.add('hover'));
    card.addEventListener('mouseleave', () => cursor && cursor.classList.remove('hover'));
});

const eraOptions = document.querySelectorAll('.era-option');
eraOptions.forEach(opt => {
    opt.addEventListener('mouseenter', () => cursor && cursor.classList.add('hover'));
    opt.addEventListener('mouseleave', () => cursor && cursor.classList.remove('hover'));
});

/* ════════════════════════════════════
   EFEITOS DA SEÇÃO STORY (FRIEREN)
════════════════════════════════════ */
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    // Parallax no texto gigante de fundo
    gsap.to('.story-bg-text', {
        yPercent: 30, // Faz o texto descer um pouco enquanto a página sobe
        ease: 'none',
        scrollTrigger: {
            trigger: '.story-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true // A animação acompanha exatamente o scroll do mouse
        }
    });
}

// Animação em cascata (stagger) para os cards laterais
gsap.from('.aside-card', {
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2, // Tempo de espera entre a animação de cada card
    ease: 'power3.out',
    scrollTrigger: {
        trigger: '.story-aside',
        start: 'top 85%'
    }
});

// Animação em cascata para os metadados (Mangá, Anime, Gênero)
gsap.from('.meta-item', {
    x: -20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.15,
    ease: 'power2.out',
    scrollTrigger: {
        trigger: '.story-meta',
        start: 'top 90%'
    }
});