/* ════════════════════════════════════════════════════════
   FRIEREN: BEYOND JOURNEY'S END — webgl-magic.js
   WebGL Mana Aura Shader · Three.js r128
   Simula: Supressão → Liberação de Mana de Frieren
   ════════════════════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById('webgl-aura-container');
    if (!container || typeof THREE === 'undefined') return;

    /* ════════════════════════════════════
       SCENE SETUP
    ════════════════════════════════════ */
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 1;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    /* ════════════════════════════════════
       SHADER UNIFORMS
    ════════════════════════════════════ */
    const uniforms = {
        uTime: { value: 0.0 },
        uResolution: { value: new THREE.Vector2(container.clientWidth, container.clientHeight) },
        uSuppression: { value: 0.08 },   // Começa suprimida (como Frieren normalmente)
        uPulse: { value: 0.0 },    // Flash ao liberar
        uColorCore: { value: new THREE.Color('#e8d5ff') },  // Branco lilás — core
        uColorMid: { value: new THREE.Color('#c084fc') },  // Zoltraak púrpura
        uColorOuter: { value: new THREE.Color('#4dd9c0') },  // Teal mágico
        uColorGold: { value: new THREE.Color('#d4af37') },  // Dourado — Flamme
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    };

    /* ════════════════════════════════════
       VERTEX SHADER
    ════════════════════════════════════ */
    const vertexShader = /* glsl */`
        varying vec2 vUv;
        void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
    `;

    /* ════════════════════════════════════
       FRAGMENT SHADER
       Baseado em: FBM + Radial Wave + 
       Suppression Envelope + Core Bloom
    ════════════════════════════════════ */
    const fragmentShader = /* glsl */`
        precision highp float;

        uniform float uTime;
        uniform vec2  uResolution;
        uniform float uSuppression;   // 0.0 = totalmente suprimida, 1.0 = liberada
        uniform float uPulse;         // flash de liberação
        uniform vec3  uColorCore;
        uniform vec3  uColorMid;
        uniform vec3  uColorOuter;
        uniform vec3  uColorGold;
        uniform vec2  uMouse;

        varying vec2 vUv;

        /* ── Hash & Noise ── */
        float hash12(vec2 p) {
            p = fract(p * vec2(127.1, 311.7));
            p += dot(p, p + 19.31);
            return fract(p.x * p.y);
        }

        float hash21(float p) {
            return fract(sin(p) * 43758.5453);
        }

        /* ── Smooth noise 2D ── */
        float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            float a = hash12(i);
            float b = hash12(i + vec2(1.0, 0.0));
            float c = hash12(i + vec2(0.0, 1.0));
            float d = hash12(i + vec2(1.0, 1.0));
            return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
        }

        /* ── Fractal Brownian Motion ── */
        float fbm(vec2 p, int octaves) {
            float val = 0.0;
            float amp = 0.5;
            float freq = 1.0;
            for (int i = 0; i < 6; i++) {
                if (i >= octaves) break;
                val  += amp * noise(p * freq);
                freq *= 2.1;
                amp  *= 0.48;
            }
            return val;
        }

        /* ── Domain-warped FBM (plasma efeito) ── */
        float warpedFbm(vec2 p, float t) {
            vec2 q = vec2(
                fbm(p + vec2(0.0, 0.0) + t * 0.2, 4),
                fbm(p + vec2(5.2, 1.3) + t * 0.15, 4)
            );
            vec2 r = vec2(
                fbm(p + 4.0 * q + vec2(1.7, 9.2) + t * 0.1, 4),
                fbm(p + 4.0 * q + vec2(8.3, 2.8) + t * 0.08, 4)
            );
            return fbm(p + 4.0 * r, 5);
        }

        /* ── Polar distortion ── */
        vec2 polar(vec2 uv) {
            float angle = atan(uv.y, uv.x);
            float radius = length(uv);
            return vec2(angle / 6.2831853, radius);
        }

        void main() {
            /* ── Coordenadas centradas ── */
            vec2 uv = vUv - 0.5;
            uv.x   *= uResolution.x / uResolution.y;
            float dist = length(uv);

            /* ── Supressão como envelope de raio ── */
            // suppression = 0.08 → maxRadius ≈ 0.05 (quase invisível)
            // suppression = 1.0  → maxRadius ≈ 1.5  (preenche tela)
            float supp      = uSuppression;
            float maxRadius = mix(0.06, 1.6, supp);
            float speed     = mix(0.4, 2.8, supp);
            float t         = uTime * speed;

            /* ── Warp FBM (intensidade varia com supressão) ── */
            vec2 warpUv = uv * mix(1.5, 5.5, supp) + t * 0.15;
            float plasma = warpedFbm(warpUv, t);

            /* ── Onda radial (rings de mana) ── */
            float ringFreq  = mix(8.0, 20.0, supp);
            float ringSpeed = mix(2.0, 8.0, supp);
            float rings     = sin(dist * ringFreq - t * ringSpeed) * 0.5 + 0.5;
            rings           = pow(rings, mix(3.0, 1.5, supp));

            /* ── Influência do mouse ── */
            vec2 mouseUv = uMouse - 0.5;
            mouseUv.x   *= uResolution.x / uResolution.y;
            float mouseDist = length(uv - mouseUv * 0.4);
            float mouseRipple = sin(mouseDist * 25.0 - t * 6.0) * 0.5 + 0.5;
            mouseRipple *= exp(-mouseDist * 5.0) * 0.3;

            /* ── Máscara radial de supressão ── */
            float falloff = mix(4.0, 2.0, supp);
            float mask    = smoothstep(maxRadius, maxRadius * 0.3, dist);
            mask         *= exp(-dist * falloff);

            /* ── Core bloom (centro sempre visível levemente) ── */
            float coreSize      = mix(0.015, 0.08, supp);
            float coreIntensity = mix(2.0, 0.8, supp);
            float core          = exp(-dist / coreSize) * coreIntensity;

            /* ── Intensidade combinada ── */
            float intensity = (
                plasma  * mix(0.6, 1.0, supp) +
                rings   * mix(0.2, 0.6, supp) +
                mouseRipple
            ) * mask + core;

            intensity *= mix(0.5, 2.2, supp);

            /* ── Mistura de cores ── */
            // Quando suprimida: ouro sutil (Flamme's technique)
            // Quando liberada: gradiente púrpura-teal dramático
            float colorMix1 = plasma;
            float colorMix2 = rings;

            vec3 innerColor  = mix(uColorCore, uColorGold,  colorMix1 * 0.4);
            vec3 outerColor  = mix(uColorMid,  uColorOuter, colorMix2);
            vec3 finalColor  = mix(innerColor, outerColor, smoothstep(0.0, 0.5, dist / maxRadius));

            // Gold shimmer na borda (técnica de Flamme)
            float goldEdge  = smoothstep(maxRadius * 0.7, maxRadius * 0.9, dist) *
                               smoothstep(maxRadius, maxRadius * 0.85, dist);
            finalColor      = mix(finalColor, uColorGold, goldEdge * 0.4 * supp);

            // Pulse flash ao liberar/suprimir
            finalColor += uColorCore * uPulse * exp(-dist * 3.0);

            /* ── Alpha ── */
            float alpha = intensity;
            alpha       = clamp(alpha, 0.0, 1.0);

            /* ── Gamma correction leve ── */
            finalColor = pow(max(finalColor, vec3(0.0)), vec3(0.88));

            gl_FragColor = vec4(finalColor, alpha);
        }
    `;

    /* ════════════════════════════════════
       MESH
    ════════════════════════════════════ */
    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    /* ════════════════════════════════════
       ANIMATION LOOP
    ════════════════════════════════════ */
    let animId;
    let lastTime = 0;
    const targetFPS = 30; // Limit to 30 FPS instead of 60
    const frameInterval = 1000 / targetFPS;

    function animate(time) {
        if (time - lastTime >= frameInterval) {
            uniforms.uTime.value = time * 0.001;
            renderer.render(scene, camera);
            lastTime = time;
        }
        animId = requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);

    /* ════════════════════════════════════
       MOUSE INTERACTION
    ════════════════════════════════════ */
    container.addEventListener('mousemove', (e) => {
        const rect = container.getBoundingClientRect();
        uniforms.uMouse.value.set(
            (e.clientX - rect.left) / rect.width,
            1.0 - (e.clientY - rect.top) / rect.height
        );
    });

    /* ════════════════════════════════════
       RESIZE HANDLER
    ════════════════════════════════════ */
    const resizeObserver = new ResizeObserver(() => {
        if (!container) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        renderer.setSize(w, h);
        uniforms.uResolution.value.set(w, h);
    });
    resizeObserver.observe(container);

    /* ════════════════════════════════════
       TOGGLE MANA BUTTON
    ════════════════════════════════════ */
    const toggleBtn = document.getElementById('toggle-mana-btn');
    let isSuppressed = true; // começa suprimida

    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            isSuppressed = !isSuppressed;
            toggleBtn.textContent = isSuppressed ? 'Suprimir Mana' : 'Liberar Mana';
            toggleBtn.classList.toggle('suppressed', isSuppressed);

            const targetValue = isSuppressed ? 0.08 : 1.0;

            // Se GSAP disponível: tween suave
            if (typeof gsap !== 'undefined') {
                gsap.killTweensOf(uniforms.uSuppression);
                gsap.to(uniforms.uSuppression, {
                    value: targetValue,
                    duration: isSuppressed ? 3.0 : 2.0,
                    ease: isSuppressed ? 'power3.in' : 'power2.out',
                });

                // Pulse flash ao liberar
                if (!isSuppressed) {
                    gsap.fromTo(uniforms.uPulse,
                        { value: 1.5 },
                        { value: 0.0, duration: 1.8, ease: 'power3.out' }
                    );
                }
            } else {
                // Fallback sem GSAP
                let current = uniforms.uSuppression.value;
                const target = targetValue;
                const step = () => {
                    current += (target - current) * 0.03;
                    uniforms.uSuppression.value = current;
                    if (Math.abs(target - current) > 0.001) requestAnimationFrame(step);
                };
                step();
            }
        });
    }

    /* ════════════════════════════════════
       CLEANUP (Intersection Observer)
       Pausa o loop quando fora da tela
    ════════════════════════════════════ */
    if (typeof IntersectionObserver !== 'undefined') {
        const visibilityObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if (!animId) requestAnimationFrame(animate);
                } else {
                    cancelAnimationFrame(animId);
                    animId = null;
                }
            });
        }, { threshold: 0.01 });

        visibilityObserver.observe(container);
    }
});