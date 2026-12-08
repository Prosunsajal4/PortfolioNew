// ========================================
// Navbar Scroll Effect
// ========================================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ========================================
// Mobile Hamburger Toggle
// ========================================
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// ========================================
// Sliding Nav Indicator
// ========================================
if (navLinks) {
    const indicator = document.createElement('span');
    indicator.className = 'nav-indicator';
    indicator.setAttribute('aria-hidden', 'true');
    navLinks.appendChild(indicator);

    const navItems = Array.from(navLinks.querySelectorAll('a'));
    const activeItem = navItems.find(link => link.classList.contains('active')) || navItems[0];

    const moveIndicator = (link) => {
        if (!link) {
            indicator.style.opacity = '0';
            return;
        }
        indicator.style.opacity = '1';
        indicator.style.width = (link.offsetWidth + 12) + 'px';
        indicator.style.transform = `translate(${link.offsetLeft - 6}px, -50%)`;
    };

    requestAnimationFrame(() => moveIndicator(activeItem));
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => moveIndicator(activeItem));
    }

    navItems.forEach(link => {
        link.addEventListener('mouseenter', () => moveIndicator(link));
        link.addEventListener('focus', () => moveIndicator(link));
    });
    navLinks.addEventListener('mouseleave', () => moveIndicator(activeItem));
    window.addEventListener('resize', () => moveIndicator(activeItem));

    navItems
        .filter(link => link.classList.contains('active'))
        .forEach(link => link.setAttribute('aria-current', 'page'));
}

// ========================================
// Intersection Observer - Fade In Animations
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in, .feature-card, .project-card, .tech-item, .skill-category, .timeline-item, .contact-card, .social-card, .contact-form-wrapper').forEach(el => {
    observer.observe(el);
});

// ========================================
// Project Filter Functionality
// ========================================
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card[data-category]');

if (filterButtons.length > 0) {
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            projectCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = '';
                    setTimeout(() => {
                        card.classList.add('visible');
                    }, 50);
                } else {
                    card.classList.remove('visible');
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// ========================================
// Contact Form Handler (mailto)
// ========================================
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        const mailtoLink = `mailto:prosunsajal123@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

        window.location.href = mailtoLink;

        // Reset form
        contactForm.reset();
    });
}

// ========================================
// Console Easter Egg
// ========================================
console.log('%c⚡ Hey there, fellow developer!', 'color: #7c3aed; font-size: 20px; font-weight: bold;');
console.log('%cThanks for checking out my portfolio. Feel free to reach out!', 'color: #a78bfa; font-size: 14px;');
console.log('%cGitHub: https://github.com/Prosunsajal4', 'color: #a1a1aa; font-size: 12px;');// Updated: Aug 27 - Final version


// ========================================
// EXPERIMENTABLE & AUTONOMOUS ENGINE
// ========================================
(function() {
    'use strict';

    // ----------------------------------------
    // 1. Native Web Audio Synthesizer
    // ----------------------------------------
    const SoundEngine = {
        ctx: null,
        enabled: localStorage.getItem('pm_sound_enabled') === 'true',

        init() {
            if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
                const AudioCtx = window.AudioContext || window.webkitAudioContext;
                this.ctx = new AudioCtx();
            }
            if (this.ctx && this.ctx.state === 'suspended') {
                this.ctx.resume();
            }
        },

        toggle() {
            this.init();
            this.enabled = !this.enabled;
            localStorage.setItem('pm_sound_enabled', this.enabled);
            if (this.enabled) {
                this.playChime(2);
            }
            return this.enabled;
        },

        playTone(freq, type = 'sine', duration = 0.08, gainVal = 0.04) {
            if (!this.enabled) return;
            try {
                this.init();
                if (!this.ctx) return;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = type;
                osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
                gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start();
                osc.stop(this.ctx.currentTime + duration);
            } catch (e) {}
        },

        playTick() {
            this.playTone(1200, 'triangle', 0.03, 0.02);
        },

        playClick() {
            if (!this.enabled) return;
            try {
                this.init();
                if (!this.ctx) return;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(800, this.ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.05);
                gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start();
                osc.stop(this.ctx.currentTime + 0.05);
            } catch (e) {}
        },

        playChime(noteIndex = 0) {
            const scale = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
            const freq = scale[noteIndex % scale.length];
            this.playTone(freq, 'sine', 0.35, 0.06);
        },

        playChord() {
            if (!this.enabled) return;
            [523.25, 659.25, 783.99].forEach((freq, idx) => {
                setTimeout(() => {
                    this.playTone(freq, 'triangle', 0.4, 0.04);
                }, idx * 70);
            });
        },

        playZeroG(on = true) {
            if (!this.enabled) return;
            try {
                this.init();
                if (!this.ctx) return;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sawtooth';
                const startFreq = on ? 400 : 120;
                const endFreq = on ? 80 : 500;
                osc.frequency.setValueAtTime(startFreq, this.ctx.currentTime);
                osc.frequency.exponentialRampToValueAtTime(endFreq, this.ctx.currentTime + 0.4);
                gain.gain.setValueAtTime(0.04, this.ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.4);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start();
                osc.stop(this.ctx.currentTime + 0.4);
            } catch (e) {}
        }
    };

    // ----------------------------------------
    // 2. High-Performance Canvas Engine
    // ----------------------------------------
    const CanvasEngine = {
        ambientCanvas: null,
        ambientCtx: null,
        matrixCanvas: null,
        matrixCtx: null,
        particles: [],
        mouse: { x: -9999, y: -9999 },
        matrixColumns: [],
        shuffling: false,
        animFrame: null,

        init() {
            // Ambient Canvas
            this.ambientCanvas = document.createElement('canvas');
            this.ambientCanvas.id = 'ambient-canvas';
            document.body.prepend(this.ambientCanvas);
            this.ambientCtx = this.ambientCanvas.getContext('2d');

            // Matrix Canvas
            this.matrixCanvas = document.createElement('canvas');
            this.matrixCanvas.id = 'matrix-canvas';
            document.body.prepend(this.matrixCanvas);
            this.matrixCtx = this.matrixCanvas.getContext('2d');

            this.resize();
            window.addEventListener('resize', () => this.resize(), { passive: true });

            window.addEventListener('mousemove', (e) => {
                this.mouse.x = e.clientX;
                this.mouse.y = e.clientY;
            }, { passive: true });

            document.addEventListener('mouseleave', () => {
                this.mouse.x = -9999;
                this.mouse.y = -9999;
            });

            this.createParticles(45);
            this.initMatrix();
            this.loop();
        },

        resize() {
            const w = window.innerWidth;
            const h = window.innerHeight;
            this.ambientCanvas.width = w;
            this.ambientCanvas.height = h;
            this.matrixCanvas.width = w;
            this.matrixCanvas.height = h;
            this.initMatrix();
        },

        createParticles(count) {
            this.particles = [];
            for (let i = 0; i < count; i++) {
                this.particles.push({
                    x: Math.random() * window.innerWidth,
                    y: Math.random() * window.innerHeight,
                    vx: (Math.random() - 0.5) * 0.7,
                    vy: (Math.random() - 0.5) * 0.7,
                    radius: Math.random() * 2 + 1,
                    alpha: Math.random() * 0.5 + 0.2
                });
            }
        },

        initMatrix() {
            const fontSize = 16;
            const cols = Math.floor(window.innerWidth / fontSize);
            this.matrixColumns = [];
            for (let i = 0; i < cols; i++) {
                this.matrixColumns[i] = Math.floor(Math.random() * -50);
            }
        },

        renderMatrix() {
            if (document.documentElement.getAttribute('data-theme') !== 'matrix') return;
            const ctx = this.matrixCtx;
            const w = this.matrixCanvas.width;
            const h = this.matrixCanvas.height;
            const fontSize = 16;

            ctx.fillStyle = 'rgba(2, 11, 4, 0.08)';
            ctx.fillRect(0, 0, w, h);

            ctx.fillStyle = '#00ff66';
            ctx.font = `${fontSize}px monospace`;

            const chars = '01ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ<>{}/*+=';

            for (let i = 0; i < this.matrixColumns.length; i++) {
                const char = chars[Math.floor(Math.random() * chars.length)];
                const x = i * fontSize;
                const y = this.matrixColumns[i] * fontSize;

                // Glowing head
                ctx.fillStyle = '#ffffff';
                ctx.fillText(char, x, y);

                ctx.fillStyle = '#00ff66';
                if (y > 0) {
                    ctx.fillText(chars[Math.floor(Math.random() * chars.length)], x, y - fontSize);
                }

                if (y > h && Math.random() > 0.975) {
                    this.matrixColumns[i] = 0;
                }
                this.matrixColumns[i]++;
            }
        },

        renderAmbient() {
            const ctx = this.ambientCtx;
            const w = this.ambientCanvas.width;
            const h = this.ambientCanvas.height;
            ctx.clearRect(0, 0, w, h);

            const bg = document.documentElement.getAttribute('data-bg');
            if (this.renderScene(bg, ctx, w, h)) return;

            const theme = document.documentElement.getAttribute('data-theme');
            let pColor = '167, 139, 250';
            if (theme === 'matrix') pColor = '0, 255, 102';
            else if (theme === 'synthwave') pColor = '255, 0, 127';
            else if (theme === 'hologram') pColor = '0, 229, 255';

            const speedMap = { crimson: 1.25, ember: 1.35, graphite: 0.65, ocean: 0.85, sapphire: 0.9, emerald: 0.8, amber: 0.6, porcelain: 0.5, sky: 0.55, blossom: 0.7 };
            const sf = speedMap[theme] || 1;

            for (let i = 0; i < this.particles.length; i++) {
                const p = this.particles[i];
                p.x += p.vx * sf;
                p.y += p.vy * sf;

                if (p.x < 0) p.x = w;
                if (p.x > w) p.x = 0;
                if (p.y < 0) p.y = h;
                if (p.y > h) p.y = 0;

                // Mouse interaction
                const dx = this.mouse.x - p.x;
                const dy = this.mouse.y - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 140) {
                    const force = (140 - dist) / 140;
                    p.x -= (dx / dist) * force * 1.5;
                    p.y -= (dy / dist) * force * 1.5;

                    // Line to mouse
                    ctx.strokeStyle = `rgba(${pColor}, ${(1 - dist / 140) * 0.45})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(this.mouse.x, this.mouse.y);
                    ctx.stroke();
                }

                ctx.fillStyle = `rgba(${pColor}, ${p.alpha})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();

                // Connect nearby particles
                for (let j = i + 1; j < this.particles.length; j++) {
                    const p2 = this.particles[j];
                    const pDist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if (pDist < 110) {
                        ctx.strokeStyle = `rgba(${pColor}, ${(1 - pDist / 110) * 0.15})`;
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }
            }
        },

        sceneEcosystem(ctx, w, h) {
            const count = Math.max(36, Math.min(130, Math.floor((w * h) / 24000)));
            const boids = this.ensureArray('ecoBoids', () => Array.from({ length: count }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2
            })));

            const accentHex = (getComputedStyle(document.documentElement).getPropertyValue('--accent') || '').trim().replace('#', '');
            const rgb = accentHex.length === 6
                ? [0, 2, 4].map(i => parseInt(accentHex.substr(i, 2), 16))
                : [124, 58, 237];

            const PERCEPTION = 56;
            const MAX_SPEED = 1.8;
            const MIN_SPEED = 0.6;

            for (let i = 0; i < boids.length; i++) {
                const b = boids[i];
                let alignX = 0, alignY = 0, cohX = 0, cohY = 0, sepX = 0, sepY = 0, neighbors = 0;

                for (let j = 0; j < boids.length; j++) {
                    if (j === i) continue;
                    const o = boids[j];
                    const dx = b.x - o.x;
                    const dy = b.y - o.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist > 0 && dist < PERCEPTION) {
                        alignX += o.vx; alignY += o.vy;
                        cohX += o.x; cohY += o.y;
                        if (dist < 28) { sepX += dx / dist; sepY += dy / dist; }
                        neighbors++;
                        if (dist < 44) {
                            ctx.strokeStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${(1 - dist / 44) * 0.16})`;
                            ctx.lineWidth = 0.7;
                            ctx.beginPath();
                            ctx.moveTo(b.x, b.y);
                            ctx.lineTo(o.x, o.y);
                            ctx.stroke();
                        }
                    }
                }

                if (neighbors > 0) {
                    alignX = (alignX / neighbors - b.vx) * 0.05;
                    alignY = (alignY / neighbors - b.vy) * 0.05;
                    cohX = ((cohX / neighbors) - b.x) * 0.003;
                    cohY = ((cohY / neighbors) - b.y) * 0.003;
                    b.vx += alignX + cohX + sepX * 0.12;
                    b.vy += alignY + cohY + sepY * 0.12;
                }

                // Cursor gravity: gentle repulsion with a tangential swirl
                const mdx = b.x - this.mouse.x;
                const mdy = b.y - this.mouse.y;
                const mDist = Math.hypot(mdx, mdy);
                if (mDist > 0 && mDist < 130) {
                    const force = (130 - mDist) / 130;
                    b.vx += (mdx / mDist) * force * 0.22 + (-mdy / mDist) * force * 0.1;
                    b.vy += (mdy / mDist) * force * 0.22 + (mdx / mDist) * force * 0.1;
                }

                // Soft bounds steering
                if (b.x < 60) b.vx += 0.03;
                if (b.x > w - 60) b.vx -= 0.03;
                if (b.y < 60) b.vy += 0.03;
                if (b.y > h - 60) b.vy -= 0.03;

                const speed = Math.hypot(b.vx, b.vy);
                if (speed > MAX_SPEED) { b.vx = b.vx / speed * MAX_SPEED; b.vy = b.vy / speed * MAX_SPEED; }
                else if (speed > 0 && speed < MIN_SPEED) { b.vx = b.vx / speed * MIN_SPEED; b.vy = b.vy / speed * MIN_SPEED; }

                b.x += b.vx;
                b.y += b.vy;
                if (b.x < -10) b.x = w + 10; else if (b.x > w + 10) b.x = -10;
                if (b.y < -10) b.y = h + 10; else if (b.y > h + 10) b.y = -10;

                ctx.fillStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.75)`;
                ctx.beginPath();
                ctx.arc(b.x, b.y, i % 9 === 0 ? 2.2 : 1.4, 0, Math.PI * 2);
                ctx.fill();
            }
        },

        renderScene(bg, ctx, w, h) {
            const scenes = {
                matrix: () => this.sceneMatrix(ctx, w, h),
                numbers: () => this.sceneNumbers(ctx, w, h),
                glitter: () => this.sceneGlitter(ctx, w, h),
                tunnel: () => this.sceneTunnel(ctx, w, h),
                galaxy: () => this.sceneGalaxy(ctx, w, h),
                rain: () => this.sceneRain(ctx, w, h),
                snow: () => this.sceneSnow(ctx, w, h),
                bokeh: () => this.sceneBokeh(ctx, w, h),
                fireworks: () => this.sceneFireworks(ctx, w, h),
                dna: () => this.sceneDna(ctx, w, h),
                hex: () => this.sceneHex(ctx, w, h),
                circuit: () => this.sceneCircuit(ctx, w, h),
                ecosystem: () => this.sceneEcosystem(ctx, w, h)
            };
            if (!scenes[bg]) return false;
            scenes[bg]();
            return true;
        },

        ensureArray(name, factory) {
            if (!this[name] || this[name].length === 0) this[name] = factory();
            return this[name];
        },

        sceneMatrix(ctx, w, h) {
            if (!this.matrixScene) {
                const fontSize = 16;
                const cols = Math.floor(w / fontSize);
                this.matrixScene = { fontSize, cols, drops: Array.from({length: cols}, () => Math.random() * -40) };
            }
            const { fontSize, drops } = this.matrixScene;
            ctx.fillStyle = 'rgba(2, 11, 4, 0.12)';
            ctx.fillRect(0, 0, w, h);
            ctx.font = fontSize + 'px monospace';
            const chars = '0123456789ｱｲｳｴｵ<>{}/*+=';
            for (let i = 0; i < drops.length; i++) {
                const char = chars[Math.floor(Math.random() * chars.length)];
                const x = i * fontSize;
                const y = drops[i] * fontSize;
                ctx.fillStyle = '#ffffff';
                ctx.fillText(char, x, y);
                ctx.fillStyle = '#00ff66';
                if (y > 0) ctx.fillText(chars[Math.floor(Math.random() * chars.length)], x, y - fontSize);
                if (y > h && Math.random() > 0.975) drops[i] = 0;
                drops[i]++;
            }
        },

        sceneNumbers(ctx, w, h) {
            if (!this.numberDrops) {
                const cols = Math.floor(w / 22);
                this.numberDrops = Array.from({length: cols}, () => ({ y: Math.random() * -h, speed: 2 + Math.random() * 4, val: Math.floor(Math.random() * 9999) }));
            }
            ctx.fillStyle = 'rgba(5, 5, 12, 0.18)';
            ctx.fillRect(0, 0, w, h);
            ctx.font = 'bold 14px monospace';
            ctx.fillStyle = 'rgba(124, 58, 237, 0.85)';
            this.numberDrops.forEach((d, i) => {
                const x = i * 22 + 8;
                ctx.fillText(String(d.val).padStart(4, '0'), x, d.y);
                d.y += d.speed;
                if (d.y > h + 20) { d.y = -20; d.val = Math.floor(Math.random() * 9999); d.speed = 2 + Math.random() * 4; }
                if (Math.random() > 0.98) d.val = Math.floor(Math.random() * 9999);
            });
        },

        sceneGlitter(ctx, w, h) {
            if (!this.glitterParticles) {
                this.glitterParticles = Array.from({length: 120}, () => ({ x: Math.random()*w, y: Math.random()*h, r: Math.random()*2.2+0.6, a: Math.random(), va: (Math.random()-0.5)*0.04, vx: (Math.random()-0.5)*0.6, vy: (Math.random()-0.5)*0.6, hue: Math.random()*360 }));
            }
            ctx.fillStyle = 'rgba(8, 8, 16, 0.25)';
            ctx.fillRect(0, 0, w, h);
            this.glitterParticles.forEach(p => {
                p.x += p.vx; p.y += p.vy; p.a += p.va;
                if (p.a < 0.1 || p.a > 1) p.va *= -1;
                if (p.x < 0) p.x = w; if (p.x > w) p.x = 0;
                if (p.y < 0) p.y = h; if (p.y > h) p.y = 0;
                const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r*6);
                g.addColorStop(0, 'hsla(' + p.hue + ',90%,70%,' + p.a + ')');
                g.addColorStop(1, 'hsla(' + p.hue + ',90%,70%,0)');
                ctx.fillStyle = g;
                ctx.beginPath(); ctx.arc(p.x, p.y, p.r*6, 0, Math.PI*2); ctx.fill();
            });
            ctx.font = 'bold 44px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillStyle = 'rgba(255,255,255,0.08)';
            ctx.fillText('PROSUN', w/2, h/2);
            ctx.textAlign = 'left';
        },

        sceneTunnel(ctx, w, h) {
            if (!this.tunnelT) this.tunnelT = 0;
            this.tunnelT += 0.02;
            ctx.fillStyle = 'rgba(4, 4, 10, 0.25)';
            ctx.fillRect(0, 0, w, h);
            const cx = w/2, cy = h/2;
            for (let i = 0; i < 18; i++) {
                const z = (i + (this.tunnelT * 4 % 1)) * 0.08;
                const scale = 1 / (1 - z * 0.9);
                const size = Math.min(w, h) * 0.12 * scale;
                const alpha = Math.max(0, 1 - z * 1.1);
                ctx.strokeStyle = 'rgba(124, 58, 237, ' + alpha + ')';
                ctx.lineWidth = 2;
                ctx.strokeRect(cx - size/2, cy - size/2, size, size);
            }
        },

        sceneGalaxy(ctx, w, h) {
            if (!this.galaxyStars) {
                this.galaxyStars = Array.from({length: 260}, () => {
                    const a = Math.random() * Math.PI * 2;
                    const r = Math.random() * Math.min(w,h) * 0.45;
                    return { a, r, size: Math.random()*1.8+0.4, speed: 0.0008 + Math.random()*0.002, hue: 200 + Math.random()*120 };
                });
            }
            ctx.fillStyle = 'rgba(3, 3, 8, 0.22)';
            ctx.fillRect(0, 0, w, h);
            const cx = w/2, cy = h/2;
            this.galaxyStars.forEach(s => {
                s.a += s.speed;
                const x = cx + Math.cos(s.a) * s.r;
                const y = cy + Math.sin(s.a) * s.r * 0.55;
                ctx.fillStyle = 'hsla(' + s.hue + ',80%,75%,0.85)';
                ctx.beginPath(); ctx.arc(x, y, s.size, 0, Math.PI*2); ctx.fill();
            });
            // core
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 80);
            g.addColorStop(0, 'rgba(255,255,255,0.35)');
            g.addColorStop(1, 'rgba(124,58,237,0)');
            ctx.fillStyle = g;
            ctx.beginPath(); ctx.arc(cx, cy, 80, 0, Math.PI*2); ctx.fill();
        },

        sceneRain(ctx, w, h) {
            if (!this.rainDrops) {
                this.rainDrops = Array.from({length: 180}, () => ({ x: Math.random()*w, y: Math.random()*h, l: 10 + Math.random()*18, s: 6 + Math.random()*8 }));
            }
            ctx.fillStyle = 'rgba(4, 6, 16, 0.25)';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
            ctx.lineWidth = 1;
            this.rainDrops.forEach(d => {
                ctx.beginPath();
                ctx.moveTo(d.x, d.y);
                ctx.lineTo(d.x - 1, d.y + d.l);
                ctx.stroke();
                d.y += d.s;
                d.x -= 0.3;
                if (d.y > h) { d.y = -20; d.x = Math.random()*w; }
            });
        },

        sceneSnow(ctx, w, h) {
            if (!this.snowFlakes) {
                this.snowFlakes = Array.from({length: 140}, () => ({ x: Math.random()*w, y: Math.random()*h, r: Math.random()*2.5+0.8, s: 0.5 + Math.random()*1.8, drift: (Math.random()-0.5)*0.6 }));
            }
            ctx.fillStyle = 'rgba(6, 8, 18, 0.2)';
            ctx.fillRect(0, 0, w, h);
            ctx.fillStyle = 'rgba(255,255,255,0.85)';
            this.snowFlakes.forEach(f => {
                ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI*2); ctx.fill();
                f.y += f.s; f.x += f.drift;
                if (f.y > h) { f.y = -5; f.x = Math.random()*w; }
                if (f.x < 0 || f.x > w) f.x = (f.x + w) % w;
            });
        },

        sceneBokeh(ctx, w, h) {
            if (!this.bokehCircles) {
                this.bokehCircles = Array.from({length: 28}, () => ({ x: Math.random()*w, y: Math.random()*h, r: 40 + Math.random()*90, vx: (Math.random()-0.5)*0.4, vy: (Math.random()-0.5)*0.4, hue: Math.random()*360 }));
            }
            ctx.fillStyle = 'rgba(4, 4, 10, 0.18)';
            ctx.fillRect(0, 0, w, h);
            this.bokehCircles.forEach(c => {
                c.x += c.vx; c.y += c.vy;
                if (c.x < -c.r) c.x = w + c.r; if (c.x > w + c.r) c.x = -c.r;
                if (c.y < -c.r) c.y = h + c.r; if (c.y > h + c.r) c.y = -c.r;
                const g = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, c.r);
                g.addColorStop(0, 'hsla(' + c.hue + ',70%,60%,0.22)');
                g.addColorStop(1, 'hsla(' + c.hue + ',70%,60%,0)');
                ctx.fillStyle = g;
                ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI*2); ctx.fill();
            });
        },

        sceneFireworks(ctx, w, h) {
            if (!this.fireParticles) this.fireParticles = [];
            ctx.fillStyle = 'rgba(4, 4, 10, 0.2)';
            ctx.fillRect(0, 0, w, h);
            if (Math.random() > 0.96) {
                const x = Math.random() * w;
                const y = Math.random() * h * 0.6;
                const hue = Math.random() * 360;
                for (let i = 0; i < 40; i++) {
                    const a = (Math.PI * 2 * i) / 40;
                    const sp = 2 + Math.random() * 3;
                    this.fireParticles.push({ x, y, vx: Math.cos(a)*sp, vy: Math.sin(a)*sp, life: 1, hue });
                }
            }
            this.fireParticles = this.fireParticles.filter(p => p.life > 0);
            this.fireParticles.forEach(p => {
                p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.life -= 0.018;
                ctx.fillStyle = 'hsla(' + p.hue + ',90%,65%,' + p.life + ')';
                ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, Math.PI*2); ctx.fill();
            });
        },

        sceneDna(ctx, w, h) {
            if (!this.dnaT) this.dnaT = 0;
            this.dnaT += 0.03;
            ctx.fillStyle = 'rgba(4, 4, 10, 0.22)';
            ctx.fillRect(0, 0, w, h);
            const cx = w/2, strands = 2;
            for (let s = 0; s < strands; s++) {
                ctx.beginPath();
                for (let y = 0; y < h; y += 4) {
                    const x = cx + Math.sin((y + this.dnaT*60) * 0.02 + s*Math.PI) * (w * 0.18);
                    if (y === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
                }
                ctx.strokeStyle = s === 0 ? 'rgba(124,58,237,0.8)' : 'rgba(14,165,233,0.8)';
                ctx.lineWidth = 2;
                ctx.stroke();
            }
            // rungs
            for (let y = 0; y < h; y += 18) {
                const x1 = cx + Math.sin((y + this.dnaT*60) * 0.02) * (w * 0.18);
                const x2 = cx + Math.sin((y + this.dnaT*60) * 0.02 + Math.PI) * (w * 0.18);
                ctx.strokeStyle = 'rgba(255,255,255,0.18)';
                ctx.lineWidth = 1;
                ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
            }
        },

        sceneHex(ctx, w, h) {
            if (!this.hexT) this.hexT = 0;
            this.hexT += 0.02;
            ctx.fillStyle = 'rgba(4, 4, 10, 0.25)';
            ctx.fillRect(0, 0, w, h);
            const size = 34;
            const cols = Math.ceil(w / (size * 1.5)) + 1;
            const rows = Math.ceil(h / (size * Math.sqrt(3))) + 1;
            for (let r = 0; r < rows; r++) {
                for (let c = 0; c < cols; c++) {
                    const x = c * size * 1.5;
                    const y = r * size * Math.sqrt(3) + (c % 2 ? size * Math.sqrt(3)/2 : 0);
                    const pulse = 0.25 + 0.25 * Math.sin(this.hexT + (c + r) * 0.4);
                    ctx.strokeStyle = 'rgba(124, 58, 237, ' + pulse + ')';
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    for (let i = 0; i < 6; i++) {
                        const a = Math.PI / 3 * i;
                        const px = x + size * 0.45 * Math.cos(a);
                        const py = y + size * 0.45 * Math.sin(a);
                        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                    }
                    ctx.closePath();
                    ctx.stroke();
                }
            }
        },

        sceneCircuit(ctx, w, h) {
            if (!this.circuitLines) {
                this.circuitLines = Array.from({length: 40}, () => {
                    const horizontal = Math.random() > 0.5;
                    return {
                        x: Math.random() * w,
                        y: Math.random() * h,
                        len: 60 + Math.random() * 120,
                        horizontal,
                        speed: 0.8 + Math.random() * 1.6,
                        hue: Math.random() > 0.5 ? 260 : 190
                    };
                });
            }
            ctx.fillStyle = 'rgba(4, 4, 10, 0.22)';
            ctx.fillRect(0, 0, w, h);
            this.circuitLines.forEach(l => {
                ctx.strokeStyle = 'hsla(' + l.hue + ',80%,60%,0.7)';
                ctx.lineWidth = 2;
                ctx.beginPath();
                if (l.horizontal) { ctx.moveTo(l.x, l.y); ctx.lineTo(l.x + l.len, l.y); }
                else { ctx.moveTo(l.x, l.y); ctx.lineTo(l.x, l.y + l.len); }
                ctx.stroke();
                // node
                ctx.fillStyle = 'hsla(' + l.hue + ',90%,70%,0.9)';
                ctx.beginPath(); ctx.arc(l.horizontal ? l.x + l.len : l.x, l.horizontal ? l.y : l.y + l.len, 3, 0, Math.PI*2); ctx.fill();
                if (l.horizontal) { l.x += l.speed; if (l.x > w) l.x = -l.len; }
                else { l.y += l.speed; if (l.y > h) l.y = -l.len; }
            });
        },

        loop() {
            if (!document.hidden && !document.body.classList.contains('dx-shuffling')) {
                this.renderAmbient();
                this.renderMatrix();
            }
            this.animFrame = requestAnimationFrame(() => this.loop());
        }
    };

    // ----------------------------------------
    // 3. Dynamic Click Sparks & Shockwave
    // ----------------------------------------
    function spawnSparks(x, y, count = 14) {
        const theme = document.documentElement.getAttribute('data-theme');
        const colors = theme === 'matrix' 
            ? ['#00ff66', '#55ff99', '#ffffff'] 
            : theme === 'synthwave' 
            ? ['#ff007f', '#00f0ff', '#ffe600'] 
            : theme === 'hologram' 
            ? ['#00e5ff', '#c084fc', '#ffffff'] 
            : ['#7c3aed', '#ec4899', '#a78bfa', '#ffffff'];

        for (let i = 0; i < count; i++) {
            const spark = document.createElement('div');
            spark.className = 'click-spark';
            const size = Math.random() * 6 + 3;
            spark.style.width = `${size}px`;
            spark.style.height = `${size}px`;
            spark.style.left = `${x}px`;
            spark.style.top = `${y}px`;
            spark.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            spark.style.boxShadow = `0 0 10px ${spark.style.backgroundColor}`;

            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 70 + 30;
            const tx = Math.cos(angle) * velocity;
            const ty = Math.sin(angle) * velocity;
            spark.style.setProperty('--tx', `${tx}px`);
            spark.style.setProperty('--ty', `${ty}px`);

            document.body.appendChild(spark);
            setTimeout(() => spark.remove(), 600);
        }
    }

    document.addEventListener('click', (e) => {
        // Avoid spawning sparks directly inside terminal or buttons if desired, but nice everywhere
        if (!e.target.closest('.pm-terminal-body')) {
            spawnSparks(e.clientX, e.clientY, 12);
            SoundEngine.playClick();
        }
    });

    // ----------------------------------------
    // 4. 3D Card Tilt & Dynamic Spotlight
    // ----------------------------------------
    const TiltEngine = {
        enabled: true,

        init() {
            const targets = document.querySelectorAll(
                '.feature-card, .project-card, .skill-category, .contact-card, .about-stat, .timeline-content'
            );

            targets.forEach(card => {
                if (!card.querySelector('.card-spotlight')) {
                    const spotlight = document.createElement('div');
                    spotlight.className = 'card-spotlight';
                    card.style.position = 'relative';
                    card.appendChild(spotlight);
                }

                card.addEventListener('mousemove', (e) => {
                    if (!this.enabled || card.classList.contains('zero-g-floating')) return;
                    const rect = card.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    const y = e.clientY - rect.top;

                    card.style.setProperty('--mouse-x', `${x}px`);
                    card.style.setProperty('--mouse-y', `${y}px`);

                    const normX = (x / rect.width - 0.5) * 2;
                    const normY = (y / rect.height - 0.5) * 2;

                    card.style.transform = `perspective(900px) rotateX(${-normY * 7}deg) rotateY(${normX * 7}deg) scale3d(1.02, 1.02, 1.02)`;
                });

                card.addEventListener('mouseleave', () => {
                    if (card.classList.contains('zero-g-floating')) return;
                    card.style.transform = '';
                });

                card.addEventListener('mouseenter', () => {
                    SoundEngine.playTick();
                });
            });
        }
    };

    // ----------------------------------------
    // 5. Magnetic Buttons & Badges
    // ----------------------------------------
    const MagneticEngine = {
        enabled: true,

        init() {
            const magneticElements = document.querySelectorAll('.btn, .nav-cta, .logo, .filter-btn, .exp-dock-btn');

            magneticElements.forEach(el => {
                el.addEventListener('mousemove', (e) => {
                    if (!this.enabled) return;
                    if (document.documentElement.getAttribute('data-interaction') !== 'magnetic') return;
                    const rect = el.getBoundingClientRect();
                    const cx = rect.left + rect.width / 2;
                    const cy = rect.top + rect.height / 2;
                    const dx = (e.clientX - cx) * 0.35;
                    const dy = (e.clientY - cy) * 0.35;
                    el.style.transform = `translate(${dx}px, ${dy}px)`;
                });

                el.addEventListener('mouseleave', () => {
                    el.style.transform = '';
                });

                el.addEventListener('mouseenter', () => {
                    SoundEngine.playTick();
                });
            });
        }
    };

    // ----------------------------------------
    // 6. Dynamic Stats Counter Acceleration
    // ----------------------------------------
    const StatsCounterEngine = {
        animated: new Set(),

        init() {
            const statElements = document.querySelectorAll('.stat-number, .about-stat h3, .project-detail-stats .stat-number');

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.animated.has(entry.target)) {
                        this.animate(entry.target);
                    }
                });
            }, { threshold: 0.2 });

            statElements.forEach(el => observer.observe(el));
        },

        animate(el) {
            this.animated.add(el);
            const originalText = el.textContent.trim();
            // Parse numerical part and suffix
            const match = originalText.match(/^([\d.]+)(.*)$/);
            if (!match) return;

            const targetVal = parseFloat(match[1]);
            const suffix = match[2];
            const isFloat = match[1].includes('.');
            const startTime = performance.now();
            const duration = 1600;

            const step = (now) => {
                const progress = Math.min((now - startTime) / duration, 1);
                // easeOutExpo
                const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
                const currentVal = ease * targetVal;

                el.textContent = (isFloat ? currentVal.toFixed(1) : Math.floor(currentVal)) + suffix;

                if (progress < 1) {
                    requestAnimationFrame(step);
                } else {
                    el.textContent = originalText;
                    SoundEngine.playChime(3);
                }
            };

            requestAnimationFrame(step);
        }
    };

    // ----------------------------------------
    // 7. Zero-Gravity Physics Mode
    // ----------------------------------------
    const ZeroGravityEngine = {
        active: false,
        items: [],
        animFrame: null,
        banner: null,

        toggle() {
            if (this.active) {
                this.stop();
            } else {
                this.start();
            }
            return this.active;
        },

        start() {
            if (this.active) return;
            this.active = true;
            SoundEngine.playZeroG(true);

            // Banner
            this.banner = document.createElement('div');
            this.banner.className = 'zero-g-banner';
            this.banner.innerHTML = `
                <span>🚀 ZERO-GRAVITY MODE ACTIVE — Grab & toss any card!</span>
                <button class="zero-g-restore-btn">🧲 Restore Gravity</button>
            `;
            document.body.appendChild(this.banner);
            this.banner.querySelector('.zero-g-restore-btn').addEventListener('click', () => this.stop());

            const targets = document.querySelectorAll(
                '.feature-card, .project-card, .tech-item, .stat-item, .profile-wrapper, .skill-category, .about-stat'
            );

            this.items = [];
            targets.forEach(el => {
                const rect = el.getBoundingClientRect();
                const origStyle = {
                    position: el.style.position,
                    top: el.style.top,
                    left: el.style.left,
                    width: el.style.width,
                    height: el.style.height,
                    transform: el.style.transform,
                    transition: el.style.transition
                };

                const item = {
                    el,
                    origStyle,
                    rect,
                    x: rect.left,
                    y: rect.top,
                    w: rect.width,
                    h: rect.height,
                    vx: (Math.random() - 0.5) * 2.5,
                    vy: (Math.random() - 0.5) * 2.5,
                    rot: 0,
                    vrot: (Math.random() - 0.5) * 1.2,
                    isDragging: false,
                    dragOffsetX: 0,
                    dragOffsetY: 0,
                    lastMouseX: 0,
                    lastMouseY: 0
                };

                el.style.width = `${rect.width}px`;
                el.style.height = `${rect.height}px`;
                el.style.left = `${rect.left}px`;
                el.style.top = `${rect.top}px`;
                el.style.transition = 'none';
                el.classList.add('zero-g-floating');

                this.bindDrag(item);
                this.items.push(item);
            });

            this.loop();
        },

        bindDrag(item) {
            const onDown = (clientX, clientY) => {
                item.isDragging = true;
                item.dragOffsetX = clientX - item.x;
                item.dragOffsetY = clientY - item.y;
                item.lastMouseX = clientX;
                item.lastMouseY = clientY;
                item.vx = 0;
                item.vy = 0;
                SoundEngine.playTick();
            };

            const onMove = (clientX, clientY) => {
                if (!item.isDragging) return;
                item.vx = (clientX - item.lastMouseX) * 0.7;
                item.vy = (clientY - item.lastMouseY) * 0.7;
                item.lastMouseX = clientX;
                item.lastMouseY = clientY;
                item.x = clientX - item.dragOffsetX;
                item.y = clientY - item.dragOffsetY;
            };

            const onUp = () => {
                if (item.isDragging) {
                    item.isDragging = false;
                    SoundEngine.playClick();
                }
            };

            item.el.addEventListener('mousedown', (e) => {
                if (e.button === 0) onDown(e.clientX, e.clientY);
            });
            window.addEventListener('mousemove', (e) => onMove(e.clientX, e.clientY));
            window.addEventListener('mouseup', onUp);

            item.el.addEventListener('touchstart', (e) => {
                const t = e.touches[0];
                onDown(t.clientX, t.clientY);
            }, { passive: true });
            window.addEventListener('touchmove', (e) => {
                if (item.isDragging) {
                    const t = e.touches[0];
                    onMove(t.clientX, t.clientY);
                }
            }, { passive: true });
            window.addEventListener('touchend', onUp);
        },

        loop() {
            if (!this.active) return;
            const w = window.innerWidth;
            const h = window.innerHeight;

            this.items.forEach(item => {
                if (!item.isDragging) {
                    item.x += item.vx;
                    item.y += item.vy;
                    item.rot += item.vrot;

                    // Bounce off viewport boundaries
                    if (item.x < 0) {
                        item.x = 0;
                        item.vx *= -0.85;
                    } else if (item.x + item.w > w) {
                        item.x = w - item.w;
                        item.vx *= -0.85;
                    }

                    if (item.y < 0) {
                        item.y = 0;
                        item.vy *= -0.85;
                    } else if (item.y + item.h > h) {
                        item.y = h - item.h;
                        item.vy *= -0.85;
                    }

                    // Low air resistance
                    item.vx *= 0.995;
                    item.vy *= 0.995;
                }

                item.el.style.left = `${item.x}px`;
                item.el.style.top = `${item.y}px`;
                item.el.style.transform = `rotate(${item.rot}deg)`;
            });

            this.animFrame = requestAnimationFrame(() => this.loop());
        },

        stop() {
            if (!this.active) return;
            this.active = false;
            cancelAnimationFrame(this.animFrame);
            SoundEngine.playZeroG(false);

            if (this.banner) {
                this.banner.remove();
                this.banner = null;
            }

            // Restore all items smoothly
            this.items.forEach(item => {
                item.el.style.transition = 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
                item.el.style.left = `${item.rect.left}px`;
                item.el.style.top = `${item.rect.top}px`;
                item.el.style.transform = 'rotate(0deg)';

                setTimeout(() => {
                    item.el.classList.remove('zero-g-floating');
                    item.el.style.position = item.origStyle.position;
                    item.el.style.top = item.origStyle.top;
                    item.el.style.left = item.origStyle.left;
                    item.el.style.width = item.origStyle.width;
                    item.el.style.height = item.origStyle.height;
                    item.el.style.transform = item.origStyle.transform;
                    item.el.style.transition = item.origStyle.transition;
                }, 600);
            });

            this.items = [];
        }
    };

    // ----------------------------------------
    // 8. Autonomous Showcase Engine ("Living Website")
    // ----------------------------------------
    const AutopilotEngine = {
        pointer: null,
        hud: null,
        hudText: null,
        hudPlayBtn: null,
        active: false,
        paused: false,
        stepIndex: 0,
        timer: null,
        userInteracted: false,
        userMoveThreshold: 0,

        init() {
            // Virtual Cyber Pointer
            this.pointer = document.createElement('div');
            this.pointer.className = 'virtual-pointer';
            this.pointer.innerHTML = `
                <div class="virtual-pointer-core"></div>
                <div class="virtual-pointer-ring"></div>
            `;
            document.body.appendChild(this.pointer);

            // Floating Autopilot HUD
            this.hud = document.createElement('div');
            this.hud.className = 'autopilot-hud';
            this.hud.innerHTML = `
                <div class="autopilot-status-pill">
                    <span class="autopilot-live-dot"></span>
                    <span>Autopilot</span>
                </div>
                <span class="autopilot-text">Welcome! Initializing Autonomous Showcase...</span>
                <button class="autopilot-btn autopilot-play-pause">❚❚ Pause</button>
                <button class="autopilot-btn autopilot-lab-open">🧪 Lab</button>
                <button class="autopilot-close-btn" title="Dismiss">✕</button>
            `;
            document.body.appendChild(this.hud);

            this.hudText = this.hud.querySelector('.autopilot-text');
            this.hudPlayBtn = this.hud.querySelector('.autopilot-play-pause');

            this.hudPlayBtn.addEventListener('click', () => {
                if (this.paused) {
                    this.resume();
                } else {
                    this.pause();
                }
            });

            this.hud.querySelector('.autopilot-lab-open').addEventListener('click', () => {
                ExperimentLabUI.open();
            });

            this.hud.querySelector('.autopilot-close-btn').addEventListener('click', () => {
                this.dismiss();
            });

            // Detect user interaction to yield control seamlessly
            const onUserMove = (e) => {
                if (!this.active || this.paused) return;
                this.userMoveThreshold++;
                if (this.userMoveThreshold > 4) {
                    this.pause(true); // User took control
                }
            };

            window.addEventListener('mousemove', onUserMove, { passive: true });
            window.addEventListener('touchstart', () => {
                if (this.active && !this.paused) this.pause(true);
            }, { passive: true });

            // Autonomous startup after 1.2s delay
            setTimeout(() => {
                if (!this.userInteracted) {
                    this.start();
                }
            }, 1200);
        },

        getTourStops() {
            const stops = [];

            // 1. Hero Badge
            const badge = document.querySelector('.hero-badge, .project-badge');
            if (badge) {
                stops.push({
                    el: badge,
                    text: '⚡ Available for Freelance & Innovative Projects',
                    action: () => {
                        badge.style.boxShadow = '0 0 25px var(--accent)';
                        setTimeout(() => badge.style.boxShadow = '', 1200);
                    }
                });
            }

            // 2. Name & Gradient Title
            const title = document.querySelector('.hero-content h1, .about-content h1, .projects-hero h1, .project-detail-hero h1');
            if (title) {
                stops.push({
                    el: title,
                    text: '👨‍💻 Prosun Mukherjee — Full-Stack Developer & Engineering Student',
                    action: () => {
                        title.style.transform = 'scale(1.02)';
                        title.style.transition = 'transform 0.4s ease';
                        setTimeout(() => title.style.transform = '', 1000);
                    }
                });
            }

            // 3. Stats
            const stats = document.querySelector('.hero-stats, .about-stats, .project-detail-stats');
            if (stats) {
                stops.push({
                    el: stats,
                    text: '📊 Live Impact: 55+ GitHub Repos & 120+ Active Users',
                    action: () => {
                        stats.querySelectorAll('.stat-number, h3').forEach(s => StatsCounterEngine.animate(s));
                    }
                });
            }

            // 4. Hero Buttons
            const heroBtns = document.querySelector('.hero-buttons');
            if (heroBtns) {
                stops.push({
                    el: heroBtns,
                    text: '🚀 Interactive Portals: Direct access to Projects & Contact',
                    action: () => {
                        const primary = heroBtns.querySelector('.btn-primary');
                        if (primary) {
                            primary.style.transform = 'translateY(-3px) scale(1.04)';
                            primary.style.boxShadow = '0 0 30px var(--accent-glow)';
                            setTimeout(() => {
                                primary.style.transform = '';
                                primary.style.boxShadow = '';
                            }, 1200);
                        }
                    }
                });
            }

            // 5. Features Section
            const features = document.querySelectorAll('.feature-card');
            if (features.length > 0) {
                stops.push({
                    el: features[0],
                    text: '🎨 Core Engineering Pillars: Frontend, Backend, AI & Satellite Tech',
                    action: () => {
                        features.forEach((fc, idx) => {
                            setTimeout(() => {
                                fc.style.borderColor = 'var(--accent)';
                                fc.style.boxShadow = '0 0 25px var(--accent-glow)';
                                fc.style.transform = 'translateY(-8px) scale(1.02)';
                                SoundEngine.playTick();
                                setTimeout(() => {
                                    fc.style.borderColor = '';
                                    fc.style.boxShadow = '';
                                    fc.style.transform = '';
                                }, 1200);
                            }, idx * 250);
                        });
                    }
                });
            }

            // 5b. Academic Research Spotlight
            const researchCard = document.querySelector('.research-card');
            if (researchCard) {
                stops.push({
                    el: researchCard,
                    text: '🛰️ Undergraduate Thesis: 1U CubeSat LEO Power Budget Analysis (Khulna Univ)',
                    action: () => {
                        researchCard.style.borderColor = '#38bdf8';
                        researchCard.style.boxShadow = '0 0 40px rgba(56, 189, 248, 0.4)';
                        setTimeout(() => {
                            researchCard.style.borderColor = '';
                            researchCard.style.boxShadow = '';
                        }, 1500);
                    }
                });
            }

            // 6. Tech Stack
            const techItems = document.querySelectorAll('.tech-item');
            if (techItems.length > 0) {
                stops.push({
                    el: techItems[0].parentElement || techItems[0],
                    text: '⚡ Modern Tech Stack: React, Next.js, Node.js, MongoDB',
                    action: () => {
                        techItems.forEach((ti, idx) => {
                            setTimeout(() => {
                                ti.style.borderColor = 'var(--accent-light)';
                                ti.style.transform = 'translateY(-4px) scale(1.08)';
                                ti.style.boxShadow = '0 0 15px var(--accent-glow)';
                                setTimeout(() => {
                                    ti.style.borderColor = '';
                                    ti.style.transform = '';
                                    ti.style.boxShadow = '';
                                }, 800);
                            }, idx * 80);
                        });
                    }
                });
            }

            // 7. Project Filters (if on projects.html or filter buttons exist)
            const filterBtns = document.querySelectorAll('.filter-btn');
            if (filterBtns.length > 1) {
                stops.push({
                    el: filterBtns[0].parentElement,
                    text: '🧪 Demonstrating Instant Dynamic Project Filtering...',
                    action: () => {
                        // Demo clicking web, then ai, then all
                        const webBtn = document.querySelector('.filter-btn[data-filter="web"]');
                        const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
                        if (webBtn) {
                            setTimeout(() => webBtn.click(), 400);
                            setTimeout(() => { if (allBtn) allBtn.click(); }, 1400);
                        }
                    }
                });
            }

            // 8. Featured Projects
            const projectCards = document.querySelectorAll('.project-card');
            if (projectCards.length > 0) {
                stops.push({
                    el: projectCards[0],
                    text: '🌟 Featured Systems: FitFat, StudentOS & SkillMatchAI',
                    action: () => {
                        projectCards[0].style.borderColor = 'var(--accent)';
                        projectCards[0].style.boxShadow = '0 12px 35px var(--accent-glow)';
                        setTimeout(() => {
                            projectCards[0].style.borderColor = '';
                            projectCards[0].style.boxShadow = '';
                        }, 1400);
                    }
                });
            }

            // 8b. Endorsement Section
            const endorsement = document.querySelector('.endorsement-card');
            if (endorsement) {
                stops.push({
                    el: endorsement,
                    text: '🎓 Faculty Endorsement by Prof. Sehrish Khan (Khulna University)',
                    action: () => {
                        endorsement.style.boxShadow = '0 0 35px var(--accent-glow)';
                        setTimeout(() => endorsement.style.boxShadow = '', 1400);
                    }
                });
            }

            // 9. CTA Section
            const ctaSection = document.querySelector('.cta, .contact-form-wrapper');
            if (ctaSection) {
                stops.push({
                    el: ctaSection,
                    text: '🤝 Ready to collaborate? Build something amazing together!',
                    action: () => {
                        ctaSection.style.boxShadow = '0 0 35px var(--accent-glow)';
                        setTimeout(() => ctaSection.style.boxShadow = '', 1400);
                    }
                });
            }

            return stops;
        },

        start() {
            this.active = true;
            this.paused = false;
            this.stepIndex = 0;
            this.userMoveThreshold = 0;
            this.pointer.classList.add('active');
            this.hudPlayBtn.textContent = '❚❚ Pause';
            SoundEngine.playChord();
            this.nextStep();
        },

        nextStep() {
            if (!this.active || this.paused) return;

            const stops = this.getTourStops();
            if (this.stepIndex >= stops.length) {
                // Completed
                this.hudText.textContent = '✨ Tour Complete! Website is fully experimentable in 🧪 Lab.';
                this.pointer.classList.remove('active');
                this.hudPlayBtn.textContent = '▶ Replay';
                this.paused = true;
                setTimeout(() => {
                    this.hud.classList.add('minimized');
                }, 4000);
                return;
            }

            const current = stops[this.stepIndex];
            this.hudText.textContent = current.text;

            // Scroll element smoothly into view if needed
            current.el.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Move virtual pointer to element center
            setTimeout(() => {
                if (!this.active || this.paused) return;
                const rect = current.el.getBoundingClientRect();
                const targetX = rect.left + rect.width / 2;
                const targetY = rect.top + rect.height / 2;

                this.pointer.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

                // Simulate interaction click
                setTimeout(() => {
                    if (!this.active || this.paused) return;
                    this.pointer.classList.add('clicking');
                    spawnSparks(targetX, targetY, 8);
                    SoundEngine.playTick();

                    if (current.action) current.action();

                    setTimeout(() => {
                        this.pointer.classList.remove('clicking');
                    }, 300);
                }, 600);
            }, 300);

            this.stepIndex++;
            this.timer = setTimeout(() => {
                this.nextStep();
            }, 3400);
        },

        pause(userOverride = false) {
            this.paused = true;
            clearTimeout(this.timer);
            this.pointer.classList.remove('active');
            this.hudPlayBtn.textContent = '▶ Resume';
            if (userOverride) {
                this.hudText.textContent = 'Autopilot Paused • You have control!';
                setTimeout(() => {
                    this.hud.classList.add('minimized');
                }, 2500);
            }
        },

        resume() {
            this.paused = false;
            this.hud.classList.remove('minimized');
            this.pointer.classList.add('active');
            this.hudPlayBtn.textContent = '❚❚ Pause';
            this.nextStep();
        },

        dismiss() {
            this.active = false;
            this.paused = true;
            clearTimeout(this.timer);
            this.pointer.classList.remove('active');
            this.hud.style.opacity = '0';
            this.hud.style.pointerEvents = 'none';
            setTimeout(() => this.hud.remove(), 400);
        }
    };

    // ----------------------------------------
    // 9. Design Studio — professional, accessible appearance controls
    // ----------------------------------------
    const studioStyles = (overrides) => Object.assign({
        font: 'handwritten',
        scale: 'large',
        align: 'left',
        width: 'normal',
        radius: 'sharp',
        layout: 'grid',
        heading: 'normal',
        card: 'default',
        button: 'default',
        nav: 'default',
        shadow: 'soft',
        border: 'subtle',
        hover: 'lift',
        speed: 'normal',
        cursor: 'default',
        linkstyle: 'underline'
    }, overrides || {});

    const ExperimentLabUI = {
        dock: null,
        panel: null,
        soundBtn: null,
        presets: [
            { id: 'default', name: 'Midnight', swatch: ['#7c3aed', '#ec4899', '#0b0b10'], flow: 'glide' },
            { id: 'graphite', name: 'Graphite', swatch: ['#64748b', '#94a3b8', '#0b0b0d'], flow: 'snappy' },
            { id: 'emerald', name: 'Emerald', swatch: ['#059669', '#34d399', '#06130d'], flow: 'smooth' },
            { id: 'ocean', name: 'Ocean', swatch: ['#0284c7', '#38bdf8', '#06131f'], flow: 'glide' },
            { id: 'ember', name: 'Ember', swatch: ['#ea580c', '#fb7185', '#150a06'], flow: 'bounce' },
            { id: 'sapphire', name: 'Sapphire', swatch: ['#0ea5e9', '#7dd3fc', '#051420'], flow: 'cinematic' },
            { id: 'crimson', name: 'Crimson', swatch: ['#dc2626', '#f87171', '#160608'], flow: 'snappy' },
            { id: 'amber', name: 'Amber', swatch: ['#d97706', '#fcd34d', '#160e04'], flow: 'cinematic' },
            { id: 'porcelain', name: 'Porcelain', swatch: ['#7c3aed', '#ec4899', '#faf8f5'], flow: 'glide' },
            { id: 'sky', name: 'Sky', swatch: ['#0284c7', '#22d3ee', '#f4f9fd'], flow: 'smooth' },
            { id: 'blossom', name: 'Blossom', swatch: ['#db2777', '#fb923c', '#fdf6f4'], flow: 'bounce' }
        ],

        sfx: true,
        ambience: false,
        ambienceNodes: null,
        entrance: true,
        entranceStyle: 'rise',
        glow: 100,
        customHex: '7c3aed',
        customAccent: null,
        theme: 'crimson',
        density: 'comfortable',
        motion: 'full',
        bg: 'particles',
        interaction: 'classic',
        flow: 'snappy',
        parallax: false,
        tilt: false,
        mode: 'original',
        peekState: null,
        reactivity: 'full',
        perf: 'full',
        a11y: 'default',
        autoTheme: false,
        bgIntensity: 70,
        cursor: 'default',
        history: [],
        historyIndex: -1,
        styles: studioStyles(),
        modeMeta: {
            original: { label: 'Original', icon: '✨' },
            editorial: { label: 'Editorial', icon: '📖' },
            brutalist: { label: 'Brutalist', icon: '🧱' },
            minimal: { label: 'Minimal', icon: '◯' },
            playful: { label: 'Playful', icon: '🎉' },
            glass: { label: 'Glass', icon: '🫧' },
            terminal: { label: 'Terminal', icon: '⌨️' },
            aurora: { label: 'Aurora', icon: '🌌' },
            highcontrast: { label: 'Contrast', icon: '◐' },
            neon: { label: 'Neon', icon: '⚡' },
            paper: { label: 'Paper', icon: '📄' },
            luxury: { label: 'Luxury', icon: '💎' },
            retro: { label: 'Retro', icon: '📼' },
            monochrome: { label: 'Mono', icon: '⬛' },
            cyberpunk: { label: 'Cyberpunk', icon: '🌆' },
            swiss: { label: 'Swiss', icon: '🇨🇭' },
            nature: { label: 'Nature', icon: '🌿' },
            cosmic: { label: 'Cosmic', icon: '🪐' }
        },
        modeConfig: {
            original: { theme: 'crimson', bg: 'particles', flow: 'snappy', interaction: 'classic', glow: 100, tilt: false, styles: studioStyles() },
            editorial: { theme: 'graphite', bg: 'none', flow: 'smooth', interaction: 'classic', glow: 20, tilt: false, styles: studioStyles({ font: 'serif', scale: 'large', align: 'left', width: 'narrow', radius: 'sharp', heading: 'normal', card: 'outline', button: 'outline', nav: 'minimal' }) },
            brutalist: { theme: 'graphite', bg: 'grid', flow: 'snappy', interaction: 'magnetic', glow: 0, tilt: false, styles: studioStyles({ font: 'mono', align: 'left', width: 'wide', radius: 'sharp', heading: 'uppercase', card: 'outline', button: 'square', nav: 'solid' }) },
            minimal: { theme: 'graphite', bg: 'none', flow: 'smooth', interaction: 'classic', glow: 0, tilt: false, styles: studioStyles({ align: 'center', width: 'narrow', radius: 'sharp', card: 'default', button: 'outline', nav: 'minimal' }) },
            playful: { theme: 'ember', bg: 'stars', flow: 'cinematic', interaction: 'ripple', glow: 100, tilt: true, styles: studioStyles({ font: 'rounded', scale: 'large', align: 'center', radius: 'round', card: 'elevated', button: 'gradient', nav: 'floating' }) },
            glass: { theme: 'sapphire', bg: 'aurora', flow: 'glide', interaction: 'spotlight', glow: 75, tilt: false, styles: studioStyles({ font: 'rounded', align: 'center', radius: 'round', card: 'glass', button: 'outline', nav: 'floating' }) },
            terminal: { theme: 'emerald', bg: 'grid', flow: 'snappy', interaction: 'magnetic', glow: 0, tilt: false, styles: studioStyles({ font: 'mono', scale: 'small', width: 'narrow', radius: 'sharp', layout: 'list', heading: 'tight', card: 'outline', button: 'square', nav: 'minimal' }) },
            aurora: { theme: 'emerald', bg: 'aurora', flow: 'cinematic', interaction: 'spotlight', glow: 95, tilt: true, styles: studioStyles({ font: 'rounded', scale: 'large', align: 'center', width: 'wide', radius: 'round', card: 'elevated', button: 'gradient', nav: 'floating' }) },
            highcontrast: { theme: 'graphite', bg: 'none', flow: 'snappy', interaction: 'classic', glow: 0, tilt: false, styles: studioStyles({ scale: 'large', align: 'left', radius: 'sharp', heading: 'uppercase', card: 'outline', button: 'square', nav: 'solid', shadow: 'none', border: 'strong', hover: 'none', speed: 'fast', cursor: 'default' }) },
            neon: { theme: 'sapphire', bg: 'aurora', flow: 'cinematic', interaction: 'spotlight', glow: 100, tilt: true, styles: studioStyles({ font: 'rounded', scale: 'large', align: 'center', width: 'wide', radius: 'round', heading: 'tight', card: 'glass', button: 'gradient', nav: 'floating', shadow: 'deep', border: 'subtle', hover: 'glow', speed: 'fast', cursor: 'glow' }) },
            paper: { theme: 'amber', bg: 'none', flow: 'smooth', interaction: 'classic', glow: 0, tilt: false, styles: studioStyles({ font: 'serif', scale: 'normal', align: 'left', width: 'narrow', radius: 'sharp', heading: 'normal', card: 'outline', button: 'outline', nav: 'minimal', shadow: 'none', border: 'strong', hover: 'lift', speed: 'slow', cursor: 'default' }) },
            luxury: { theme: 'amber', bg: 'orbs', flow: 'glide', interaction: 'magnetic', glow: 60, tilt: false, styles: studioStyles({ font: 'serif', scale: 'large', align: 'center', width: 'narrow', radius: 'round', heading: 'normal', card: 'elevated', button: 'gradient', nav: 'floating', shadow: 'deep', border: 'subtle', hover: 'lift', speed: 'slow', cursor: 'glow' }) },
            retro: { theme: 'ember', bg: 'grid', flow: 'snappy', interaction: 'ripple', glow: 40, tilt: true, styles: studioStyles({ font: 'mono', scale: 'normal', align: 'center', width: 'wide', radius: 'sharp', heading: 'uppercase', card: 'outline', button: 'square', nav: 'solid', shadow: 'soft', border: 'strong', hover: 'tilt', speed: 'fast', cursor: 'default' }) },
            monochrome: { theme: 'graphite', bg: 'dots', flow: 'smooth', interaction: 'classic', glow: 0, tilt: false, styles: studioStyles({ font: 'sans', scale: 'normal', align: 'left', width: 'normal', radius: 'sharp', heading: 'tight', card: 'outline', button: 'outline', nav: 'solid', shadow: 'none', border: 'subtle', hover: 'none', speed: 'normal', cursor: 'default' }) },
            cyberpunk: { theme: 'sapphire', bg: 'tunnel', flow: 'snappy', interaction: 'spotlight', glow: 100, tilt: true, styles: studioStyles({ font: 'display', scale: 'large', align: 'left', width: 'wide', radius: 'sharp', heading: 'uppercase', card: 'glass', button: 'gradient', nav: 'floating', shadow: 'glow', border: 'strong', hover: 'glow', speed: 'fast', cursor: 'glow' }) },
            swiss: { theme: 'graphite', bg: 'none', flow: 'smooth', interaction: 'classic', glow: 0, tilt: false, styles: studioStyles({ font: 'sans', scale: 'normal', align: 'left', width: 'narrow', radius: 'sharp', heading: 'tight', card: 'default', button: 'square', nav: 'minimal', shadow: 'none', border: 'subtle', hover: 'lift', speed: 'slow', cursor: 'default' }) },
            nature: { theme: 'emerald', bg: 'waves', flow: 'glide', interaction: 'magnetic', glow: 40, tilt: false, styles: studioStyles({ font: 'serif', scale: 'normal', align: 'left', width: 'normal', radius: 'round', heading: 'normal', card: 'elevated', button: 'outline', nav: 'floating', shadow: 'soft', border: 'subtle', hover: 'lift', speed: 'normal', cursor: 'default' }) },
            cosmic: { theme: 'default', bg: 'galaxy', flow: 'cinematic', interaction: 'spotlight', glow: 85, tilt: true, styles: studioStyles({ font: 'rounded', scale: 'large', align: 'center', width: 'wide', radius: 'round', heading: 'uppercase', card: 'glass', button: 'gradient', nav: 'floating', shadow: 'deep', border: 'none', hover: 'glow', speed: 'slow', cursor: 'glow' }) }
        },

        init() {
            this.loadStudioFonts();
            this.buildDock();
            this.buildEffects();
            this.buildPanel();
            this.restore();
            this.updateLookSlots();
            this.bindGlobal();
            this.bindInteractions();
            this.bindReactivity();
            this.initReveal();
            this.initA11y();
            this.bindKonami();
            if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                    const swScript = document.querySelector('script[src*="script.min.js"]');
                    const swUrl = swScript ? new URL('sw.js', swScript.src).href : 'sw.js';
                    navigator.serviceWorker.register(swUrl).then((reg) => {
                        reg.addEventListener('updatefound', () => {
                            const next = reg.installing;
                            if (!next) return;
                            next.addEventListener('statechange', () => {
                                if (next.state === 'installed' && navigator.serviceWorker.controller) {
                                    this.toast('New version available — refresh to update');
                                }
                            });
                        });
                    }).catch(() => {});
                });
            }
        },

        loadStudioFonts() {
            if (document.getElementById('dx-fonts')) return;
            const link = document.createElement('link');
            link.id = 'dx-fonts';
            link.rel = 'stylesheet';
            link.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=JetBrains+Mono:wght@400;700&family=Playfair+Display:ital,wght@0,600;0,800;1,600&family=Quicksand:wght@500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap';
            document.head.appendChild(link);
        },

        initA11y() {
            if (document.querySelector('.dx-skip-link')) return;
            const target = document.querySelector('main') || document.querySelector('#main-content') || document.querySelector('section');
            if (!target) return;
            if (!target.id) target.id = 'main-content';
            const link = document.createElement('a');
            link.className = 'dx-skip-link';
            link.href = '#' + target.id;
            link.textContent = 'Skip to content';
            link.addEventListener('click', (e) => {
                e.preventDefault();
                if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
                target.focus();
                target.scrollIntoView();
            });
            document.body.insertBefore(link, document.body.firstElementChild);
        },

        bindKonami() {
            const seq = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
            let idx = 0;
            window.addEventListener('keydown', (e) => {
                const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
                if (key === seq[idx]) {
                    idx += 1;
                    if (idx === seq.length) {
                        idx = 0;
                        this.shuffle();
                        this.toast('🎮 Konami unlocked — chaos mode!');
                    }
                } else {
                    idx = key === seq[0] ? 1 : 0;
                }
            });
        },

        initReveal() {
            if (!('IntersectionObserver' in window)) return;
            const targets = document.querySelectorAll('section > .container > *, .feature-card, .project-card, .bento-card, .philo-card');
            targets.forEach(el => el.classList.add('dx-reveal'));
            const io = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('dx-visible');
                        io.unobserve(entry.target);
                    }
                });
            }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
            targets.forEach(el => io.observe(el));
        },

        buildEffects() {
            this.bgFx = document.createElement('div');
            this.bgFx.className = 'dx-bg-fx';
            this.bgFx.setAttribute('aria-hidden', 'true');
            document.body.appendChild(this.bgFx);

            this.cursor = document.createElement('div');
            this.cursor.className = 'dx-cursor';
            this.cursor.setAttribute('aria-hidden', 'true');
            document.body.appendChild(this.cursor);

            this.shuffleOverlay = document.createElement('div');
            this.shuffleOverlay.className = 'dx-shuffle-overlay';
            this.shuffleOverlay.setAttribute('aria-hidden', 'true');
            document.body.appendChild(this.shuffleOverlay);
        },

        buildDock() {
            this.dock = document.createElement('div');
            this.dock.className = 'dx-dock';
            this.dock.innerHTML = `
                <button class="dx-launcher" type="button" aria-haspopup="dialog" aria-controls="dx-studio" aria-expanded="false">
                    <span class="dx-launcher-dot" aria-hidden="true"></span>
                    <span class="dx-launcher-label">Design</span>
                </button>
                <button class="dx-shuffle-btn" type="button" aria-label="Shuffle the whole site design">
                    <span aria-hidden="true">🎲</span>
                    <span>Shuffle</span>
                </button>
                <button class="dx-terminal-btn" type="button" aria-label="Open control terminal">
                    <span aria-hidden="true">⌨️</span>
                    <span>Terminal</span>
                </button>
            `;
            document.body.appendChild(this.dock);
            this.launcher = this.dock.querySelector('.dx-launcher');
            this.launcher.addEventListener('click', () => this.toggle());
            const shuffleBtn = this.dock.querySelector('.dx-shuffle-btn');
            if (shuffleBtn) shuffleBtn.addEventListener('click', () => this.shuffle());

            const terminalBtn = this.dock.querySelector('.dx-terminal-btn');
            if (terminalBtn) terminalBtn.addEventListener('click', () => {
                const term = document.getElementById('cyber-terminal');
                if (term) term.classList.toggle('open');
            });
        },

        buildPanel() {
            const palette = this.presets.map(p => `
                <button class="dx-preset" type="button" data-theme="${p.id}" aria-pressed="false">
                    <span class="dx-preset-swatch" aria-hidden="true">
                        ${p.swatch.map(c => `<i style="background:${c}"></i>`).join('')}
                    </span>
                    <span class="dx-preset-name">${p.name}</span>
                </button>
            `).join('');

            const modeChips = Object.keys(this.modeMeta).map(key => {
                const meta = this.modeMeta[key];
                const active = key === 'original' ? ' active' : '';
                const pressed = key === 'original' ? 'true' : 'false';
                return `<button class="dx-mode-chip${active}" type="button" data-mode="${key}" aria-pressed="${pressed}">${meta.icon} ${meta.label}</button>`;
            }).join('');

            const customHex = (this.customHex || '7c3aed').toLowerCase();
            const customAccentRow = `
                <div class="dx-custom-row">
                    <span class="dx-group-label" style="margin-bottom:0">Custom accent</span>
                    <div class="dx-custom-controls">
                        <input type="color" id="dx-color-input" class="dx-color-input" value="#${customHex}" aria-label="Custom accent color">
                        <code class="dx-hex">#${customHex}</code>
                    </div>
                </div>
            `;

            this.panel = document.createElement('div');
            this.panel.id = 'dx-studio';
            this.panel.className = 'dx-studio';
            this.panel.setAttribute('role', 'dialog');
            this.panel.setAttribute('aria-modal', 'false');
            this.panel.setAttribute('aria-label', 'Design studio');
            this.panel.innerHTML = `
                <div class="dx-studio-head">
                    <div>
                        <div class="dx-studio-title">Design studio</div>
                        <div class="dx-studio-sub">18 styles · 20 groups · Ctrl/⌘+Shift+D &amp; M</div>
                    </div>
                    <button class="dx-studio-close" type="button" aria-label="Close design studio">&times;</button>
                </div>

                <div class="dx-studio-body">
                    <section class="dx-group">
                        <div class="dx-group-label">Experience mode</div>
                        <div class="dx-segmented" role="group" aria-label="Experience mode">
                            <button type="button" data-xmode="professional">Professional</button>
                            <button type="button" data-xmode="experimental">Experimental</button>
                            <button type="button" data-xmode="research">Research</button>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">One-click styles</div>
                        <div class="dx-mode-row">${modeChips}</div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Typography</div>
                        <div class="dx-segmented" role="group" aria-label="Font family">
                            <button type="button" data-font="sans">Sans</button>
                            <button type="button" data-font="serif">Serif</button>
                            <button type="button" data-font="mono">Mono</button>
                            <button type="button" data-font="rounded">Rounded</button>
                            <button type="button" data-font="display">Display</button>
                            <button type="button" data-font="handwritten">Script</button>
                        </div>
                        <div class="dx-segmented" style="margin-top:6px" role="group" aria-label="Text size">
                            <button type="button" data-scale="small">Small</button>
                            <button type="button" data-scale="normal">Normal</button>
                            <button type="button" data-scale="large">Large</button>
                            <button type="button" data-scale="xlarge">X-Large</button>
                        </div>
                        <div class="dx-segmented" style="margin-top:6px" role="group" aria-label="Heading style">
                            <button type="button" data-heading="normal">Headings</button>
                            <button type="button" data-heading="uppercase">Caps</button>
                            <button type="button" data-heading="tight">Tight</button>
                            <button type="button" data-heading="smallcaps">Small caps</button>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Alignment &amp; content</div>
                        <div class="dx-segmented" role="group" aria-label="Text alignment">
                            <button type="button" data-align="left">Left</button>
                            <button type="button" data-align="center">Center</button>
                            <button type="button" data-align="justify">Justify</button>
                            <button type="button" data-align="right">Right</button>
                        </div>
                        <div class="dx-segmented" style="margin-top:6px" role="group" aria-label="Content width">
                            <button type="button" data-width="narrow">Narrow</button>
                            <button type="button" data-width="normal">Normal</button>
                            <button type="button" data-width="wide">Wide</button>
                            <button type="button" data-width="full">Full</button>
                        </div>
                        <div class="dx-segmented" style="margin-top:6px" role="group" aria-label="Content layout">
                            <button type="button" data-layout="grid">Grid</button>
                            <button type="button" data-layout="list">List</button>
                        </div>
                        <div class="dx-segmented" style="margin-top:6px" role="group" aria-label="Corner style">
                            <button type="button" data-radius="sharp">Sharp</button>
                            <button type="button" data-radius="soft">Soft</button>
                            <button type="button" data-radius="round">Round</button>
                            <button type="button" data-radius="pill">Pill</button>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Components</div>
                        <div class="dx-segmented" role="group" aria-label="Card style">
                            <button type="button" data-card="default">Cards</button>
                            <button type="button" data-card="elevated">Elevated</button>
                            <button type="button" data-card="outline">Outline</button>
                            <button type="button" data-card="glass">Glass</button>
                            <button type="button" data-card="neumorphic">Neumorphic</button>
                        </div>
                        <div class="dx-segmented" style="margin-top:6px" role="group" aria-label="Button style">
                            <button type="button" data-button="default">Buttons</button>
                            <button type="button" data-button="square">Square</button>
                            <button type="button" data-button="outline">Outline</button>
                            <button type="button" data-button="gradient">Gradient</button>
                            <button type="button" data-button="pill">Pill</button>
                            <button type="button" data-button="ghost">Ghost</button>
                        </div>
                        <div class="dx-segmented" style="margin-top:6px" role="group" aria-label="Navigation style">
                            <button type="button" data-nav="default">Nav default</button>
                            <button type="button" data-nav="floating">Floating</button>
                            <button type="button" data-nav="solid">Solid</button>
                            <button type="button" data-nav="minimal">Minimal</button>
                            <button type="button" data-nav="hidden">Hidden</button>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Palette</div>
                        <div class="dx-preset-grid">${palette}${customAccentRow}</div>
                        <div class="exp-action-grid" style="margin-top:8px">
                            <button class="exp-action-btn dx-surprise-accent" type="button">🎨 Surprise accent</button>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Layout density</div>
                        <div class="dx-segmented" role="group" aria-label="Layout density">
                            <button type="button" data-density="compact">Compact</button>
                            <button type="button" data-density="comfortable" aria-pressed="true">Comfortable</button>
                            <button type="button" data-density="spacious">Spacious</button>
                            <button type="button" data-density="ultra">Ultra</button>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Motion</div>
                        <div class="dx-segmented" role="group" aria-label="Motion">
                            <button type="button" data-motion="full" aria-pressed="true">Full</button>
                            <button type="button" data-motion="reduced" aria-pressed="false">Reduced</button>
                            <button type="button" data-motion="off" aria-pressed="false">Off</button>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Links</div>
                        <div class="dx-segmented" role="group" aria-label="Link style">
                            <button type="button" data-linkstyle="underline">Underline</button>
                            <button type="button" data-linkstyle="fade">Fade</button>
                            <button type="button" data-linkstyle="box">Pill</button>
                            <button type="button" data-linkstyle="none">None</button>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Effects</div>
                        <div class="dx-toggle-row">
                            <div class="exp-toggle-info">
                                <h4>Sound effects</h4>
                                <p>UI feedback chimes &amp; audio cues</p>
                            </div>
                            <label class="exp-switch">
                                <input type="checkbox" class="dx-sfx-switch" ${this.sfx ? 'checked' : ''}>
                                <span class="exp-slider"></span>
                            </label>
                        </div>
                        <div class="dx-toggle-row">
                            <div class="exp-toggle-info">
                                <h4>Entrance animations</h4>
                                <p>How sections arrive on scroll</p>
                            </div>
                        </div>
                        <div class="dx-segmented" style="margin-top:6px" role="group" aria-label="Entrance animation style">
                            <button type="button" data-entrance-style="rise">Rise</button>
                            <button type="button" data-entrance-style="fade">Fade</button>
                            <button type="button" data-entrance-style="zoom">Zoom</button>
                            <button type="button" data-entrance-style="slide">Slide</button>
                            <button type="button" data-entrance-style="off">Off</button>
                        </div>
                        <div class="dx-toggle-row">
                            <div class="exp-toggle-info">
                                <h4>Ambient sound</h4>
                                <p>Quiet generative space pad (off by default)</p>
                            </div>
                            <label class="exp-switch">
                                <input type="checkbox" class="dx-ambience-switch" ${this.ambience ? 'checked' : ''}>
                                <span class="exp-slider"></span>
                            </label>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Background</div>
                        <div class="dx-segmented" role="group" aria-label="Background style">
                            <button type="button" data-bg="orbs">Orbs</button>
                            <button type="button" data-bg="grid">Grid</button>
                            <button type="button" data-bg="stars">Stars</button>
                            <button type="button" data-bg="aurora">Aurora</button>
                            <button type="button" data-bg="waves">Waves</button>
                            <button type="button" data-bg="dots">Dots</button>
                            <button type="button" data-bg="mesh">Mesh</button>
                            <button type="button" data-bg="particles">Particles</button>
                            <button type="button" data-bg="noise">Noise</button>
                            <button type="button" data-bg="matrix">Matrix</button>
                            <button type="button" data-bg="numbers">Numbers</button>
                            <button type="button" data-bg="glitter">Glitter</button>
                            <button type="button" data-bg="tunnel">Tunnel</button>
                            <button type="button" data-bg="galaxy">Galaxy</button>
                            <button type="button" data-bg="rain">Rain</button>
                            <button type="button" data-bg="snow">Snow</button>
                            <button type="button" data-bg="bokeh">Bokeh</button>
                            <button type="button" data-bg="fireworks">Fireworks</button>
                            <button type="button" data-bg="dna">DNA</button>
                            <button type="button" data-bg="hex">Hex</button>
                            <button type="button" data-bg="circuit">Circuit</button>
                            <button type="button" data-bg="ecosystem">🌿 Ecosystem</button>
                            <button type="button" data-bg="none">None</button>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Interaction</div>
                        <div class="dx-segmented" role="group" aria-label="Interaction style">
                            <button type="button" data-interaction="classic">Classic</button>
                            <button type="button" data-interaction="magnetic">Magnetic</button>
                            <button type="button" data-interaction="spotlight">Spotlight</button>
                            <button type="button" data-interaction="ripple">Ripple</button>
                            <button type="button" data-interaction="trail">Trail</button>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Motion flow</div>
                        <div class="dx-segmented" role="group" aria-label="Motion flow">
                            <button type="button" data-flow="cinematic">Cinematic</button>
                            <button type="button" data-flow="smooth">Smooth</button>
                            <button type="button" data-flow="snappy">Snappy</button>
                            <button type="button" data-flow="bounce">Bounce</button>
                            <button type="button" data-flow="glide">Glide</button>
                            <button type="button" data-flow="elastic">Elastic</button>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Playground</div>
                        <div class="dx-toggle-row">
                            <div class="exp-toggle-info">
                                <h4>Parallax depth</h4>
                                <p>Hero drifts with the cursor</p>
                            </div>
                            <label class="exp-switch">
                                <input type="checkbox" class="dx-parallax-switch" ${this.parallax ? 'checked' : ''}>
                                <span class="exp-slider"></span>
                            </label>
                        </div>
                        <div class="dx-toggle-row">
                            <div class="exp-toggle-info">
                                <h4>Card tilt</h4>
                                <p>Interactive 3D card response</p>
                            </div>
                            <label class="exp-switch">
                                <input type="checkbox" class="dx-tilt-switch" ${this.tilt ? 'checked' : ''}>
                                <span class="exp-slider"></span>
                            </label>
                        </div>
                        <div class="exp-action-grid" style="margin-top:8px">
                            <button class="exp-action-btn dx-shuffle" type="button">&#x1F3B2; Shuffle</button>
                            <button class="exp-action-btn dx-mode-roll" type="button">&#x1F3AF; Mode roulette</button>
                            <button class="exp-action-btn dx-pulse-btn" type="button">&#x2726; Pulse</button>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Pro customization</div>
                        <div class="dx-segmented" role="group" aria-label="Shadow depth">
                            <button type="button" data-shadow="none">Flat</button>
                            <button type="button" data-shadow="soft">Soft</button>
                            <button type="button" data-shadow="deep">Deep</button>
                            <button type="button" data-shadow="glow">Glow</button>
                        </div>
                        <div class="dx-segmented" style="margin-top:6px" role="group" aria-label="Border strength">
                            <button type="button" data-border="none">No border</button>
                            <button type="button" data-border="subtle">Subtle</button>
                            <button type="button" data-border="strong">Strong</button>
                            <button type="button" data-border="dashed">Dashed</button>
                        </div>
                        <div class="dx-segmented" style="margin-top:6px" role="group" aria-label="Hover effect">
                            <button type="button" data-hover="none">Still</button>
                            <button type="button" data-hover="lift">Lift</button>
                            <button type="button" data-hover="glow">Glow</button>
                            <button type="button" data-hover="tilt">Tilt</button>
                            <button type="button" data-hover="bounce">Bounce</button>
                            <button type="button" data-hover="shine">Shine</button>
                            <button type="button" data-hover="trace">Trace</button>
                            <button type="button" data-hover="zoom">Zoom</button>
                        </div>
                        <div class="dx-segmented" style="margin-top:6px" role="group" aria-label="Motion speed">
                            <button type="button" data-speed="slow">Slow</button>
                            <button type="button" data-speed="normal">Normal</button>
                            <button type="button" data-speed="fast">Fast</button>
                            <button type="button" data-speed="instant">Instant</button>
                        </div>
                        <div class="dx-segmented" style="margin-top:6px" role="group" aria-label="Cursor style">
                            <button type="button" data-cursor="default">Default</button>
                            <button type="button" data-cursor="glow">Glow</button>
                            <button type="button" data-cursor="trail">Trail</button>
                        </div>
                        <div class="dx-glow-row" style="margin-top:8px">
                            <span style="font-size:0.72rem;color:#a1a1aa;white-space:nowrap">Background intensity</span>
                            <input type="range" id="dx-bg-intensity" class="dx-glow" min="0" max="100" value="${this.bgIntensity}" aria-label="Background intensity">
                            <code class="dx-bg-intensity-value">${this.bgIntensity}</code>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Auto-react &amp; performance</div>
                        <div class="dx-segmented" role="group" aria-label="Reactivity">
                            <button type="button" data-reactivity="off">Off</button>
                            <button type="button" data-reactivity="subtle">Subtle</button>
                            <button type="button" data-reactivity="full">Full</button>
                        </div>
                        <div class="dx-segmented" style="margin-top:6px" role="group" aria-label="Performance mode">
                            <button type="button" data-perf="full">Full FX</button>
                            <button type="button" data-perf="lite">Lite</button>
                        </div>
                        <div class="dx-segmented" style="margin-top:6px" role="group" aria-label="Accessibility">
                            <button type="button" data-a11y="default">Default</button>
                            <button type="button" data-a11y="larger">Larger</button>
                            <button type="button" data-a11y="highcontrast">High contrast</button>
                        </div>
                        <div class="dx-toggle-row" style="margin-top:8px">
                            <div class="exp-toggle-info">
                                <h4>Auto theme (day / night)</h4>
                                <p>Switches theme with the time of day</p>
                            </div>
                            <label class="exp-switch">
                                <input type="checkbox" class="dx-autotheme-switch" ${this.autoTheme ? 'checked' : ''}>
                                <span class="exp-slider"></span>
                            </label>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Share &amp; export</div>
                        <div class="exp-action-grid" style="margin-top:8px">
                            <button class="exp-action-btn dx-share-link" type="button">🔗 Copy share link</button>
                            <button class="exp-action-btn dx-export-css" type="button">🧾 Export CSS</button>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Saved looks</div>
                        <div class="dx-look-list">
                            <div class="dx-look-slot" data-slot="1">
                                <span class="dx-look-label">Slot 1</span>
                                <div class="dx-look-actions">
                                    <button type="button" data-look-save="1">Save</button>
                                    <button type="button" data-look-apply="1" disabled>Apply</button>
                                    <button type="button" data-look-clear="1" aria-label="Clear slot 1" disabled>&times;</button>
                                </div>
                            </div>
                            <div class="dx-look-slot" data-slot="2">
                                <span class="dx-look-label">Slot 2</span>
                                <div class="dx-look-actions">
                                    <button type="button" data-look-save="2">Save</button>
                                    <button type="button" data-look-apply="2" disabled>Apply</button>
                                    <button type="button" data-look-clear="2" aria-label="Clear slot 2" disabled>&times;</button>
                                </div>
                            </div>
                            <div class="dx-look-slot" data-slot="3">
                                <span class="dx-look-label">Slot 3</span>
                                <div class="dx-look-actions">
                                    <button type="button" data-look-save="3">Save</button>
                                    <button type="button" data-look-apply="3" disabled>Apply</button>
                                    <button type="button" data-look-clear="3" aria-label="Clear slot 3" disabled>&times;</button>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Accent glow</div>
                        <div class="dx-glow-row">
                            <input type="range" id="dx-glow" class="dx-glow" min="0" max="100" value="${this.glow}" aria-label="Accent glow intensity">
                            <code class="dx-glow-value">${this.glow}</code>
                        </div>
                    </section>

                    <section class="dx-group">
                        <div class="dx-group-label">Live tokens</div>
                        <dl class="dx-tokens">
                            <div><dt>Accent</dt><dd><span class="dx-token-chip" data-token="accent"></span><code data-token-value="accent">--</code></dd></div>
                            <div><dt>Radius</dt><dd><code data-token-value="radius">--</code></dd></div>
                            <div><dt>Surface</dt><dd><code data-token-value="surface">--</code></dd></div>
                            <div><dt>Glow</dt><dd><code data-token-value="glow">--</code></dd></div>
                        </dl>
                    </section>
                </div>

                <div class="dx-studio-foot">
                    <div class="dx-foot-actions">
                        <button class="dx-reset" type="button">Reset</button>
                        <button class="dx-peek" type="button" aria-label="Hold to preview the original design">Peek original</button>
                        <button class="dx-copy-style" type="button">Copy style</button>
                        <button class="dx-export" type="button" aria-label="Export the current theme as a JSON file">Export</button>
                        <button class="dx-import" type="button" aria-label="Import a theme JSON file">Import</button>
                        <input class="dx-import-file" type="file" accept="application/json,.json" hidden>
                    </div>
                    <span class="dx-saved">Saved in this browser</span>
                </div>
            `;
            document.body.appendChild(this.panel);

            this.panel.querySelector('.dx-studio-close').addEventListener('click', () => this.close());

            this.panel.querySelectorAll('[data-mode]').forEach(btn => {
                btn.addEventListener('click', () => this.setMode(btn.dataset.mode));
            });

            ['font', 'scale', 'heading', 'align', 'width', 'layout', 'radius', 'card', 'button', 'nav', 'shadow', 'border', 'hover', 'linkstyle', 'speed', 'cursor'].forEach(key => {
                this.panel.querySelectorAll('[data-' + key + ']').forEach(btn => {
                    btn.addEventListener('click', () => this.setStyle(key, btn.dataset[key]));
                });
            });

            this.panel.querySelectorAll('.dx-preset').forEach(btn => {
                btn.addEventListener('click', () => this.setTheme(btn.dataset.theme));
            });

            this.panel.querySelectorAll('[data-density]').forEach(btn => {
                btn.addEventListener('click', () => this.setDensity(btn.dataset.density));
            });

            this.panel.querySelectorAll('[data-motion]').forEach(btn => {
                btn.addEventListener('click', () => this.setMotion(btn.dataset.motion));
            });

            this.panel.querySelector('.dx-reset').addEventListener('click', () => this.reset());

            const colorInput = this.panel.querySelector('#dx-color-input');
            const hexEl = this.panel.querySelector('.dx-hex');
            if (colorInput) {
                colorInput.addEventListener('input', () => {
                    const hex = colorInput.value.replace(/^#/, '');
                    this.customHex = hex;
                    if (hexEl) hexEl.textContent = '#' + hex;
                    this.applyCustomAccent(hex);
                });
            }

            const sfxSwitch = this.panel.querySelector('.dx-sfx-switch');
            if (sfxSwitch) sfxSwitch.addEventListener('change', () => this.setSfx(sfxSwitch.checked));

            const ambienceSwitch = this.panel.querySelector('.dx-ambience-switch');
            if (ambienceSwitch) ambienceSwitch.addEventListener('change', () => this.setAmbience(ambienceSwitch.checked));

            this.panel.querySelectorAll('[data-xmode]').forEach(btn => {
                btn.addEventListener('click', () => {
                    const mode = btn.dataset.xmode;
                    if (mode === 'professional') {
                        this.reset(true);
                        this.setMotion('full', true);
                        this.toast('Professional mode');
                    } else if (mode === 'research') {
                        this.setMode('editorial', true);
                        this.setBackground('grid', true);
                        this.toast('Research mode');
                    } else {
                        this.shuffle();
                    }
                });
            });

            const entranceSwitch = this.panel.querySelector('.dx-entrance-switch');
            if (entranceSwitch) entranceSwitch.addEventListener('change', () => this.setEntrance(entranceSwitch.checked));

            this.panel.querySelectorAll('[data-entrance-style]').forEach(btn => {
                btn.addEventListener('click', () => this.setEntranceStyle(btn.dataset.entranceStyle));
            });

            const glowInput = this.panel.querySelector('#dx-glow');
            const glowValEl = this.panel.querySelector('.dx-glow-value');
            if (glowInput) {
                glowInput.addEventListener('input', () => {
                    this.setGlow(glowInput.value);
                    if (glowValEl) glowValEl.textContent = glowInput.value;
                });
            }

            this.panel.querySelectorAll('[data-bg]').forEach(btn => {
                btn.addEventListener('click', () => this.setBackground(btn.dataset.bg));
            });

            this.panel.querySelectorAll('[data-interaction]').forEach(btn => {
                btn.addEventListener('click', () => this.setInteraction(btn.dataset.interaction));
            });

            this.panel.querySelectorAll('[data-flow]').forEach(btn => {
                btn.addEventListener('click', () => this.setFlow(btn.dataset.flow));
            });

            const parallaxSwitch = this.panel.querySelector('.dx-parallax-switch');
            if (parallaxSwitch) parallaxSwitch.addEventListener('change', () => this.setParallax(parallaxSwitch.checked));

            const tiltSwitch = this.panel.querySelector('.dx-tilt-switch');
            if (tiltSwitch) tiltSwitch.addEventListener('change', () => this.setTilt(tiltSwitch.checked));

            this.panel.querySelectorAll('[data-reactivity]').forEach(btn => {
                btn.addEventListener('click', () => this.setReactivity(btn.dataset.reactivity));
            });
            this.panel.querySelectorAll('[data-perf]').forEach(btn => {
                btn.addEventListener('click', () => this.setPerf(btn.dataset.perf));
            });
            this.panel.querySelectorAll('[data-a11y]').forEach(btn => {
                btn.addEventListener('click', () => this.setA11y(btn.dataset.a11y));
            });

            const autoThemeSwitch = this.panel.querySelector('.dx-autotheme-switch');
            if (autoThemeSwitch) autoThemeSwitch.addEventListener('change', () => this.setAutoTheme(autoThemeSwitch.checked));

            const bgIntensityInput = this.panel.querySelector('#dx-bg-intensity');
            const bgIntensityVal = this.panel.querySelector('.dx-bg-intensity-value');
            if (bgIntensityInput) {
                bgIntensityInput.addEventListener('input', () => {
                    this.setBgIntensity(bgIntensityInput.value);
                    if (bgIntensityVal) bgIntensityVal.textContent = bgIntensityInput.value;
                });
            }

            const shareBtn = this.panel.querySelector('.dx-share-link');
            if (shareBtn) shareBtn.addEventListener('click', () => this.shareLink());
            const exportBtn = this.panel.querySelector('.dx-export-css');
            if (exportBtn) exportBtn.addEventListener('click', () => this.exportCss());

            const shuffleBtn = this.panel.querySelector('.dx-shuffle');
            if (shuffleBtn) shuffleBtn.addEventListener('click', () => this.shuffle());

            const pulseBtn = this.panel.querySelector('.dx-pulse-btn');
            if (pulseBtn) pulseBtn.addEventListener('click', () => {
                this.pulse();
                try { if (this.sfx && typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playChord(); } catch (e) {}
            });

            const modeRollBtn = this.panel.querySelector('.dx-mode-roll');
            if (modeRollBtn) modeRollBtn.addEventListener('click', () => this.shuffleMode());

            const surpriseBtn = this.panel.querySelector('.dx-surprise-accent');
            if (surpriseBtn) surpriseBtn.addEventListener('click', () => this.surpriseAccent());

            this.panel.querySelectorAll('[data-look-save]').forEach(btn => {
                btn.addEventListener('click', () => this.saveLook(btn.dataset.lookSave));
            });
            this.panel.querySelectorAll('[data-look-apply]').forEach(btn => {
                btn.addEventListener('click', () => this.applyLook(btn.dataset.lookApply));
            });
            this.panel.querySelectorAll('[data-look-clear]').forEach(btn => {
                btn.addEventListener('click', () => this.clearLook(btn.dataset.lookClear));
            });

            const peekBtn = this.panel.querySelector('.dx-peek');
            if (peekBtn) {
                peekBtn.addEventListener('pointerdown', (e) => { e.preventDefault(); this.peekOriginal(); });
                ['pointerup', 'pointerleave', 'pointercancel'].forEach(type => peekBtn.addEventListener(type, () => this.endPeek()));
                peekBtn.addEventListener('keydown', (e) => {
                    if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); this.peekOriginal(); }
                });
                peekBtn.addEventListener('keyup', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.endPeek(); }
                });
                peekBtn.addEventListener('blur', () => this.endPeek());
            }

            const copyBtn = this.panel.querySelector('.dx-copy-style');
            if (copyBtn) copyBtn.addEventListener('click', () => this.copyStyle());

            const themeExportBtn = this.panel.querySelector('.dx-export');
            if (themeExportBtn) themeExportBtn.addEventListener('click', () => this.exportTheme());

            const themeImportBtn = this.panel.querySelector('.dx-import');
            const themeImportFile = this.panel.querySelector('.dx-import-file');
            if (themeImportBtn && themeImportFile) {
                themeImportBtn.addEventListener('click', () => themeImportFile.click());
                themeImportFile.addEventListener('change', () => {
                    const file = themeImportFile.files && themeImportFile.files[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                        try {
                            const state = JSON.parse(String(reader.result));
                            this.applyState(state);
                            this.toast('Theme imported');
                        } catch (e) {
                            this.toast('That file is not valid theme JSON');
                        }
                        themeImportFile.value = '';
                    };
                    reader.onerror = () => {
                        this.toast('Could not read that file');
                        themeImportFile.value = '';
                    };
                    reader.readAsText(file);
                });
            }
        },

        bindReactivity() {
            let raf = 0;
            const onMove = (e) => {
                if (this.reactivity === 'off' || this.perf === 'lite') return;
                if (raf) return;
                raf = requestAnimationFrame(() => {
                    raf = 0;
                    const x = (e.clientX / Math.max(1, window.innerWidth)) * 100;
                    const y = (e.clientY / Math.max(1, window.innerHeight)) * 100;
                    document.documentElement.style.setProperty('--mx', x.toFixed(2) + '%');
                    document.documentElement.style.setProperty('--my', y.toFixed(2) + '%');
                });
            };
            const onScroll = () => {
                if (this.reactivity === 'off' || this.perf === 'lite') return;
                const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
                const p = Math.min(1, Math.max(0, window.scrollY / max));
                document.documentElement.style.setProperty('--scroll', p.toFixed(4));
            };
            window.addEventListener('mousemove', onMove, { passive: true });
            window.addEventListener('scroll', onScroll, { passive: true });
            onScroll();
            this.applyReactivity();
            this.applyAutoTheme();
            if (this.autoTheme) setInterval(() => this.applyAutoTheme(), 60000);
        },

        bindGlobal() {
            window.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.panel.classList.contains('open')) this.close();
                const typing = e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.isContentEditable);
                if (typing) return;
                if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === 'd' || e.key === 'D')) {
                    e.preventDefault();
                    this.toggle();
                } else if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === 'm' || e.key === 'M')) {
                    e.preventDefault();
                    this.cycleMode();
                }
            });
            document.addEventListener('click', (e) => {
                if (!this.panel.classList.contains('open')) return;
                if (this.panel.contains(e.target) || this.dock.contains(e.target)) return;
                this.close();
            });
        },

        applyTheme(theme) {
            if (!theme || theme === 'default') {
                document.documentElement.removeAttribute('data-theme');
            } else {
                document.documentElement.setAttribute('data-theme', theme);
            }
        },

        updateThemeButtons(theme) {
            this.panel.querySelectorAll('.dx-preset').forEach(b => {
                const on = b.dataset.theme === theme;
                b.classList.toggle('active', on);
                b.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
        },

        updateTokens() {
            const cs = getComputedStyle(document.documentElement);
            const accent = cs.getPropertyValue('--accent').trim() || '--';
            const radius = cs.getPropertyValue('--radius').trim() || '--';
            const surface = cs.getPropertyValue('--bg-card').trim() || '--';
            const glow = cs.getPropertyValue('--accent-glow').trim() || '--';
            const chip = this.panel.querySelector('[data-token="accent"]');
            const vals = this.panel.querySelectorAll('[data-token-value]');
            if (chip) chip.style.background = accent;
            vals.forEach(v => {
                const k = v.dataset.tokenValue;
                v.textContent = k === 'accent' ? accent : (k === 'radius' ? radius : (k === 'surface' ? surface : glow));
            });
        },

        setTheme(theme, silent) {
            this.theme = theme || 'default';
            this.applyTheme(theme);
            if (!silent) {
                const preset = this.presets.find(p => p.id === this.theme);
                if (preset && preset.flow) this.setFlow(preset.flow, true);
            }
            if (!silent) this.markCustom();
            this.updateThemeButtons(theme);
            this.updateTokens();
            this.setGlow(this.glow, true);
            try { localStorage.setItem('pm_theme', theme); } catch (e) {}
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playChime(4); } catch (e) {} }
        },

        setDensity(mode, silent) {
            this.density = mode || 'comfortable';
            if (this.density !== 'comfortable') document.documentElement.setAttribute('data-density', this.density);
            else document.documentElement.removeAttribute('data-density');
            if (!silent) this.markCustom();
            this.panel.querySelectorAll('[data-density]').forEach(b => {
                const on = b.dataset.density === mode;
                b.classList.toggle('active', on);
                b.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
            try { localStorage.setItem('pm_density', mode); } catch (e) {}
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playTick(); } catch (e) {} }
        },

        setMotion(mode, silent) {
            this.motion = mode || 'full';
            if (this.motion === 'reduced' || this.motion === 'off') document.documentElement.setAttribute('data-motion', this.motion);
            else document.documentElement.removeAttribute('data-motion');
            this.panel.querySelectorAll('[data-motion]').forEach(b => {
                const on = b.dataset.motion === mode;
                b.classList.toggle('active', on);
                b.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
            try { localStorage.setItem('pm_motion', mode); } catch (e) {}
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playTick(); } catch (e) {} }
        },

        setSfx(on, silent) {
            this.sfx = !!on;
            try { localStorage.setItem('pm_sfx', on ? '1' : '0'); } catch (e) {}
            if (this.soundBtn) {
                const soundOn = (typeof SoundEngine !== 'undefined' && SoundEngine) ? SoundEngine.enabled : on;
                this.soundBtn.textContent = soundOn ? 'On' : 'Off';
            }
            const sw = this.panel ? this.panel.querySelector('.dx-sfx-switch') : null;
            if (sw) sw.checked = this.sfx;
            if (!silent) { try { if (this.sfx && typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playTick(); } catch (e) {} }
        },

        setAmbience(on, silent) {
            this.ambience = !!on;
            const sw = this.panel ? this.panel.querySelector('.dx-ambience-switch') : null;
            if (sw) sw.checked = this.ambience;
            if (this.ambience) this.startAmbience();
            else this.stopAmbience();
            if (!silent) this.toast(this.ambience ? 'Ambience on' : 'Ambience off');
        },

        startAmbience() {
            if (this.ambienceNodes) return;
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return;
            const actx = new AC();
            const master = actx.createGain();
            master.gain.value = 0;
            master.connect(actx.destination);
            master.gain.linearRampToValueAtTime(0.035, actx.currentTime + 2.5);

            const filter = actx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 520;
            filter.connect(master);

            const mk = (freq, type, gain) => {
                const osc = actx.createOscillator();
                osc.type = type;
                osc.frequency.value = freq;
                const node = actx.createGain();
                node.gain.value = gain;
                osc.connect(node);
                node.connect(filter);
                osc.start();
                return osc;
            };

            const oscs = [mk(110, 'sine', 0.5), mk(164.81, 'sine', 0.32), mk(220, 'triangle', 0.12)];

            const lfo = actx.createOscillator();
            lfo.frequency.value = 0.07;
            const lfoGain = actx.createGain();
            lfoGain.gain.value = 140;
            lfo.connect(lfoGain);
            lfoGain.connect(filter.frequency);
            lfo.start();

            this.ambienceNodes = { ctx: actx, master, oscs, lfo };
        },

        stopAmbience() {
            if (!this.ambienceNodes) return;
            const nodes = this.ambienceNodes;
            this.ambienceNodes = null;
            try {
                nodes.master.gain.linearRampToValueAtTime(0, nodes.ctx.currentTime + 0.8);
                window.setTimeout(() => {
                    nodes.oscs.forEach(osc => { try { osc.stop(); } catch (e) {} });
                    try { nodes.lfo.stop(); } catch (e) {}
                    nodes.ctx.close().catch(() => {});
                }, 900);
            } catch (e) {}
        },

        setEntranceStyle(style, silent) {
            const valid = ['rise', 'fade', 'zoom', 'slide', 'off'];
            this.entranceStyle = valid.includes(style) ? style : 'rise';
            this.entrance = this.entranceStyle !== 'off';
            document.documentElement.setAttribute('data-anim', this.entranceStyle);
            const sw = this.panel ? this.panel.querySelector('.dx-entrance-switch') : null;
            if (sw) sw.checked = this.entrance;
            this.updateSegmented('data-entrance-style', this.entranceStyle);
            try {
                localStorage.setItem('pm_entrance', this.entrance ? '1' : '0');
                localStorage.setItem('pm_entrance_style', this.entranceStyle);
            } catch (e) {}
            if (!silent) this.markCustom();
            if (!silent) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playTick(); } catch (e) {} }
        },

        setEntrance(on, silent) {
            // Back-compat wrapper: boolean toggle maps onto the style axis.
            this.setEntranceStyle(on ? (this.entranceStyle === 'off' ? 'rise' : this.entranceStyle) : 'off', silent);
        },

        setGlow(level, silent) {
            this.glow = Math.max(0, Math.min(100, Number(level) || 100));
            if (!silent) this.markCustom();
            const root = document.documentElement;
            const accentRaw = getComputedStyle(root).getPropertyValue('--accent').trim() || '#7c3aed';
            let r, g, b;
            const hexM = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(accentRaw);
            if (hexM) {
                r = parseInt(hexM[1], 16); g = parseInt(hexM[2], 16); b = parseInt(hexM[3], 16);
            } else {
                const rgbM = /rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i.exec(accentRaw);
                if (rgbM) { r = +rgbM[1]; g = +rgbM[2]; b = +rgbM[3]; }
            }
            if (r !== undefined) {
                const a = 0.35 * (this.glow / 100);
                root.style.setProperty('--accent-glow', `rgba(${r}, ${g}, ${b}, ${a})`);
                root.style.setProperty('--shadow-accent', `0 4px 30px rgba(${r}, ${g}, ${b}, ${a})`);
            }
            const input = this.panel ? this.panel.querySelector('#dx-glow') : null;
            const valueEl = this.panel ? this.panel.querySelector('.dx-glow-value') : null;
            if (input) input.value = this.glow;
            if (valueEl) valueEl.textContent = this.glow;
            try { localStorage.setItem('pm_glow', String(this.glow)); } catch (e) {}
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playTick(); } catch (e) {} }
        },

        applyCustomAccent(hex, silent) {
            const clean = (hex || '').trim().replace(/^#/, '');
            if (!/^([0-9a-f]{6})$/i.test(clean)) return false;
            if (!silent) this.markCustom();
            this.customHex = clean;
            this.customAccent = clean;
            const input = this.panel ? this.panel.querySelector('#dx-color-input') : null;
            const hexEl = this.panel ? this.panel.querySelector('.dx-hex') : null;
            if (input) input.value = '#' + clean;
            if (hexEl) hexEl.textContent = '#' + clean;
            const r = parseInt(clean.slice(0, 2), 16), g = parseInt(clean.slice(2, 4), 16), b = parseInt(clean.slice(4, 6), 16);
            const root = document.documentElement;
            const accentLight = `rgba(${r}, ${g}, ${b}, 0.78)`;
            root.style.setProperty('--accent', '#' + clean);
            root.style.setProperty('--accent-light', accentLight);
            const a = 0.35 * (this.glow / 100);
            root.style.setProperty('--accent-glow', `rgba(${r}, ${g}, ${b}, ${a})`);
            root.style.setProperty('--accent-bg', `rgba(${r}, ${g}, ${b}, 0.08)`);
            root.style.setProperty('--gradient-1', `linear-gradient(135deg, #${clean}, ${accentLight})`);
            root.style.setProperty('--gradient-2', `linear-gradient(135deg, ${accentLight}, #${clean})`);
            root.style.setProperty('--shadow-accent', `0 4px 30px rgba(${r}, ${g}, ${b}, ${a})`);
            if (this.panel) this.updateTokens();
            try { localStorage.setItem('pm_accent', clean); } catch (e) {}
            if (!silent) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playChime(4); } catch (e) {} }
            return true;
        },

        clearCustomAccent(silent) {
            const root = document.documentElement;
            ['--accent', '--accent-light', '--accent-glow', '--accent-bg', '--gradient-1', '--gradient-2', '--shadow-accent'].forEach(prop => root.style.removeProperty(prop));
            this.customHex = '7c3aed';
            this.customAccent = null;
            const input = this.panel ? this.panel.querySelector('#dx-color-input') : null;
            const hexEl = this.panel ? this.panel.querySelector('.dx-hex') : null;
            if (input) input.value = '#' + this.customHex;
            if (hexEl) hexEl.textContent = '#' + this.customHex;
            this.setGlow(this.glow, true);
            if (this.panel) this.updateTokens();
            try { localStorage.removeItem('pm_accent'); } catch (e) {}
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playTick(); } catch (e) {} }
        },

        updateSegmented(attr, value) {
            if (!this.panel) return;
            this.panel.querySelectorAll('[' + attr + ']').forEach(b => {
                const on = b.getAttribute(attr) === value;
                b.classList.toggle('active', on);
                b.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
        },

        setBackground(mode, silent) {
            this.bg = mode || 'orbs';
            document.documentElement.setAttribute('data-bg', this.bg);
            if (!silent) this.markCustom();
            this.updateSegmented('data-bg', this.bg);
            try { localStorage.setItem('pm_bg', this.bg); } catch (e) {}
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playChime(3); } catch (e) {} }
        },

        setInteraction(mode, silent) {
            this.interaction = mode || 'classic';
            document.documentElement.setAttribute('data-interaction', this.interaction);
            if (this.interaction !== 'magnetic') {
                document.querySelectorAll('.btn, .nav-cta, .logo, .filter-btn, .exp-dock-btn').forEach(el => { el.style.transform = ''; });
            }
            if (!silent) this.markCustom();
            this.updateSegmented('data-interaction', this.interaction);
            try { localStorage.setItem('pm_interaction', this.interaction); } catch (e) {}
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playTick(); } catch (e) {} }
        },

        setFlow(mode, silent) {
            this.flow = mode || 'smooth';
            document.documentElement.setAttribute('data-flow', this.flow);
            if (!silent) this.markCustom();
            this.updateSegmented('data-flow', this.flow);
            try { localStorage.setItem('pm_flow', this.flow); } catch (e) {}
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playTick(); } catch (e) {} }
        },

        setParallax(on, silent) {
            this.parallax = !!on;
            document.documentElement.setAttribute('data-parallax', this.parallax ? 'on' : 'off');
            if (!silent) this.markCustom();
            const sw = this.panel ? this.panel.querySelector('.dx-parallax-switch') : null;
            if (sw) sw.checked = this.parallax;
            try { localStorage.setItem('pm_parallax', this.parallax ? '1' : '0'); } catch (e) {}
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playTick(); } catch (e) {} }
        },

        setTilt(on, silent) {
            this.tilt = !!on;
            document.documentElement.setAttribute('data-tilt', this.tilt ? 'on' : 'off');
            if (!silent) this.markCustom();
            const sw = this.panel ? this.panel.querySelector('.dx-tilt-switch') : null;
            if (sw) sw.checked = this.tilt;
            try { localStorage.setItem('pm_tilt', this.tilt ? '1' : '0'); } catch (e) {}
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playTick(); } catch (e) {} }
        },

        setReactivity(mode, silent) {
            this.reactivity = mode || 'full';
            document.documentElement.setAttribute('data-reactivity', this.reactivity);
            this.updateSegmented('data-reactivity', this.reactivity);
            if (!silent) this.markCustom();
            try { localStorage.setItem('pm_reactivity', this.reactivity); } catch (e) {}
            this.applyReactivity();
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playTick(); } catch (e) {} }
        },

        setPerf(mode, silent) {
            this.perf = mode || 'full';
            document.documentElement.setAttribute('data-perf', this.perf);
            this.updateSegmented('data-perf', this.perf);
            if (!silent) this.markCustom();
            try { localStorage.setItem('pm_perf', this.perf); } catch (e) {}
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playTick(); } catch (e) {} }
        },

        setA11y(mode, silent) {
            this.a11y = mode || 'default';
            document.documentElement.setAttribute('data-a11y', this.a11y);
            this.updateSegmented('data-a11y', this.a11y);
            if (this.a11y === 'highcontrast') this.setMode('highcontrast', true);
            if (!silent) this.markCustom();
            try { localStorage.setItem('pm_a11y', this.a11y); } catch (e) {}
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playTick(); } catch (e) {} }
        },

        setAutoTheme(on, silent) {
            this.autoTheme = !!on;
            document.documentElement.setAttribute('data-autotheme', this.autoTheme ? 'on' : 'off');
            if (!silent) this.markCustom();
            try { localStorage.setItem('pm_autotheme', this.autoTheme ? '1' : '0'); } catch (e) {}
            this.applyAutoTheme();
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playTick(); } catch (e) {} }
        },

        setBgIntensity(level, silent) {
            this.bgIntensity = Math.max(0, Math.min(100, parseInt(level, 10) || 0));
            document.documentElement.style.setProperty('--bg-intensity', (this.bgIntensity / 100).toFixed(2));
            if (!silent) this.markCustom();
            try { localStorage.setItem('pm_bg_intensity', String(this.bgIntensity)); } catch (e) {}
        },

        applyReactivity() {
            const root = document.documentElement;
            if (this.reactivity === 'off' || this.perf === 'lite') {
                root.classList.remove('dx-reactive');
                root.style.removeProperty('--mx');
                root.style.removeProperty('--my');
                root.style.removeProperty('--scroll');
            } else {
                root.classList.add('dx-reactive');
            }
        },

        applyAutoTheme() {
            if (!this.autoTheme) return;
            const hour = new Date().getHours();
            const theme = (hour >= 7 && hour < 19) ? 'default' : 'graphite';
            this.setTheme(theme, true);
        },

        shareLink() {
            try {
                const payload = btoa(unescape(encodeURIComponent(JSON.stringify(this.captureState()))));
                const url = location.origin + location.pathname + '#style=' + payload;
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(url).then(() => this.toast('Share link copied')).catch(() => this.toast('Share link ready in address bar'));
                } else {
                    this.toast('Share link ready in address bar');
                }
                history.replaceState(null, '', '#style=' + payload);
                this.toast('Share link ready');
            } catch (e) {
                this.toast('Could not create share link');
            }
        },

        exportCss() {
            const state = this.captureState();
            const lines = [
                ':root {',
                '  --pm-mode: ' + state.mode + ';',
                '  --pm-theme: ' + state.theme + ';',
                '  --pm-density: ' + state.density + ';',
                '  --pm-motion: ' + state.motion + ';',
                '  --pm-bg: ' + state.bg + ';',
                '  --pm-flow: ' + state.flow + ';',
                '}'
            ];
            const text = lines.join('\\n');
            this.toast('Style CSS ready');
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).catch(() => {});
        },

        bindInteractions() {
            const root = document.documentElement;
            window.addEventListener('pointermove', (e) => {
                root.style.setProperty('--mx', e.clientX + 'px');
                root.style.setProperty('--my', e.clientY + 'px');
                if (this.parallax) {
                    const hero = document.querySelector('.hero-image');
                    if (hero) {
                        const cx = e.clientX / window.innerWidth - 0.5;
                        const cy = e.clientY / window.innerHeight - 0.5;
                        hero.style.setProperty('--px', (cx * 18).toFixed(1) + 'px');
                        hero.style.setProperty('--py', (cy * 18).toFixed(1) + 'px');
                    }
                }
                if (this.tilt && e.target.closest) {
                    const card = e.target.closest('.project-card, .feature-card, .bento-card');
                    if (card) {
                        const r = card.getBoundingClientRect();
                        card.style.setProperty('--rx', (((e.clientY - r.top) / r.height - 0.5) * -8).toFixed(2) + 'deg');
                        card.style.setProperty('--ry', (((e.clientX - r.left) / r.width - 0.5) * 8).toFixed(2) + 'deg');
                    }
                }
            }, { passive: true });

            document.addEventListener('pointerout', (e) => {
                if (this.tilt && e.target.closest) {
                    const card = e.target.closest('.project-card, .feature-card, .bento-card');
                    if (card) { card.style.removeProperty('--rx'); card.style.removeProperty('--ry'); }
                }
            });

            document.addEventListener('click', (e) => {
                if (this.interaction !== 'ripple') return;
                if (e.target.closest && (e.target.closest('.dx-studio') || e.target.closest('.dx-dock'))) return;
                const rip = document.createElement('span');
                rip.className = 'dx-ripple';
                rip.style.left = e.clientX + 'px';
                rip.style.top = e.clientY + 'px';
                document.body.appendChild(rip);
                window.setTimeout(() => rip.remove(), 700);
            });
        },

        shuffleContent() {
            const variants = {
                heroTitle: [
                    'Full-Stack Engineer & ECE Researcher',
                    'MERN Stack Developer & Researcher',
                    'Web Architect & Satellite Researcher',
                    'Software Engineer & Problem Solver'
                ],
                heroSubtitle: [
                    'Full-stack engineer, AI builder, and ECE researcher focused on resilient architecture and polished UX.',
                    'I design systems that work — from CubeSat power models to production web platforms.',
                    'Final-year ECE student turning complex problems into clear, usable software.',
                    'Modern web architecture, practical AI, and aerospace simulation in one toolkit.'
                ],
                heroCta: ['View projects', 'Explore work', 'See what I build', 'Browse portfolio'],
                tagline: ['Build. Measure. Improve.', 'Code with purpose.', 'Systems that scale.', 'Engineering clarity.'],
                contactLead: ['Have a project or research idea? Let’s talk.', 'Open to collaborations and full-stack roles.', 'I reply within 24 hours — reach out.', 'Let’s build something reliable together.']
            };
            Object.keys(variants).forEach(key => {
                document.querySelectorAll('[data-copy="' + key + '"]').forEach(el => {
                    const arr = variants[key];
                    el.textContent = arr[Math.floor(Math.random() * arr.length)];
                });
            });
        },

        toggleFocus() {
            const on = document.body.classList.toggle('dx-focus-mode');
            this.toast(on ? 'Focus mode on' : 'Focus mode off');
        },

        shuffle() {
            const pick = arr => arr[Math.floor(Math.random() * arr.length)];
            const pickDiff = (arr, current) => {
                let value = pick(arr);
                let guard = 0;
                while (value === current && guard++ < 10) value = pick(arr);
                return value;
            };
            document.body.classList.add('dx-shuffling');
            this.clearCustomAccent(true);
            window.setTimeout(() => {
                document.body.classList.remove('dx-shuffling');
            }, 700);
            if (this.shuffleOverlay) {
                this.shuffleOverlay.style.transition = 'none';
                this.shuffleOverlay.style.opacity = '1';
                window.setTimeout(() => {
                    this.shuffleOverlay.style.transition = '';
                    this.shuffleOverlay.style.opacity = '';
                    this.shuffleOverlay.classList.remove('active');
                }, 420);
            }
            this.setTheme(pickDiff(this.presets.map(p => p.id), this.theme), true);
            this.setBackground(pickDiff(['orbs', 'grid', 'stars', 'aurora', 'waves', 'dots', 'mesh', 'particles', 'noise', 'matrix', 'numbers', 'glitter', 'tunnel', 'galaxy', 'rain', 'snow', 'bokeh', 'fireworks', 'dna', 'hex', 'circuit', 'ecosystem', 'none'], this.bg), true);
            this.setInteraction(pick(['classic', 'magnetic', 'spotlight', 'ripple']), true);
            this.setFlow(pick(['cinematic', 'smooth', 'snappy', 'bounce', 'glide', 'elastic']), true);
            this.setParallax(Math.random() > 0.5, true);
            this.setTilt(Math.random() > 0.5, true);
            this.setReactivity(pick(['off', 'subtle', 'full']), true);
            this.setPerf(Math.random() > 0.85 ? 'lite' : 'full', true);
            this.setMotion(pick(['full', 'reduced', 'off']), true);
            this.setDensity(pickDiff(['compact', 'comfortable', 'spacious', 'ultra'], this.density), true);
            this.setInteraction(pick(['classic', 'magnetic', 'spotlight', 'ripple', 'trail']), true);
            this.setA11y(pick(['default', 'default', 'larger']), true);
            this.setBgIntensity(Math.floor(Math.random() * 61) + 20, true);
            const axisOptions = {
                font: ['sans', 'serif', 'mono', 'rounded', 'display', 'handwritten'],
                scale: ['small', 'normal', 'large', 'xlarge'],
                align: ['left', 'center', 'justify', 'right'],
                width: ['narrow', 'normal', 'wide', 'full'],
                radius: ['sharp', 'soft', 'round', 'pill'],
                layout: ['grid', 'list'],
                heading: ['normal', 'uppercase', 'tight', 'smallcaps'],
                card: ['default', 'elevated', 'outline', 'glass', 'neumorphic'],
                button: ['default', 'square', 'outline', 'gradient', 'pill', 'ghost'],
                nav: ['default', 'floating', 'solid', 'minimal', 'hidden'],
                shadow: ['none', 'soft', 'deep', 'glow'],
                border: ['none', 'subtle', 'strong', 'dashed'],
                hover: ['none', 'lift', 'glow', 'tilt', 'bounce', 'shine', 'trace', 'zoom'],
                speed: ['slow', 'normal', 'fast', 'instant'],
                cursor: ['default', 'glow', 'trail'],
                linkstyle: ['underline', 'fade', 'box', 'none']
            };
            Object.keys(axisOptions).forEach(k => this.setStyle(k, pickDiff(axisOptions[k], this.styles[k]), true));
            this.mode = 'original';
            document.documentElement.setAttribute('data-mode', 'original');
            this.updateModeChips('original');
            try { localStorage.setItem('pm_mode', 'original'); } catch (e) {}
            this.updateTokens();
            this.shuffleContent();
            const preset = this.presets.find(p => p.id === this.theme);
            this.toast(`Shuffled → ${preset ? preset.name : this.theme} · ${this.styles.font}`);
            try { if (this.sfx && typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playChord(); } catch (e) {}
        },

        pulse() {
            document.body.classList.remove('dx-pulse');
            void document.body.offsetWidth;
            document.body.classList.add('dx-pulse');
            window.setTimeout(() => document.body.classList.remove('dx-pulse'), 1100);
        },

        markCustom() {
            if (this.mode === 'custom') return;
            this.mode = 'custom';
            document.documentElement.setAttribute('data-mode', 'custom');
            this.updateModeChips('custom');
            try { localStorage.setItem('pm_mode', 'custom'); } catch (e) {}
        },

        setStyle(key, value, silent) {
            if (!(key in this.styles)) return;
            this.styles[key] = value;
            document.documentElement.setAttribute('data-' + key, value);
            this.updateSegmented('data-' + key, value);
            try { localStorage.setItem('pm_' + key, value); } catch (e) {}
            if (!silent) this.markCustom();
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playTick(); } catch (e) {} }
        },

        updateModeChips(mode) {
            if (!this.panel) return;
            this.panel.querySelectorAll('[data-mode]').forEach(chip => {
                const on = chip.getAttribute('data-mode') === mode;
                chip.classList.toggle('active', on);
                chip.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
        },

        setMode(mode, silent) {
            const config = this.modeConfig[mode];
            if (!config) return;
            if (mode !== 'original') this.clearCustomAccent(true);
            this.mode = mode;
            document.documentElement.setAttribute('data-mode', mode);
            if (mode === 'original') {
                this.reset(true);
                document.documentElement.setAttribute('data-mode', 'original');
            } else {
                this.setTheme(config.theme, true);
                this.setBackground(config.bg, true);
                this.setFlow(config.flow, true);
                this.setInteraction(config.interaction, true);
                this.setGlow(config.glow, true);
                this.setTilt(config.tilt, true);
                this.setEntrance(true, true);
                Object.keys(config.styles).forEach(k => this.setStyle(k, config.styles[k], true));
            }
            this.updateModeChips(mode);
            this.updateTokens();
            try { localStorage.setItem('pm_mode', mode); } catch (e) {}
            if (!silent && this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playChord(); } catch (e) {} }
        },

        captureState() {
            const styles = {};
            Object.keys(this.styles).forEach(k => { styles[k] = this.styles[k]; });
            return {
                mode: this.mode,
                theme: this.theme,
                density: this.density,
                motion: this.motion,
                sfx: this.sfx,
                entrance: this.entrance,
                entranceStyle: this.entranceStyle,
                glow: this.glow,
                accent: this.customAccent,
                bg: this.bg,
                interaction: this.interaction,
                flow: this.flow,
                parallax: this.parallax,
                tilt: this.tilt,
                reactivity: this.reactivity,
                perf: this.perf,
                a11y: this.a11y,
                autoTheme: this.autoTheme,
                bgIntensity: this.bgIntensity,
                styles: styles
            };
        },

        applyState(state, silent) {
            if (!state) return;
            const styles = Object.assign(studioStyles(), state.styles || {});
            if (state.accent) this.applyCustomAccent(state.accent, true);
            else this.clearCustomAccent(true);
            this.setTheme(state.theme || 'default', true);
            this.setDensity(state.density || 'comfortable', true);
            this.setMotion(state.motion || 'full', true);
            this.setSfx(state.sfx !== false, true);
            if (state.entranceStyle) this.setEntranceStyle(state.entranceStyle, true);
            else this.setEntrance(state.entrance !== false, true);
            this.setGlow(state.glow == null ? 100 : state.glow, true);
            this.setBackground(state.bg || 'orbs', true);
            this.setInteraction(state.interaction || 'classic', true);
            this.setFlow(state.flow || 'smooth', true);
            this.setParallax(!!state.parallax, true);
            this.setTilt(!!state.tilt, true);
            if (state.reactivity) this.setReactivity(state.reactivity, true);
            if (state.perf) this.setPerf(state.perf, true);
            if (state.a11y) this.setA11y(state.a11y, true);
            if (typeof state.autoTheme === 'boolean') this.setAutoTheme(state.autoTheme, true);
            if (state.bgIntensity != null) this.setBgIntensity(state.bgIntensity, true);
            Object.keys(this.styles).forEach(k => this.setStyle(k, styles[k], true));
            this.mode = state.mode || 'custom';
            document.documentElement.setAttribute('data-mode', this.mode);
            this.updateModeChips(this.mode);
            try { localStorage.setItem('pm_mode', this.mode); } catch (e) {}
            if (this.panel) this.updateTokens();
        },

        clearSavedState() {
            const keys = ['pm_theme', 'pm_density', 'pm_motion', 'pm_sfx', 'pm_entrance', 'pm_glow', 'pm_accent', 'pm_bg', 'pm_interaction', 'pm_flow', 'pm_parallax', 'pm_tilt', 'pm_mode', 'pm_reactivity', 'pm_perf', 'pm_a11y', 'pm_autotheme', 'pm_bg_intensity'];
            keys.forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
            Object.keys(this.styles).forEach(k => { try { localStorage.removeItem('pm_' + k); } catch (e) {} });
        },

        surpriseAccent() {
            const accents = ['7c3aed', 'ec4899', '0ea5e9', '059669', 'f59e0b', 'ef4444', '14b8a6', '8b5cf6'];
            const current = this.customAccent || '';
            const options = accents.filter(c => c !== current);
            const next = options[Math.floor(Math.random() * options.length)];
            this.applyCustomAccent(next);
            this.toast('Accent surprise: #' + next);
        },

        shuffleMode() {
            const keys = Object.keys(this.modeConfig);
            const options = keys.filter(k => k !== this.mode && k !== 'custom');
            const next = options[Math.floor(Math.random() * options.length)];
            this.setMode(next);
            this.pulse();
            this.toast('Mode roulette: ' + (this.modeMeta[next] ? this.modeMeta[next].label : next));
        },

        cycleMode() {
            const keys = Object.keys(this.modeConfig);
            const current = keys.indexOf(this.mode);
            const next = keys[(current + 1 + keys.length) % keys.length];
            this.setMode(next);
            this.toast('Style: ' + (this.modeMeta[next] ? this.modeMeta[next].label : next));
        },

        saveLook(slot) {
            if (!['1', '2', '3'].includes(String(slot))) return;
            try { localStorage.setItem('pm_look_' + slot, JSON.stringify(this.captureState())); } catch (e) {}
            this.updateLookSlots();
            this.toast('Saved to look slot ' + slot);
        },

        applyLook(slot) {
            if (!['1', '2', '3'].includes(String(slot))) return;
            let state = null;
            try { state = JSON.parse(localStorage.getItem('pm_look_' + slot) || 'null'); } catch (e) {}
            if (!state) { this.toast('That look slot is empty'); return; }
            this.applyState(state, true);
            this.updateLookSlots();
            this.toast('Applied look slot ' + slot);
        },

        clearLook(slot) {
            if (!['1', '2', '3'].includes(String(slot))) return;
            try { localStorage.removeItem('pm_look_' + slot); } catch (e) {}
            this.updateLookSlots();
            this.toast('Cleared look slot ' + slot);
        },

        updateLookSlots() {
            if (!this.panel) return;
            [1, 2, 3].forEach(slot => {
                const row = this.panel.querySelector('.dx-look-slot[data-slot="' + slot + '"]');
                if (!row) return;
                let saved = null;
                try { saved = JSON.parse(localStorage.getItem('pm_look_' + slot) || 'null'); } catch (e) {}
                const label = row.querySelector('.dx-look-label');
                const meta = saved && this.modeMeta[saved.mode];
                if (label) label.textContent = saved ? ('Slot ' + slot + ' · ' + (meta ? meta.label : 'Custom')) : ('Slot ' + slot + ' · empty');
                const apply = row.querySelector('[data-look-apply]');
                const clear = row.querySelector('[data-look-clear]');
                if (apply) apply.disabled = !saved;
                if (clear) clear.disabled = !saved;
            });
        },

        copyStyle() {
            const text = JSON.stringify(this.captureState(), null, 2);
            const done = () => this.toast('Style JSON copied to clipboard');
            const fallback = () => {
                const ta = document.createElement('textarea');
                ta.value = text;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                try { document.execCommand('copy'); done(); } catch (e) { this.toast('Copy failed — try again'); }
                ta.remove();
            };
            if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done).catch(fallback);
            else fallback();
        },

        exportTheme() {
            const data = JSON.stringify(this.captureState(), null, 2);
            const blob = new Blob([data], { type: 'application/json' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = 'prosun-theme.json';
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.setTimeout(() => URL.revokeObjectURL(url), 1000);
            this.toast('Theme exported as JSON');
        },

        toast(message) {
            const el = document.createElement('div');
            el.className = 'dx-toast';
            el.textContent = message;
            document.body.appendChild(el);
            window.setTimeout(() => {
                el.classList.add('out');
                window.setTimeout(() => el.remove(), 320);
            }, 1900);
        },

        peekOriginal() {
            if (this.peekState) return;
            this.peekState = this.captureState();
            this.applyState({
                mode: 'original',
                theme: 'crimson',
                density: 'comfortable',
                motion: this.peekState.motion,
                sfx: this.peekState.sfx,
                entrance: this.peekState.entrance,
                glow: 100,
                accent: null,
                bg: 'particles',
                interaction: 'classic',
                flow: 'snappy',
                parallax: false,
                tilt: false,
                styles: studioStyles()
            }, true);
            document.documentElement.setAttribute('data-peek', 'on');
        },

        endPeek() {
            if (!this.peekState) return;
            const state = this.peekState;
            this.peekState = null;
            document.documentElement.removeAttribute('data-peek');
            this.applyState(state, true);
        },

        reset(silent) {
            this.applyState({
                mode: 'original',
                theme: 'crimson',
                density: 'comfortable',
                motion: 'full',
                sfx: true,
                entrance: true,
                entranceStyle: 'rise',
                glow: 100,
                accent: null,
                bg: 'particles',
                interaction: 'classic',
                flow: 'snappy',
                parallax: false,
                tilt: false,
                reactivity: 'full',
                perf: 'full',
                a11y: 'default',
                autoTheme: false,
                bgIntensity: 70,
                styles: studioStyles()
            }, true);
            this.clearSavedState();
            this.updateLookSlots();
            this.updateTokens();
            if (!silent) this.toast('Design reset to original');
        },

        restore() {
            let theme = 'crimson', density = 'comfortable', motion = 'full';
            let accent = null, sfx = true, entrance = true, entranceStyle = 'rise', glow = 100;
            let bg = 'particles', interaction = 'classic', flow = 'smooth', parallax = false, tilt = false;
            let reactivity = 'full', perf = 'full', a11y = 'default', autoTheme = false, bgIntensity = 70;
            try {
                theme = localStorage.getItem('pm_theme') || 'crimson';
                density = localStorage.getItem('pm_density') || 'comfortable';
                motion = localStorage.getItem('pm_motion') || 'full';
                sfx = (localStorage.getItem('pm_sfx') || '1') !== '0';
                entrance = (localStorage.getItem('pm_entrance') || '1') !== '0';
                entranceStyle = localStorage.getItem('pm_entrance_style') || (entrance ? 'rise' : 'off');
                glow = parseInt(localStorage.getItem('pm_glow') || '100', 10) || 100;
                accent = localStorage.getItem('pm_accent');
                bg = localStorage.getItem('pm_bg') || 'particles';
                interaction = localStorage.getItem('pm_interaction') || 'classic';
                flow = localStorage.getItem('pm_flow') || ((this.presets.find(p => p.id === theme) || {}).flow || 'smooth');
                parallax = (localStorage.getItem('pm_parallax') || '0') === '1';
                tilt = (localStorage.getItem('pm_tilt') || '0') === '1';
                reactivity = localStorage.getItem('pm_reactivity') || 'full';
                perf = localStorage.getItem('pm_perf') || 'full';
                a11y = localStorage.getItem('pm_a11y') || 'default';
                autoTheme = (localStorage.getItem('pm_autotheme') || '0') === '1';
                bgIntensity = parseInt(localStorage.getItem('pm_bg_intensity') || '70', 10) || 70;
            } catch (e) {}

            let mode = 'original';
            try { mode = localStorage.getItem('pm_mode') || 'original'; } catch (e) {}
            if (!this.modeMeta[mode] && mode !== 'custom') mode = 'original';

            const axisDefaults = studioStyles((this.modeConfig[mode] && this.modeConfig[mode].styles) || this.modeConfig.original.styles);
            const styles = studioStyles(axisDefaults);
            Object.keys(styles).forEach(k => {
                try { styles[k] = localStorage.getItem('pm_' + k) || styles[k]; } catch (e) {}
            });

            this.applyState({
                mode: mode,
                theme: theme,
                density: density,
                motion: motion,
                sfx: sfx,
                entrance: entrance,
                entranceStyle: entranceStyle,
                glow: glow,
                accent: accent,
                bg: bg,
                interaction: interaction,
                flow: flow,
                parallax: parallax,
                tilt: tilt,
                reactivity: reactivity,
                perf: perf,
                a11y: a11y,
                autoTheme: autoTheme,
                bgIntensity: bgIntensity,
                styles: styles
            }, true);
        },

        syncSoundState() {
            if (this.soundBtn) {
                const on = (typeof SoundEngine !== 'undefined' && SoundEngine && SoundEngine.enabled);
                this.soundBtn.textContent = on ? 'On' : 'Off';
            }
        },

        toggle() {
            if (this.panel.classList.contains('open')) this.close();
            else this.open();
        },

        open() {
            this.panel.classList.add('open');
            this.launcher.setAttribute('aria-expanded', 'true');
            this.updateTokens();
            if (this.sfx) { try { if (typeof SoundEngine !== 'undefined' && SoundEngine) SoundEngine.playClick(); } catch (e) {} }
        },

        close() {
            this.panel.classList.remove('open');
            if (this.launcher) this.launcher.setAttribute('aria-expanded', 'false');
        }
    };

    // ----------------------------------------
    // 10. Cyber CLI Terminal Engine
    // ----------------------------------------
    const CyberTerminalEngine = {
        terminal: null,
        body: null,
        input: null,
        history: [],
        historyIndex: -1,

        init() {
            this.terminal = document.createElement('div');
            this.terminal.id = 'cyber-terminal';
            this.terminal.className = 'pm-terminal';
            this.terminal.innerHTML = `
                <div class="pm-terminal-header">
                    <div class="pm-terminal-title">
                        <span>⚡ PM-OS // QUANTUM CLI v2.6</span>
                    </div>
                    <div class="pm-terminal-actions">
                        <span class="pm-terminal-dot min"></span>
                        <span class="pm-terminal-dot max"></span>
                        <span class="pm-terminal-dot close"></span>
                    </div>
                </div>
                <div class="pm-terminal-body">
                    <p style="color: #55ff99; font-weight: bold;">⚡ PROSUN MUKHERJEE // QUANTUM CLI INTERACTIVE SYSTEM</p>
                    <p style="color: #94a3b8;">Type 'help' for available commands, or try: tour, matrix, zerog, stats, contact</p>
                    <p style="color: #64748b;">----------------------------------------------------------------</p>
                </div>
                <div class="pm-terminal-input-row">
                    <span class="pm-terminal-prompt">visitor@prosun-web:~$</span>
                    <input type="text" class="pm-terminal-input" aria-label="Terminal command input" autofocus spellcheck="false">
                </div>
            `;
            document.body.appendChild(this.terminal);

            this.body = this.terminal.querySelector('.pm-terminal-body');
            this.input = this.terminal.querySelector('.pm-terminal-input');

            this.terminal.querySelector('.pm-terminal-dot.close').addEventListener('click', () => {
                this.close();
            });

            const header = this.terminal.querySelector('.pm-terminal-header');
            let isDragging = false;
            let startX = 0, startY = 0, initialLeft = 0, initialTop = 0;

            header.addEventListener('mousedown', (e) => {
                if (e.target.closest('.pm-terminal-dot')) return;
                isDragging = true;
                startX = e.clientX;
                startY = e.clientY;
                const rect = this.terminal.getBoundingClientRect();
                initialLeft = rect.left;
                initialTop = rect.top;
                this.terminal.style.transform = 'none';
                this.terminal.style.left = initialLeft + 'px';
                this.terminal.style.top = initialTop + 'px';
                SoundEngine.playTick();
            });

            window.addEventListener('mousemove', (e) => {
                if (!isDragging) return;
                const dx = e.clientX - startX;
                const dy = e.clientY - startY;
                this.terminal.style.left = Math.max(0, Math.min(window.innerWidth - 100, initialLeft + dx)) + 'px';
                this.terminal.style.top = Math.max(0, Math.min(window.innerHeight - 100, initialTop + dy)) + 'px';
            });

            window.addEventListener('mouseup', () => {
                if (isDragging) isDragging = false;
            });

            this.terminal.querySelector('.pm-terminal-dot.min').addEventListener('click', () => {
                this.body.style.display = this.body.style.display === 'none' ? 'block' : 'none';
                this.terminal.querySelector('.pm-terminal-input-row').style.display = 
                    this.body.style.display === 'none' ? 'none' : 'flex';
                this.terminal.style.height = this.body.style.display === 'none' ? 'auto' : '380px';
                SoundEngine.playClick();
            });

            this.input.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    this.close();
                } else if (e.key === 'Enter') {
                    const cmd = this.input.value.trim();
                    if (cmd) {
                        this.history.push(cmd);
                        this.historyIndex = this.history.length;
                        this.exec(cmd);
                        this.input.value = '';
                    }
                } else if (e.key === 'ArrowUp') {
                    if (this.historyIndex > 0) {
                        this.historyIndex--;
                        this.input.value = this.history[this.historyIndex];
                    }
                } else if (e.key === 'ArrowDown') {
                    if (this.historyIndex < this.history.length - 1) {
                        this.historyIndex++;
                        this.input.value = this.history[this.historyIndex];
                    } else {
                        this.historyIndex = this.history.length;
                        this.input.value = '';
                    }
                }
            });
        },

        print(msg, color = '#a7f3d0') {
            const p = document.createElement('p');
            p.style.color = color;
            p.innerHTML = msg;
            this.body.appendChild(p);
            this.body.scrollTop = this.body.scrollHeight;
        },

        exec(cmdText) {
            this.print(`<span style="color:#00ff66;">visitor@prosun-web:~$</span> ${cmdText}`);
            SoundEngine.playClick();
            const args = cmdText.toLowerCase().split(' ');
            const cmd = args[0];

            switch(cmd) {
                case 'help':
                    this.print(`<b>Available Commands:</b>`);
                    this.print(`- <b>research</b> / <b>thesis</b>: View 1U CubeSat LEO Satellite Thesis overview`);
                    this.print(`- <b>matrix</b>: Enable Matrix green digital rain theme`);
                    this.print(`- <b>synthwave</b>: Enable Synthwave cyberpunk theme`);
                    this.print(`- <b>hologram</b>: Enable Hologram cyan theme`);
                    this.print(`- <b>cosmic</b> / <b>default</b>: Reset to default theme`);
                    this.print(`- <b>zerog</b>: Launch zero-gravity physics (throw cards!)`);
                    this.print(`- <b>gravity</b>: Restore standard gravity`);
                    this.print(`- <b>stats</b>: Display real-time DOM & portfolio metrics`);
                    this.print(`- <b>skills</b>: Trigger tech stack lightning ripple`);
                    this.print(`- <b>sound on/off</b>: Toggle Web Audio synthesizer`);
                    this.print(`- <b>studio</b> / <b>design</b>: Open the Design Studio`);
                    this.print(`- <b>modes</b>: List every one-click whole-site style`);
                    this.print(`- <b>mode &lt;name&gt;</b>: Apply a style (original, editorial, brutalist, minimal, playful, glass, terminal, aurora, contrast)`);
                    this.print(`- <b>style-shuffle</b> / <b>mode-roll</b>: Randomize settings or pick a random mode`);
                    this.print(`- <b>surprise-accent</b>: Pick a random accent color`);
                    this.print(`- <b>save-look 1|2|3</b> / <b>look 1|2|3</b>: Save or apply a stored look`);
                    this.print(`- <b>copy-style</b>: Copy the current style as JSON`);
                    this.print(`- <b>reset-design</b>: Restore the original design`);
                    this.print(`- <b>contact</b>: Jump to contact portal`);
                    this.print(`- <b>clear</b>: Clear terminal display`);
                    this.print(`- <b>exit</b>: Close terminal window`);
                    break;

                case 'research':
                case 'thesis':
                    this.print(`<b>🛰️ CUBESAT RESEARCH SPOTLIGHT:</b>`, '#38bdf8');
                    this.print(`Title: Power Budget Analysis of a 1U CubeSat in Low Earth Orbit`);
                    this.print(`Discipline: Electronics & Communication Engineering, Khulna University`);
                    this.print(`Supervisor: Prof. Sehrish Khan`);
                    this.print(`Key Highlights: Solar harvesting, EPS optimization & battery lifecycle degradation.`);
                    const rEl = document.getElementById('research');
                    if (rEl) rEl.scrollIntoView({ behavior: 'smooth' });
                    break;

                case 'matrix':
                    ExperimentLabUI.setTheme('matrix');
                    this.print(`[SYSTEM]: Matrix theme initialized. Enjoy the digital stream.`, '#00ff66');
                    break;

                case 'synthwave':
                    ExperimentLabUI.setTheme('synthwave');
                    this.print(`[SYSTEM]: 80s Synthwave grid activated.`, '#ff007f');
                    break;

                case 'hologram':
                    ExperimentLabUI.setTheme('hologram');
                    this.print(`[SYSTEM]: Quantum Hologram shaders online.`, '#00e5ff');
                    break;

                case 'cosmic':
                case 'default':
                    ExperimentLabUI.setTheme('default');
                    this.print(`[SYSTEM]: Restored to Cosmic Deep space aura.`, '#a78bfa');
                    break;

                case 'zerog':
                    ZeroGravityEngine.start();
                    this.print(`[SYSTEM]: Zero-gravity physics initialized! Grab and fling any card.`, '#ec4899');
                    break;

                case 'gravity':
                    ZeroGravityEngine.stop();
                    this.print(`[SYSTEM]: Earth gravity normalized. Cards returned to base.`, '#38bdf8');
                    break;

                case 'stats':
                    const domCount = document.querySelectorAll('*').length;
                    this.print(`[METRICS]: DOM Elements: ${domCount} | Particles: ${CanvasEngine.particles.length}`);
                    this.print(`[PORTFOLIO]: Repos: 55+ | Users: 120+ | Experience: 2+ Years MERN/AI`);
                    break;

                case 'skills':
                    const techPulseEl = document.getElementById('exp-tech-pulse');
                    if (techPulseEl) techPulseEl.click();
                    this.print(`[SYSTEM]: Tech surge dispatched across DOM.`, '#55ff99');
                    break;

                case 'sound':
                    if (args[1] === 'on') {
                        if (!SoundEngine.enabled) SoundEngine.toggle();
                        this.print(`[AUDIO]: Synthetic Web Audio enabled.`, '#38bdf8');
                    } else if (args[1] === 'off') {
                        if (SoundEngine.enabled) SoundEngine.toggle();
                        this.print(`[AUDIO]: Audio muted.`, '#64748b');
                    } else {
                        const status = SoundEngine.toggle();
                        this.print(`[AUDIO]: Audio toggled to ${status ? 'ON' : 'OFF'}.`, '#38bdf8');
                    }
                    ExperimentLabUI.syncSoundState();
                    break;

                case 'studio':
                case 'design': {
                    ExperimentLabUI.open();
                    this.print(`[STUDIO]: Design Studio opened.`, '#a78bfa');
                    break;
                }

                case 'modes': {
                    const modeList = Object.keys(ExperimentLabUI.modeMeta)
                        .map(k => k + '=' + ExperimentLabUI.modeMeta[k].label).join(' | ');
                    this.print(`[STYLES]: ${modeList}`, '#38bdf8');
                    break;
                }

                case 'mode': {
                    const requested = args[1] || '';
                    const aliases = { contrast: 'highcontrast', 'high-contrast': 'highcontrast' };
                    const modeKey = aliases[requested] || requested;
                    if (ExperimentLabUI.modeConfig[modeKey]) {
                        ExperimentLabUI.setMode(modeKey);
                        this.print(`[STYLE]: Applied ${ExperimentLabUI.modeMeta[modeKey].label}.`, '#a78bfa');
                    } else {
                        this.print(`[STYLE]: Unknown style '${requested}'. Type 'modes' to list styles.`, '#f87171');
                    }
                    break;
                }

                case 'style-shuffle': {
                    ExperimentLabUI.shuffle();
                    this.print(`[STYLE]: Every design axis randomized.`, '#ec4899');
                    break;
                }

                case 'mode-roll': {
                    ExperimentLabUI.shuffleMode();
                    this.print(`[STYLE]: Mode roulette complete.`, '#f59e0b');
                    break;
                }

                case 'surprise-accent': {
                    ExperimentLabUI.surpriseAccent();
                    this.print(`[STYLE]: New accent generated.`, '#34d399');
                    break;
                }

                case 'save-look': {
                    const saveSlot = args[1] || '1';
                    ExperimentLabUI.saveLook(saveSlot);
                    this.print(`[STYLE]: Look saved to slot ${saveSlot}.`, '#34d399');
                    break;
                }

                case 'look': {
                    const loadSlot = args[1] || '1';
                    ExperimentLabUI.applyLook(loadSlot);
                    this.print(`[STYLE]: Look slot ${loadSlot} applied.`, '#34d399');
                    break;
                }

                case 'copy-style': {
                    ExperimentLabUI.copyStyle();
                    this.print(`[STYLE]: Style JSON sent to clipboard.`, '#38bdf8');
                    break;
                }

                case 'reset-design': {
                    ExperimentLabUI.reset();
                    this.print(`[STYLE]: Original design restored.`, '#a78bfa');
                    break;
                }

                case 'bg': {
                    const name = (args[1] || '').toLowerCase();
                    if (!name) { this.print(`[STYLE]: Usage: bg <name>. Try: bgs`, '#f87171'); break; }
                    if (name === 'list' || name === 'bgs') {
                        this.print(`[BGS]: orbs, grid, stars, aurora, waves, dots, mesh, particles, noise, matrix, numbers, glitter, tunnel, galaxy, rain, snow, bokeh, fireworks, dna, hex, circuit, none`, '#38bdf8');
                        break;
                    }
                    ExperimentLabUI.setBackground(name);
                    this.print(`[STYLE]: Background set to ${name}.`, '#38bdf8');
                    break;
                }

                case 'flow': {
                    const name = args[1] || '';
                    if (ExperimentLabUI.styles && (name in ExperimentLabUI.styles) === false && !['cinematic','smooth','snappy','bounce','glide'].includes(name)) { this.print(`[STYLE]: Unknown flow '${name}'.`, '#f87171'); break; }
                    ExperimentLabUI.setFlow(name);
                    this.print(`[STYLE]: Flow set to ${name}.`, '#38bdf8');
                    break;
                }

                case 'density': {
                    const name = args[1] || '';
                    ExperimentLabUI.setDensity(name);
                    this.print(`[STYLE]: Density set to ${name}.`, '#38bdf8');
                    break;
                }

                case 'motion': {
                    const name = args[1] || '';
                    ExperimentLabUI.setMotion(name);
                    this.print(`[STYLE]: Motion set to ${name}.`, '#38bdf8');
                    break;
                }

                case 'font': {
                    const name = args[1] || '';
                    ExperimentLabUI.setStyle('font', name);
                    this.print(`[STYLE]: Font set to ${name}.`, '#38bdf8');
                    break;
                }

                case 'shadow': {
                    const name = args[1] || '';
                    ExperimentLabUI.setStyle('shadow', name);
                    this.print(`[STYLE]: Shadow set to ${name}.`, '#38bdf8');
                    break;
                }

                case 'border': {
                    const name = args[1] || '';
                    ExperimentLabUI.setStyle('border', name);
                    this.print(`[STYLE]: Border set to ${name}.`, '#38bdf8');
                    break;
                }

                case 'hover': {
                    const name = args[1] || '';
                    ExperimentLabUI.setStyle('hover', name);
                    this.print(`[STYLE]: Hover set to ${name}.`, '#38bdf8');
                    break;
                }

                case 'speed': {
                    const name = args[1] || '';
                    ExperimentLabUI.setStyle('speed', name);
                    this.print(`[STYLE]: Speed set to ${name}.`, '#38bdf8');
                    break;
                }

                case 'cursor': {
                    const name = args[1] || '';
                    ExperimentLabUI.setStyle('cursor', name);
                    this.print(`[STYLE]: Cursor set to ${name}.`, '#38bdf8');
                    break;
                }

                case 'reactivity': {
                    const name = args[1] || '';
                    ExperimentLabUI.setReactivity(name);
                    this.print(`[STYLE]: Reactivity set to ${name}.`, '#38bdf8');
                    break;
                }

                case 'perf': {
                    const name = args[1] || '';
                    ExperimentLabUI.setPerf(name);
                    this.print(`[STYLE]: Performance set to ${name}.`, '#38bdf8');
                    break;
                }

                case 'a11y': {
                    const name = args[1] || '';
                    ExperimentLabUI.setA11y(name);
                    this.print(`[STYLE]: Accessibility set to ${name}.`, '#38bdf8');
                    break;
                }

                case 'glow': {
                    const lvl = args[1] || '';
                    ExperimentLabUI.setGlow(lvl);
                    this.print(`[STYLE]: Glow set to ${lvl}.`, '#38bdf8');
                    break;
                }

                case 'accent': {
                    const hex = (args[1] || '').replace(/^#/, '');
                    if (!hex) { this.print(`[STYLE]: Usage: accent <hex>`, '#f87171'); break; }
                    ExperimentLabUI.applyCustomAccent(hex);
                    this.print(`[STYLE]: Accent set to #${hex}.`, '#38bdf8');
                    break;
                }

                case 'randombg': {
                    const list = ['orbs', 'grid', 'stars', 'aurora', 'waves', 'dots', 'mesh', 'particles', 'noise', 'matrix', 'numbers', 'glitter', 'tunnel', 'galaxy', 'rain', 'snow', 'bokeh', 'fireworks', 'dna', 'hex', 'circuit', 'none'];
                    ExperimentLabUI.setBackground(list[Math.floor(Math.random() * list.length)]);
                    this.print(`[STYLE]: Random background applied.`, '#38bdf8');
                    break;
                }

                case 'focus': {
                    ExperimentLabUI.toggleFocus();
                    this.print(`[CONTROL]: Focus mode toggled.`, '#a78bfa');
                    break;
                }

                case 'theme': {
                    const themeName = (args[1] || '').toLowerCase();
                    if (themeName === 'dark' || themeName === 'light') {
                        ExperimentLabUI.setTheme(themeName);
                        this.print(`[CONTROL]: Theme set to ${themeName}.`, '#38bdf8');
                    } else {
                        this.print(`[CONTROL]: Usage: theme dark|light`, '#f87171');
                    }
                    break;
                }

                case 'export': {
                    ExperimentLabUI.copyStyle();
                    this.print(`[CONTROL]: Style JSON copied to clipboard.`, '#34d399');
                    break;
                }

                case 'import': {
                    const raw = window.prompt('Paste style JSON:');
                    if (!raw) { this.print(`[CONTROL]: Import cancelled.`, '#f87171'); break; }
                    try {
                        const data = JSON.parse(raw);
                        Object.keys(data).forEach(k => {
                            if (k === 'mode') ExperimentLabUI.setMode(data[k]);
                            else if (k === 'bg') ExperimentLabUI.setBackground(data[k]);
                            else if (k === 'density') ExperimentLabUI.setDensity(data[k]);
                            else if (k === 'motion') ExperimentLabUI.setMotion(data[k]);
                            else if (k === 'font') ExperimentLabUI.setStyle('font', data[k]);
                            else if (k === 'accent') ExperimentLabUI.applyCustomAccent(data[k]);
                        });
                        this.print(`[CONTROL]: Style imported.`, '#34d399');
                    } catch (e) {
                        this.print(`[CONTROL]: Invalid JSON.`, '#f87171');
                    }
                    break;
                }

                case 'random': {
                    ExperimentLabUI.shuffle();
                    this.print(`[CONTROL]: Random look applied.`, '#ec4899');
                    break;
                }

                case 'font-size': {
                    const size = args[1] || '';
                    if (['small','normal','large','xlarge'].includes(size)) {
                        ExperimentLabUI.setStyle('scale', size);
                        this.print(`[CONTROL]: Font size set to ${size}.`, '#38bdf8');
                    } else {
                        this.print(`[CONTROL]: Usage: font-size small|normal|large|xlarge`, '#f87171');
                    }
                    break;
                }

                case 'reset': {
                    ExperimentLabUI.reset();
                    this.print(`[CONTROL]: Everything reset to original.`, '#a78bfa');
                    break;
                }

                case 'help': {
                    this.print(`[HELP]: Try background, bg, flow, density, motion, font, shadow, border, hover, speed, cursor, reactivity, perf, a11y, glow, accent, randombg, focus, theme, export, import, random, font-size, reset, modes, mode <name>, style-shuffle, mode-roll, surprise-accent, save-look, look, copy-style, reset-design`, '#38bdf8');
                    break;
                }

                case 'control': {
                    this.print(`[CONTROL]: Full control commands: bg, flow, density, motion, font, shadow, border, hover, speed, cursor, reactivity, perf, a11y, glow, accent, randombg, focus, theme, export, import, random, font-size, reset, help, modes, mode <name>, style-shuffle, mode-roll, surprise-accent, save-look, look, copy-style, reset-design`, '#a78bfa');
                    break;
                }

                case 'contact':
                    const contactSection = document.querySelector('.cta, #contact-form');
                    if (contactSection) {
                        contactSection.scrollIntoView({ behavior: 'smooth' });
                        this.print(`[NAV]: Navigated to contact gateway.`, '#38bdf8');
                    } else {
                        window.location.href = 'contact.html';
                    }
                    break;

                case 'clear':
                    this.body.innerHTML = '';
                    break;

                case 'exit':
                    this.close();
                    break;

                default:
                    this.print(`Command not recognized: '${cmd}'. Type 'help' for command list.`, '#f87171');
                    break;
            }
        },

        open() {
            this.terminal.classList.add('open');
            this.input.focus();
            SoundEngine.playClick();
        },

        close() {
            this.terminal.classList.remove('open');
        },

        toggle() {
            if (this.terminal.classList.contains('open')) {
                this.close();
            } else {
                this.open();
            }
        }
    };

    // ----------------------------------------
    // Initialization Bootstrap
    // ----------------------------------------
    function bootstrap() {
        const savedTheme = localStorage.getItem('pm_theme');
        if (savedTheme && savedTheme !== 'default') {
            document.documentElement.setAttribute('data-theme', savedTheme);
        }

        CanvasEngine.init();
        TiltEngine.init();
        MagneticEngine.init();
        StatsCounterEngine.init();
        ExperimentLabUI.init();
        try {
            const hash = location.hash || '';
            const match = hash.match(/^#style=(.+)$/);
            if (match) {
                const state = JSON.parse(decodeURIComponent(escape(atob(match[1]))));
                ExperimentLabUI.applyState(state, true);
                ExperimentLabUI.toast('Shared style applied');
            }
        } catch (e) {}
        CyberTerminalEngine.init();
        CubeSatSimulator.init();
        CommandPaletteEngine.init();
        LiveClockEngine.init();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootstrap);
    } else {
        bootstrap();
    }


    // ========================================
    // 11. 1U CubeSat LEO Power Simulator Engine
    // ========================================
    const CubeSatSimulator = {
        canvas: null,
        ctx: null,
        angle: 0.4,
        speed: 0.008,
        running: true,
        animFrame: null,
        slider: null,
        playBtn: null,
        lastZone: null,

        orbitAltitude: 550,
        periodMinutes: 92.4,
        sunlightMinutes: 55.4,
        eclipseMinutes: 37.0,
        subsystemLoadW: 1.65,
        maxSolarW: 2.48,
        batteryCapacityWh: 10.0,
        currentBatteryWh: 8.8,

        init() {
            this.canvas = document.getElementById('orbit-canvas');
            if (!this.canvas) return;

            this.ctx = this.canvas.getContext('2d');
            this.slider = document.getElementById('orbit-angle-slider');
            this.playBtn = document.getElementById('orbit-play-btn');

            this.resize();
            window.addEventListener('resize', () => this.resize(), { passive: true });

            if (this.playBtn) {
                this.playBtn.addEventListener('click', () => {
                    this.running = !this.running;
                    this.playBtn.innerHTML = this.running ? '❚❚ Pause' : '▶ Simulate';
                    SoundEngine.playClick();
                });
            }

            if (this.slider) {
                this.slider.addEventListener('input', (e) => {
                    this.running = false;
                    if (this.playBtn) this.playBtn.innerHTML = '▶ Simulate';
                    this.angle = (parseFloat(e.target.value) / 180) * Math.PI;
                    this.render();
                    this.updateTelemetry();
                });
            }

            this.loop();
        },

        resize() {
            if (!this.canvas) return;
            const rect = this.canvas.parentElement.getBoundingClientRect();
            this.canvas.width = rect.width * (window.devicePixelRatio || 1);
            this.canvas.height = rect.height * (window.devicePixelRatio || 1);
        },

        updateTelemetry() {
            const earthRadius = 45;
            const orbitRadius = 110;
            const satX = Math.cos(this.angle) * orbitRadius;
            const satY = Math.sin(this.angle) * orbitRadius;

            const inEclipse = (satX > 0 && Math.abs(satY) < earthRadius * 1.15);
            const currentZone = inEclipse ? 'eclipse' : 'sunlight';

            if (this.lastZone && this.lastZone !== currentZone) {
                if (inEclipse) {
                    SoundEngine.playTone(320, 'sine', 0.2, 0.04);
                } else {
                    SoundEngine.playChime(4);
                }
            }
            this.lastZone = currentZone;

            let solarGen = 0;
            if (!inEclipse) {
                const incidence = Math.max(0, -Math.cos(this.angle));
                solarGen = this.maxSolarW * (0.4 + 0.6 * incidence);
            }

            const netPower = solarGen - this.subsystemLoadW;

            if (netPower > 0) {
                this.currentBatteryWh = Math.min(this.batteryCapacityWh, this.currentBatteryWh + (netPower * (this.speed * 0.1)));
            } else {
                this.currentBatteryWh = Math.max(this.batteryCapacityWh * 0.65, this.currentBatteryWh + (netPower * (this.speed * 0.1)));
            }

            const batteryPct = Math.round((this.currentBatteryWh / this.batteryCapacityWh) * 100);

            const solarEl = document.getElementById('telemetry-solar');
            const loadEl = document.getElementById('telemetry-load');
            const netEl = document.getElementById('telemetry-net');
            const batteryEl = document.getElementById('telemetry-battery');
            const statusEl = document.getElementById('telemetry-status');
            const batteryBar = document.getElementById('battery-bar');
            const solarBar = document.getElementById('solar-bar');

            if (solarEl) solarEl.textContent = solarGen.toFixed(2);
            if (loadEl) loadEl.textContent = this.subsystemLoadW.toFixed(2);
            if (netEl) {
                netEl.textContent = (netPower >= 0 ? '+' : '') + netPower.toFixed(2);
                netEl.style.color = netPower >= 0 ? '#00ff66' : '#f87171';
            }
            if (batteryEl) batteryEl.textContent = batteryPct + '%';
            if (statusEl) {
                statusEl.textContent = inEclipse ? '🌑 ECLIPSE (UMBRA)' : '☀️ SUNLIGHT (MAX EPS)';
                statusEl.style.color = inEclipse ? '#a78bfa' : '#38bdf8';
            }
            if (batteryBar) batteryBar.style.width = batteryPct + '%';
            if (solarBar) solarBar.style.width = Math.min(100, (solarGen / this.maxSolarW) * 100) + '%';

            if (this.slider && this.running) {
                const deg = Math.round((this.angle % (Math.PI * 2)) * (180 / Math.PI));
                this.slider.value = (deg < 0 ? deg + 360 : deg).toString();
            }
        },

        render() {
            if (!this.canvas) return;
            const ctx = this.ctx;
            const w = this.canvas.width;
            const h = this.canvas.height;
            const dpr = window.devicePixelRatio || 1;

            ctx.clearRect(0, 0, w, h);
            ctx.save();
            ctx.scale(dpr, dpr);

            const cx = (w / dpr) / 2;
            const cy = (h / dpr) / 2;
            const earthR = 48;
            const orbitR = 120;

            // 1. Draw Solar Rays from left
            const sunGrad = ctx.createLinearGradient(0, cy, cx - earthR, cy);
            sunGrad.addColorStop(0, 'rgba(255, 230, 100, 0.15)');
            sunGrad.addColorStop(1, 'rgba(255, 230, 100, 0.0)');
            ctx.fillStyle = sunGrad;
            ctx.fillRect(0, cy - 80, cx - earthR, 160);

            // 2. Draw Eclipse Shadow Cone (Umbra)
            ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
            ctx.beginPath();
            ctx.moveTo(cx, cy - earthR * 0.95);
            ctx.lineTo(w / dpr, cy - earthR * 1.3);
            ctx.lineTo(w / dpr, cy + earthR * 1.3);
            ctx.lineTo(cx, cy + earthR * 0.95);
            ctx.closePath();
            ctx.fill();

            // 3. Draw Orbit Path
            ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
            ctx.lineWidth = 1.5;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.arc(cx, cy, orbitR, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);

            // 4. Draw Earth
            const earthGrad = ctx.createRadialGradient(cx - 15, cy - 15, 8, cx, cy, earthR);
            earthGrad.addColorStop(0, '#38bdf8');
            earthGrad.addColorStop(0.6, '#0f4c81');
            earthGrad.addColorStop(1, '#051b33');
            ctx.fillStyle = earthGrad;
            ctx.beginPath();
            ctx.arc(cx, cy, earthR, 0, Math.PI * 2);
            ctx.fill();

            ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
            ctx.lineWidth = 3;
            ctx.stroke();

            ctx.fillStyle = 'rgba(52, 211, 153, 0.35)';
            ctx.beginPath();
            ctx.arc(cx - 10, cy - 10, 18, 0, Math.PI * 1.5);
            ctx.fill();

            // 5. Draw 1U CubeSat
            const satX = cx + Math.cos(this.angle) * orbitR;
            const satY = cy + Math.sin(this.angle) * orbitR;

            ctx.save();
            ctx.translate(satX, satY);
            ctx.rotate(this.angle + Math.PI / 2);

            ctx.fillStyle = '#0ea5e9';
            ctx.fillRect(-16, -2, 8, 4);
            ctx.fillRect(8, -2, 8, 4);

            ctx.fillStyle = '#f8fafc';
            ctx.fillRect(-6, -6, 12, 12);

            ctx.strokeStyle = '#38bdf8';
            ctx.lineWidth = 1;
            ctx.strokeRect(-6, -6, 12, 12);

            ctx.strokeStyle = '#00ff66';
            ctx.beginPath();
            ctx.moveTo(0, -6);
            ctx.lineTo(0, -12);
            ctx.stroke();

            ctx.restore();

            const satGlow = ctx.createRadialGradient(satX, satY, 0, satX, satY, 18);
            satGlow.addColorStop(0, 'rgba(56, 189, 248, 0.7)');
            satGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
            ctx.fillStyle = satGlow;
            ctx.beginPath();
            ctx.arc(satX, satY, 18, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        },

        loop() {
            if (this.canvas && !document.hidden) {
                if (this.running) {
                    this.angle += this.speed;
                }
                this.render();
                this.updateTelemetry();
            }
            this.animFrame = requestAnimationFrame(() => this.loop());
        }
    };

    // ========================================
    // 12. Command Palette (⌘K / Ctrl+K)
    // ========================================
    const CommandPaletteEngine = {
        backdrop: null,
        modal: null,
        input: null,
        resultsList: null,
        isOpen: false,
        selectedIndex: 0,
        currentItems: [],

        init() {
            this.backdrop = document.createElement('div');
            this.backdrop.className = 'cmd-palette-backdrop';
            this.backdrop.innerHTML = `
                <div class="cmd-palette-modal">
                    <div class="cmd-search-row">
                        <span class="cmd-icon">🔍</span>
                        <input type="text" class="cmd-search-input" aria-label="Search commands" placeholder="Type a command or search portfolio..." autofocus>
                        <span class="nav-kbd">ESC</span>
                    </div>
                    <div class="cmd-results-list"></div>
                    <div class="cmd-palette-footer">
                        <div class="cmd-shortcuts">
                            <span><span class="nav-kbd">↑</span> <span class="nav-kbd">↓</span> to navigate</span>
                            <span><span class="nav-kbd">↵</span> to select</span>
                        </div>
                        <span>Prosun Mukherjee // Quantum OS</span>
                    </div>
                </div>
            `;
            document.body.appendChild(this.backdrop);

            this.modal = this.backdrop.querySelector('.cmd-palette-modal');
            this.input = this.backdrop.querySelector('.cmd-search-input');
            this.resultsList = this.backdrop.querySelector('.cmd-results-list');

            window.addEventListener('keydown', (e) => {
                if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) {
                    e.preventDefault();
                    this.toggle();
                } else if (e.key === 'Escape' && this.isOpen) {
                    this.close();
                }
            });

            this.backdrop.addEventListener('click', (e) => {
                if (e.target === this.backdrop) this.close();
            });

            this.input.addEventListener('input', () => this.filter());

            this.input.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    this.selectedIndex = Math.min(this.currentItems.length - 1, this.selectedIndex + 1);
                    this.updateSelection();
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    this.selectedIndex = Math.max(0, this.selectedIndex - 1);
                    this.updateSelection();
                } else if (e.key === 'Enter') {
                    e.preventDefault();
                    if (this.currentItems[this.selectedIndex]) {
                        this.execute(this.currentItems[this.selectedIndex]);
                    }
                }
            });

            document.querySelectorAll('.nav-search-btn').forEach(btn => {
                btn.addEventListener('click', () => this.open());
            });
        },

        getCommands() {
            const isSub = window.location.pathname.includes('/projects/');
            const root = isSub ? '../' : '';

            return [
                { id: 'home', label: 'Go to Home', group: 'Navigation', icon: '🏠', action: () => window.location.href = root + 'index.html' },
                { id: 'about', label: 'View About & Dossier', group: 'Navigation', icon: '👤', action: () => window.location.href = root + 'about.html' },
                { id: 'projects', label: 'Explore Projects Portfolio', group: 'Navigation', icon: '💼', action: () => window.location.href = root + 'projects.html' },
                { id: 'research', label: 'View 1U CubeSat Satellite Thesis', group: 'Research', icon: '🛰️', action: () => {
                    const rEl = document.getElementById('research');
                    if (rEl) rEl.scrollIntoView({ behavior: 'smooth' });
                    else window.location.href = root + 'index.html#research';
                }},
                { id: 'contact', label: 'Get in Touch / Contact Gateway', group: 'Navigation', icon: '📬', action: () => window.location.href = root + 'contact.html' },
                { id: 'notes', label: 'Read Notes & Writing', group: 'Navigation', icon: '📝', action: () => window.location.href = root + 'blog.html' },
                { id: 'now', label: 'See What I am Doing Now', group: 'Navigation', icon: '📍', action: () => window.location.href = root + 'now.html' },
                { id: 'resume', label: 'View / Print Resume', group: 'Navigation', icon: '📄', action: () => window.location.href = root + 'resume.html' },
                { id: 'post-api', label: 'Note: APIs that survive real traffic', group: 'Notes', icon: '🔌', action: () => window.location.href = root + 'post.html?slug=api-traffic' },
                { id: 'post-ai', label: 'Note: Practical AI features users keep', group: 'Notes', icon: '🤖', action: () => window.location.href = root + 'post.html?slug=practical-ai' },
                { id: 'post-cubesat', label: 'Note: CubeSat power budgets', group: 'Notes', icon: '🛰️', action: () => window.location.href = root + 'post.html?slug=cubesat-power' },
                { id: 'lab', label: 'Open Generative Lab', group: 'Playground', icon: '🧪', action: () => window.location.href = root + 'lab.html' },
                { id: 'post-fast', label: 'Note: Making a portfolio feel instant', group: 'Notes', icon: '⚡', action: () => window.location.href = root + 'post.html?slug=portfolio-fast' },
                { id: 'zerog', label: 'Toggle Zero-Gravity Physics (Toss Cards)', group: 'Actions', icon: '🚀', action: () => ZeroGravityEngine.toggle() },
                { id: 'matrix', label: 'Switch Theme: Matrix Digital Rain', group: 'Themes', icon: '⚡', action: () => ExperimentLabUI.setTheme('matrix') },
                { id: 'synthwave', label: 'Switch Theme: 80s Cyber Synthwave', group: 'Themes', icon: '🔥', action: () => ExperimentLabUI.setTheme('synthwave') },
                { id: 'hologram', label: 'Switch Theme: Quantum Hologram UI', group: 'Themes', icon: '💎', action: () => ExperimentLabUI.setTheme('hologram') },
                { id: 'cosmic', label: 'Switch Theme: Cosmic Deep Space (Default)', group: 'Themes', icon: '🌌', action: () => ExperimentLabUI.setTheme('default') },
                { id: 'sound', label: 'Toggle Synthetic Web Audio FX', group: 'Actions', icon: '🔊', action: () => SoundEngine.toggle() },
                { id: 'terminal', label: 'Open Cyber CLI Terminal (~)', group: 'Tools', icon: '💻', action: () => CyberTerminalEngine.open() },
                { id: 'lab', label: 'Open Design Studio', group: 'Tools', icon: '🧪', action: () => ExperimentLabUI.open() },
                ...Object.keys(ExperimentLabUI.modeMeta).map(key => {
                    const meta = ExperimentLabUI.modeMeta[key];
                    return { id: 'mode-' + key, label: 'Style: ' + meta.label, group: 'Design Studio', icon: meta.icon, action: () => ExperimentLabUI.setMode(key) };
                }),
                { id: 'style-shuffle', label: 'Shuffle Every Design Setting', group: 'Design Studio', icon: '🎲', action: () => ExperimentLabUI.shuffle() },
                { id: 'mode-roll', label: 'Mode Roulette (Random Style)', group: 'Design Studio', icon: '🎯', action: () => ExperimentLabUI.shuffleMode() },
                { id: 'cycle-mode', label: 'Cycle to Next Style', group: 'Design Studio', icon: '⏭️', action: () => ExperimentLabUI.cycleMode() },
                { id: 'surprise-accent', label: 'Surprise Me With an Accent', group: 'Design Studio', icon: '🎨', action: () => ExperimentLabUI.surpriseAccent() },
                { id: 'save-look', label: 'Save Current Look to Slot 1', group: 'Design Studio', icon: '💾', action: () => ExperimentLabUI.saveLook('1') },
                { id: 'apply-look', label: 'Apply Saved Look Slot 1', group: 'Design Studio', icon: '📥', action: () => ExperimentLabUI.applyLook('1') },
                { id: 'copy-style', label: 'Copy Current Style as JSON', group: 'Design Studio', icon: '📋', action: () => ExperimentLabUI.copyStyle() },
                { id: 'share-style', label: 'Copy Shareable Style Link', group: 'Design Studio', icon: '🔗', action: () => ExperimentLabUI.shareLink() },
                { id: 'reset-design', label: 'Reset Design to Original', group: 'Design Studio', icon: '♻️', action: () => ExperimentLabUI.reset() },
                { id: 'copy-email', label: 'Copy Email to Clipboard', group: 'Contact', icon: '📧', action: () => {
                    navigator.clipboard.writeText('prosunsajal123@gmail.com');
                    alert('Email copied to clipboard: prosunsajal123@gmail.com');
                }},
                { id: 'copy-phone', label: 'Copy Phone to Clipboard', group: 'Contact', icon: '📱', action: () => {
                    navigator.clipboard.writeText('+8801911572117');
                    alert('Phone copied to clipboard: +880 1911-572117');
                }}
            ];
        },

        filter() {
            const q = this.input.value.toLowerCase().trim();
            const all = this.getCommands();
            this.currentItems = q ? all.filter(c => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)) : all;
            this.selectedIndex = 0;
            this.render();
        },

        render() {
            this.resultsList.innerHTML = '';
            let currentGroup = '';

            this.currentItems.forEach((item, index) => {
                if (item.group !== currentGroup) {
                    currentGroup = item.group;
                    const groupDiv = document.createElement('div');
                    groupDiv.className = 'cmd-group-label';
                    groupDiv.textContent = currentGroup;
                    this.resultsList.appendChild(groupDiv);
                }

                const itemDiv = document.createElement('div');
                itemDiv.className = 'cmd-item ' + (index === this.selectedIndex ? 'selected' : '');
                itemDiv.innerHTML = `
                    <div class="cmd-item-left">
                        <span>${item.icon}</span>
                        <span>${item.label}</span>
                    </div>
                    <span class="cmd-item-tag">${item.group}</span>
                `;
                itemDiv.addEventListener('click', () => this.execute(item));
                this.resultsList.appendChild(itemDiv);
            });
        },

        updateSelection() {
            const items = this.resultsList.querySelectorAll('.cmd-item');
            items.forEach((it, idx) => {
                it.classList.toggle('selected', idx === this.selectedIndex);
                if (idx === this.selectedIndex) it.scrollIntoView({ block: 'nearest' });
            });
        },

        execute(item) {
            this.close();
            SoundEngine.playClick();
            if (item.action) item.action();
        },

        open() {
            this.isOpen = true;
            this.backdrop.classList.add('open');
            this.input.value = '';
            this.filter();
            setTimeout(() => this.input.focus(), 50);
            SoundEngine.playClick();
        },

        close() {
            this.isOpen = false;
            this.backdrop.classList.remove('open');
        },

        toggle() {
            if (this.isOpen) this.close();
            else this.open();
        }
    };

    // ========================================
    // 13. Live Khulna, Bangladesh Clock Engine
    // ========================================
    const LiveClockEngine = {
        init() {
            const updateClock = () => {
                const clockEls = document.querySelectorAll('.clock-time');
                if (clockEls.length === 0) return;

                const now = new Date();
                const options = {
                    timeZone: 'Asia/Dhaka',
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: true
                };
                const timeStr = now.toLocaleTimeString('en-US', options);

                clockEls.forEach(el => {
                    el.textContent = timeStr + ' (GMT+6)';
                });
            };

            updateClock();
            setInterval(updateClock, 1000);
        }
    };

})();



// ===== SCRIPT.JS MAXIMUM UPGRADE ENGINES =====
// Appended section: ScrollProgressEngine, TypewriterEngine, ScrollRevealEngine,
// ContactFormEngine, NavbarScrollEngine, ParticleClickEngine

(function() {
    'use strict';

    function onReady(fn) {
        if (document.readyState !== 'loading') fn();
        else document.addEventListener('DOMContentLoaded', fn);
    }

    // ===== NAVBAR SCROLL ENGINE =====
    function initNavbarScroll() {
        const nav = document.querySelector('.navbar');
        if (!nav) return;
        window.addEventListener('scroll', () => {
            nav.classList.toggle('scrolled', window.scrollY > 40);
        }, { passive: true });
    }

    // ===== SCROLL PROGRESS BAR =====
    function initScrollProgress() {
        const bar = document.getElementById('scroll-progress');
        if (!bar) return;
        window.addEventListener('scroll', () => {
            const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
            bar.style.width = Math.min(100, pct) + '%';
        }, { passive: true });
    }

    // ===== SCROLL REVEAL ENGINE =====
    function initScrollReveal() {
        const els = document.querySelectorAll('.reveal-section, .fade-in');
        if (!els.length) return;
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('revealed');
                    e.target.style.opacity = '1';
                    e.target.style.transform = 'translateY(0)';
                    obs.unobserve(e.target);
                }
            });
        }, { threshold: 0.07 });
        els.forEach(el => {
            if (!el.classList.contains('reveal-section')) {
                // .fade-in elements
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            }
            obs.observe(el);
        });
    }

    // ===== STAT COUNTER ENGINE =====
    function initStatCounters() {
        const els = document.querySelectorAll('[data-target]');
        if (!els.length) return;
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (!e.isIntersecting) return;
                const el = e.target;
                const target = parseInt(el.dataset.target);
                if (isNaN(target)) return;
                obs.unobserve(el);
                let start = 0;
                const dur = 1600;
                const t0 = performance.now();
                (function step(now) {
                    const p = Math.min((now - t0) / dur, 1);
                    const v = Math.floor((1 - Math.pow(1-p, 3)) * target);
                    el.textContent = v;
                    if (p < 1) requestAnimationFrame(step);
                    else el.textContent = target;
                })(t0);
            });
        }, { threshold: 0.4 });
        els.forEach(el => obs.observe(el));
    }

    // ===== CLICK SPARK ENGINE =====
    function initClickSparks() {
        document.addEventListener('click', function(e) {
            if (e.target.closest('a, button, input, textarea')) return;
            const colors = ['#8b5cf6','#06b6d4','#10b981','#f59e0b','#ec4899'];
            for (let i = 0; i < 7; i++) {
                const spark = document.createElement('div');
                const size = Math.random() * 7 + 4;
                const angle = (i / 7) * Math.PI * 2;
                const dist = Math.random() * 60 + 30;
                spark.style.cssText = [
                    'position:fixed',
                    'z-index:99999',
                    'border-radius:50%',
                    'pointer-events:none',
                    'width:' + size + 'px',
                    'height:' + size + 'px',
                    'left:' + (e.clientX - size/2) + 'px',
                    'top:' + (e.clientY - size/2) + 'px',
                    'background:' + colors[Math.floor(Math.random()*colors.length)],
                    'transition:all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    'opacity:0.9'
                ].join(';');
                document.body.appendChild(spark);
                requestAnimationFrame(() => {
                    spark.style.transform = 'translate(' + (Math.cos(angle)*dist) + 'px,' + (Math.sin(angle)*dist) + 'px) scale(0)';
                    spark.style.opacity = '0';
                });
                setTimeout(() => spark.remove(), 650);
            }
        });
    }

    // ===== MAGNETIC BUTTONS =====
    function initMagneticButtons() {
        document.querySelectorAll('.btn-primary, .nav-cta, .btn-send').forEach(btn => {
            btn.addEventListener('mousemove', function(e) {
                if (document.documentElement.getAttribute('data-interaction') !== 'magnetic') return;
                const rect = this.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                const dx = (e.clientX - cx) * 0.3;
                const dy = (e.clientY - cy) * 0.3;
                this.style.transform = 'translate(' + dx + 'px,' + dy + 'px) translateY(-2px)';
            });
            btn.addEventListener('mouseleave', function() {
                this.style.transform = '';
            });
        });
    }

    // ===== LIVE CLOCK ENGINE =====
    function initLiveClock() {
        function updateClocks() {
            try {
                const now = new Date().toLocaleTimeString('en-US', {
                    timeZone: 'Asia/Dhaka',
                    hour: '2-digit', minute: '2-digit', second: '2-digit',
                    hour12: true
                });
                document.querySelectorAll('.clock-time').forEach(el => { el.textContent = now; });
            } catch(e) {}
        }
        updateClocks();
        setInterval(updateClocks, 1000);
    }

    // ===== TILT / SPOTLIGHT on cards =====
    function initCardTilt() {
        document.querySelectorAll('.project-card, .feature-card, .research-card, .proj-card-v2, .philo-card').forEach(card => {
            card.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                const rx = (y - 0.5) * 10;
                const ry = (x - 0.5) * -10;
                this.style.transform = 'rotateX(' + rx + 'deg) rotateY(' + ry + 'deg) translateZ(8px)';
                this.style.transformStyle = 'preserve-3d';
            });
            card.addEventListener('mouseleave', function() {
                this.style.transform = '';
            });
        });
    }

    // ===== HAMBURGER MENU =====
    function initHamburger() {
        const ham = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');
        if (!ham || !navLinks) return;
        ham.addEventListener('click', () => {
            const open = ham.classList.toggle('active');
            navLinks.style.display = open ? 'flex' : '';
            if (open) {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '70px';
                navLinks.style.left = '0'; navLinks.style.right = '0';
                navLinks.style.background = 'rgba(10,10,15,0.98)';
                navLinks.style.padding = '20px';
                navLinks.style.zIndex = '999';
                navLinks.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
            }
        });
    }

    // ===== COMMAND PALETTE (Ctrl+K) =====
    function initCommandPalette() {
        document.addEventListener('keydown', e => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                // Check if CyberTerminalEngine terminal exists, open it
                const term = document.getElementById('cyber-terminal');
                if (term) {
                    term.style.display = term.style.display === 'none' ? 'flex' : 'none';
                    return;
                }
                // Simple fallback prompt
                const page = window.location.pathname;
                const cmds = [
                    { label: '🏠 Home', action: () => location.href = 'index.html' },
                    { label: '👤 About', action: () => location.href = 'about.html' },
                    { label: '🛠️ Projects', action: () => location.href = 'projects.html' },
                    { label: '📡 Contact', action: () => location.href = 'contact.html' },
                    { label: '🛰️ Research', action: () => { location.href = 'index.html#research'; } },
                    { label: '🚀 StudentOS (Live)', action: () => window.open('https://studentos-liart.vercel.app/','_blank') },
                    { label: '🤖 SkillMatch AI (Live)', action: () => window.open('https://skillmatchai-phi.vercel.app/','_blank') },
                ];
                // Create palette UI
                let existing = document.getElementById('cmd-palette-overlay');
                if (existing) { existing.remove(); return; }
                const overlay = document.createElement('div');
                overlay.id = 'cmd-palette-overlay';
                overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.6);backdrop-filter:blur(6px);z-index:99998;display:flex;align-items:flex-start;justify-content:center;padding-top:15vh';
                const panel = document.createElement('div');
                panel.style.cssText = 'background:#0f0f14;border:1px solid rgba(139,92,246,0.4);border-radius:16px;width:min(560px,90vw);overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,0.5)';
                const inp = document.createElement('input');
                inp.placeholder = 'Type a command...';
                inp.style.cssText = 'width:100%;background:transparent;border:none;border-bottom:1px solid rgba(255,255,255,0.08);padding:16px 20px;font-family:Inter,sans-serif;font-size:1rem;color:#fff;outline:none;box-sizing:border-box';
                const list = document.createElement('div');
                list.style.cssText = 'padding:8px;max-height:280px;overflow-y:auto';
                function renderCmds(filter) {
                    list.innerHTML = '';
                    cmds.filter(c => !filter || c.label.toLowerCase().includes(filter.toLowerCase())).forEach((cmd, i) => {
                        const item = document.createElement('div');
                        item.style.cssText = 'padding:12px 16px;border-radius:10px;cursor:pointer;font-size:0.9rem;color:rgba(255,255,255,0.8);transition:background 0.15s;display:flex;align-items:center;gap:10px';
                        item.textContent = cmd.label;
                        item.addEventListener('mouseenter', () => item.style.background = 'rgba(139,92,246,0.15)');
                        item.addEventListener('mouseleave', () => item.style.background = '');
                        item.addEventListener('click', () => { overlay.remove(); cmd.action(); });
                        list.appendChild(item);
                    });
                }
                renderCmds('');
                inp.addEventListener('input', () => renderCmds(inp.value));
                panel.appendChild(inp);
                panel.appendChild(list);
                overlay.appendChild(panel);
                document.body.appendChild(overlay);
                inp.focus();
                overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
            }
        });

        // Nav search btn
        document.querySelectorAll('.nav-search-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.dispatchEvent(new KeyboardEvent('keydown', { ctrlKey: true, key: 'k', bubbles: true }));
            });
        });
    }

    // ===== BOOT =====
    onReady(function() {
        initNavbarScroll();
        initScrollProgress();
        initScrollReveal();
        initStatCounters();
        initClickSparks();
        initMagneticButtons();
        initLiveClock();
        initCardTilt();
        initHamburger();
        initCommandPalette();
    });

})();
