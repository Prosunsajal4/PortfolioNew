'use strict';

/* Generative Lab: flow field, strange attractor, personal universe.
   Everything is drawn live on one canvas. Heavy loops pause when the
   tab is hidden or reduced-motion is requested. */

(function () {
    const canvas = document.getElementById('lab-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    const BG = '#06060c';
    const PALETTES = {
        violet: ['#a78bfa', '#ec4899', '#7c3aed', '#f0abfc'],
        cyan: ['#22d3ee', '#0ea5e9', '#67e8f9', '#2dd4bf'],
        ember: ['#fb923c', '#f43f5e', '#facc15', '#fb7185'],
        mono: ['#e5e5e5', '#a3a3a3', '#ffffff', '#737373']
    };

    let mode = 'flow';
    let running = true;
    let raf = null;
    let W = 0;
    let H = 0;
    const mouse = { x: -9999, y: -9999, inside: false };
    const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function shouldAnimate() {
        const motion = document.documentElement.getAttribute('data-motion');
        return running && !document.hidden && !reduceMotion() && motion !== 'off' && motion !== 'reduced';
    }

    function fit() {
        const rect = canvas.getBoundingClientRect();
        W = Math.max(50, Math.round(rect.width));
        H = Math.max(50, Math.round(rect.height));
        canvas.width = Math.round(W * DPR);
        canvas.height = Math.round(H * DPR);
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
        if (mode === 'flow') clearFlow();
        if (mode === 'attractor') clearAttractor();
        if (mode === 'universe') drawUniverse(0);
    }

    function palette(pick) {
        const name = pick ? pick.value : 'violet';
        return PALETTES[name] || PALETTES.violet;
    }

    /* ---------------- Flow field ---------------- */
    const flow = {
        particles: [],
        seed: Math.random() * 100,
        count: window.innerWidth < 640 ? 700 : 1400,
        trail: 65,
        speed: 1,
        colors: PALETTES.violet
    };

    function respawnFlow(p) {
        p.x = Math.random() * W;
        p.y = Math.random() * H;
        p.px = p.x;
        p.py = p.y;
        p.life = 60 + Math.random() * 160;
        p.hue = Math.floor(Math.random() * flow.colors.length);
    }

    function initFlow() {
        flow.particles = [];
        for (let i = 0; i < flow.count; i++) {
            const p = {};
            respawnFlow(p);
            p.life = Math.random() * 200;
            flow.particles.push(p);
        }
    }

    function clearFlow() {
        ctx.fillStyle = BG;
        ctx.fillRect(0, 0, W, H);
    }

    function stepFlow(t) {
        const fade = Math.max(0.02, 0.98 - (flow.trail / 100) * 0.9);
        ctx.fillStyle = 'rgba(6,6,12,' + fade.toFixed(3) + ')';
        ctx.fillRect(0, 0, W, H);
        ctx.lineWidth = 1.1;
        const time = t * 0.00035;
        for (const p of flow.particles) {
            p.px = p.x;
            p.py = p.y;
            const angle = (Math.sin(p.x * 0.0016 + flow.seed + time) +
                Math.cos(p.y * 0.0019 - time * 0.8) +
                Math.sin((p.x + p.y) * 0.0007 + flow.seed * 2)) * Math.PI;
            p.x += Math.cos(angle) * 1.6 * flow.speed;
            p.y += Math.sin(angle) * 1.6 * flow.speed;

            if (mouse.inside) {
                const dx = p.x - mouse.x;
                const dy = p.y - mouse.y;
                const dist = Math.hypot(dx, dy);
                if (dist > 0.01 && dist < 130) {
                    const force = (130 - dist) / 130;
                    p.x += (dx / dist) * force * 2.4;
                    p.y += (dy / dist) * force * 2.4;
                }
            }

            ctx.strokeStyle = flow.colors[p.hue % flow.colors.length];
            ctx.beginPath();
            ctx.moveTo(p.px, p.py);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();

            p.life--;
            if (p.life <= 0 || p.x < -10 || p.x > W + 10 || p.y < -10 || p.y > H + 10) respawnFlow(p);
        }
    }

    /* ---------------- Strange attractor ---------------- */
    const attractor = {
        a: -1.4, b: 1.3, c: -1.0, d: 0.7,
        x: 0.1, y: 0.1,
        colors: PALETTES.violet
    };

    function clearAttractor() {
        ctx.fillStyle = BG;
        ctx.fillRect(0, 0, W, H);
        attractor.x = 0.1;
        attractor.y = 0.1;
    }

    function stepAttractor() {
        const scale = Math.min(W, H) * 0.32;
        const cx = W / 2;
        const cy = H / 2;
        ctx.globalCompositeOperation = 'lighter';
        const iterations = 9000;
        for (let i = 0; i < iterations; i++) {
            const nx = Math.sin(attractor.a * attractor.y) + attractor.c * Math.cos(attractor.a * attractor.x);
            const ny = Math.sin(attractor.b * attractor.x) + attractor.d * Math.cos(attractor.b * attractor.y);
            attractor.x = nx;
            attractor.y = ny;
            const px = cx + attractor.x * scale;
            const py = cy + attractor.y * scale;
            if (px < 0 || px >= W || py < 0 || py >= H) continue;
            ctx.fillStyle = attractor.colors[i % attractor.colors.length];
            ctx.globalAlpha = 0.05;
            ctx.fillRect(px, py, 1.3, 1.3);
        }
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';
    }

    /* ---------------- Personal universe ---------------- */
    const PLANETS = [
        { name: 'StudentOS', link: 'projects/studentos.html', color: '#a78bfa', radius: 118, speed: 0.050, size: 9, desc: 'My exam-season operating system — deadlines, goals and assignments in one calm workspace. 50+ students, 90% completion rate.' },
        { name: 'SkillMatch AI', link: 'projects/skillmatch.html', color: '#38bdf8', radius: 158, speed: 0.036, size: 8, desc: 'Skill-to-job matching with NLP and semantic similarity instead of keyword bingo.' },
        { name: 'FitFat', link: 'projects/fitfat.html', color: '#34d399', radius: 196, speed: 0.028, size: 8, desc: 'AI fitness coaching that adapts to your actual plan. 85+ active users, 2.5K+ workouts logged.' },
        { name: 'OnTrack', link: 'projects/ontrack.html', color: '#fbbf24', radius: 232, speed: 0.022, size: 7, desc: 'A task and habit tracker built around one question: what is the next right action?' },
        { name: 'CubeSat Research', link: 'about.html#cubesat', color: '#22d3ee', radius: 268, speed: 0.017, size: 10, desc: 'My B.Sc. thesis: power budget analysis of a 1U CubeSat at 540 km LEO — solar generation, eclipse cycles and battery margins.' },
        { name: 'Notes & Writing', link: 'blog.html', color: '#f472b6', radius: 302, speed: 0.013, size: 7, desc: 'Short, practical notes on APIs, AI features, CubeSat power and performance.' },
        { name: 'GitHub', link: 'https://github.com/Prosunsajal4', color: '#e5e5e5', radius: 336, speed: 0.01, size: 8, desc: '97+ public repositories — the raw material behind everything above.' }
    ];
    const SKILLS = ['React', 'Next.js', 'Node.js', 'MongoDB', 'TypeScript', 'Python', 'TensorFlow', 'OpenCV', 'MATLAB', 'GraphQL', 'Docker', 'Linux'];
    const universe = {
        camX: 0, camY: 0, zoom: 1,
        angles: PLANETS.map((p, i) => (i * 0.9) % (Math.PI * 2)),
        stars: [],
        selected: -1,
        t: 0
    };
    for (let i = 0; i < 160; i++) {
        universe.stars.push({
            x: (Math.random() - 0.5) * 1400,
            y: (Math.random() - 0.5) * 1400,
            r: Math.random() * 1.4 + 0.3,
            tw: Math.random() * Math.PI * 2
        });
    }
    const skillStars = SKILLS.map((name, i) => {
        const angle = (i / SKILLS.length) * Math.PI * 2 + 0.4;
        const radius = 390 + (i % 3) * 45;
        return { name, x: Math.cos(angle) * radius, y: Math.sin(angle) * radius };
    });

    function planetPos(i) {
        const p = PLANETS[i];
        const a = universe.angles[i];
        return { x: Math.cos(a) * p.radius, y: Math.sin(a) * p.radius * 0.92 };
    }

    function drawUniverse(dt) {
        universe.t += dt;
        if (shouldAnimate()) {
            for (let i = 0; i < PLANETS.length; i++) universe.angles[i] += PLANETS[i].speed * dt * 0.016;
        }
        ctx.fillStyle = BG;
        ctx.fillRect(0, 0, W, H);
        ctx.save();
        ctx.translate(W / 2 + universe.camX, H / 2 + universe.camY);
        ctx.scale(universe.zoom, universe.zoom);

        for (const s of universe.stars) {
            const tw = 0.35 + Math.abs(Math.sin(universe.t * 0.001 + s.tw)) * 0.65;
            ctx.fillStyle = 'rgba(226,232,255,' + (tw * 0.7).toFixed(2) + ')';
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.font = '11px Inter, sans-serif';
        ctx.textAlign = 'center';
        for (const s of skillStars) {
            ctx.fillStyle = 'rgba(251,191,36,0.9)';
            ctx.beginPath();
            ctx.arc(s.x, s.y, 2.2, 0, Math.PI * 2);
            ctx.fill();
            if (universe.zoom >= 0.75) {
                ctx.fillStyle = 'rgba(226,232,255,0.55)';
                ctx.fillText(s.name, s.x, s.y - 8);
            }
        }

        ctx.strokeStyle = 'rgba(148,163,255,0.14)';
        ctx.lineWidth = 1;
        for (const p of PLANETS) {
            ctx.beginPath();
            ctx.ellipse(0, 0, p.radius, p.radius * 0.92, 0, 0, Math.PI * 2);
            ctx.stroke();
        }

        const core = ctx.createRadialGradient(0, 0, 0, 0, 0, 46);
        core.addColorStop(0, 'rgba(255,255,255,0.95)');
        core.addColorStop(0.25, 'rgba(167,139,250,0.85)');
        core.addColorStop(1, 'rgba(124,58,237,0)');
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.arc(0, 0, 46, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '700 13px Inter, sans-serif';
        ctx.fillText('Prosun', 0, 4);

        for (let i = 0; i < PLANETS.length; i++) {
            const p = PLANETS[i];
            const pos = planetPos(i);
            const glow = ctx.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, p.size * 3.2);
            glow.addColorStop(0, p.color);
            glow.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, p.size * 3.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(pos.x, pos.y, p.size, 0, Math.PI * 2);
            ctx.fill();

            if (universe.selected === i) {
                ctx.strokeStyle = 'rgba(255,255,255,0.85)';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.arc(pos.x, pos.y, p.size + 7, 0, Math.PI * 2);
                ctx.stroke();
            }
            ctx.fillStyle = 'rgba(226,232,255,0.8)';
            ctx.font = '11px Inter, sans-serif';
            ctx.fillText(p.name, pos.x, pos.y - p.size - 8);
        }
        ctx.restore();
    }

    function selectPlanet(i) {
        universe.selected = i;
        const info = document.getElementById('universe-info');
        const title = document.getElementById('universe-info-title');
        const text = document.getElementById('universe-info-text');
        const link = document.getElementById('universe-info-link');
        if (!info || i < 0) return;
        const p = PLANETS[i];
        title.textContent = p.name;
        text.textContent = p.desc;
        link.href = p.link;
        link.textContent = p.link.startsWith('http') ? 'Open GitHub →' : 'Explore →';
        if (p.link.startsWith('http')) link.target = '_blank'; else link.target = '_self';
        info.hidden = false;
        document.querySelectorAll('.lab-planet-btn').forEach((btn, j) => btn.classList.toggle('active', j === i));
    }

    /* ---------------- Main loop ---------------- */
    function frame(t) {
        raf = requestAnimationFrame(frame);
        if (!shouldAnimate()) return;
        if (mode === 'flow') stepFlow(t);
        else if (mode === 'attractor') stepAttractor();
        else drawUniverse(16);
    }

    function startLoop() {
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(frame);
    }

    function drawOnce() {
        if (mode === 'flow') { clearFlow(); initFlow(); stepFlow(performance.now() + 4000); }
        else if (mode === 'attractor') { clearAttractor(); for (let i = 0; i < 14; i++) stepAttractor(); }
        else drawUniverse(0);
    }

    /* Paint initial content immediately so the canvas is never blank
       while the animation loop warms up (slow devices, throttled rAF). */
    function warmUp() {
        if (mode === 'flow') {
            const base = performance.now();
            for (let i = 0; i < 40; i++) stepFlow(base + i * 16);
        } else if (mode === 'attractor') {
            for (let i = 0; i < 24; i++) stepAttractor();
        }
    }

    /* ---------------- Pointer: flow mouse + universe camera ---------------- */
    const pointers = new Map();
    let lastPinch = 0;
    let drag = null;

    function canvasPos(e) {
        const rect = canvas.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
    }

    canvas.addEventListener('pointermove', (e) => {
        const pos = canvasPos(e);
        if (mode === 'flow') {
            mouse.x = pos.x;
            mouse.y = pos.y;
            mouse.inside = true;
        }
        if (mode !== 'universe') return;
        pointers.set(e.pointerId, pos);
        if (pointers.size === 2) {
            const pts = [...pointers.values()];
            const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
            if (lastPinch > 0) {
                universe.zoom = Math.max(0.45, Math.min(2.4, universe.zoom * (dist / lastPinch)));
            }
            lastPinch = dist;
            return;
        }
        if (drag) {
            universe.camX += pos.x - drag.x;
            universe.camY += pos.y - drag.y;
            drag.moved = true;
            drag.x = pos.x;
            drag.y = pos.y;
        }
    });

    canvas.addEventListener('pointerdown', (e) => {
        const pos = canvasPos(e);
        pointers.set(e.pointerId, pos);
        canvas.setPointerCapture(e.pointerId);
        if (mode === 'universe') drag = { x: pos.x, y: pos.y, moved: false, startX: pos.x, startY: pos.y };
    });

    canvas.addEventListener('pointerup', (e) => {
        pointers.delete(e.pointerId);
        if (pointers.size < 2) lastPinch = 0;
        if (mode === 'universe' && drag) {
            const pos = canvasPos(e);
            const movedDist = Math.hypot(pos.x - drag.startX, pos.y - drag.startY);
            if (!drag.moved && movedDist < 6) {
                const wx = (pos.x - W / 2 - universe.camX) / universe.zoom;
                const wy = (pos.y - H / 2 - universe.camY) / universe.zoom;
                let best = -1;
                let bestDist = Infinity;
                for (let i = 0; i < PLANETS.length; i++) {
                    const pp = planetPos(i);
                    const d = Math.hypot(pp.x - wx, pp.y - wy);
                    if (d < bestDist) { bestDist = d; best = i; }
                }
                if (best >= 0 && bestDist < Math.max(PLANETS[best].size + 12, 22 / universe.zoom)) selectPlanet(best);
            }
            drag = null;
        }
    });

    canvas.addEventListener('pointercancel', (e) => {
        pointers.delete(e.pointerId);
        if (pointers.size < 2) lastPinch = 0;
        drag = null;
    });

    canvas.addEventListener('pointerleave', () => { mouse.inside = false; });
    canvas.addEventListener('wheel', (e) => {
        if (mode !== 'universe') return;
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.08 : 0.92;
        universe.zoom = Math.max(0.45, Math.min(2.4, universe.zoom * factor));
    }, { passive: false });

    canvas.addEventListener('keydown', (e) => {
        if (mode !== 'universe') return;
        const step = 40;
        if (e.key === 'ArrowLeft') universe.camX += step;
        else if (e.key === 'ArrowRight') universe.camX -= step;
        else if (e.key === 'ArrowUp') universe.camY += step;
        else if (e.key === 'ArrowDown') universe.camY -= step;
        else if (e.key === '+' || e.key === '=') universe.zoom = Math.min(2.4, universe.zoom * 1.12);
        else if (e.key === '-') universe.zoom = Math.max(0.45, universe.zoom * 0.9);
        else return;
        e.preventDefault();
    });

    /* ---------------- UI wiring ---------------- */
    const tabs = document.querySelectorAll('.lab-tab');
    const panels = document.querySelectorAll('[data-panel]');
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            mode = tab.dataset.labMode;
            tabs.forEach(t => t.setAttribute('aria-pressed', String(t === tab)));
            panels.forEach(p => { p.hidden = p.dataset.panel !== mode; });
            document.getElementById('universe-list').style.display = mode === 'universe' ? '' : 'none';
            if (mode !== 'universe') document.getElementById('universe-info').hidden = true;
            fit();
            initFlow();
            warmUp();
            if (!shouldAnimate()) drawOnce();
        });
    });

    function syncLabels() {
        const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        set('flow-particles-val', document.getElementById('flow-particles').value);
        set('flow-trail-val', document.getElementById('flow-trail').value);
        set('flow-speed-val', document.getElementById('flow-speed').value + '×');
        set('att-a-val', Number(document.getElementById('att-a').value).toFixed(2));
        set('att-b-val', Number(document.getElementById('att-b').value).toFixed(2));
        set('att-c-val', Number(document.getElementById('att-c').value).toFixed(2));
        set('att-d-val', Number(document.getElementById('att-d').value).toFixed(2));
    }
    syncLabels();

    document.getElementById('flow-particles').addEventListener('input', (e) => {
        flow.count = Number(e.target.value);
        initFlow();
        syncLabels();
    });
    document.getElementById('flow-trail').addEventListener('input', () => syncLabels());
    document.getElementById('flow-speed').addEventListener('input', (e) => {
        flow.speed = Number(e.target.value);
        syncLabels();
    });
    document.getElementById('flow-random').addEventListener('click', () => {
        flow.seed = Math.random() * 100;
        clearFlow();
        initFlow();
    });

    const attSliders = ['att-a', 'att-b', 'att-c', 'att-d'];
    attSliders.forEach(id => {
        document.getElementById(id).addEventListener('input', () => {
            attractor.a = Number(document.getElementById('att-a').value);
            attractor.b = Number(document.getElementById('att-b').value);
            attractor.c = Number(document.getElementById('att-c').value);
            attractor.d = Number(document.getElementById('att-d').value);
            syncLabels();
            clearAttractor();
        });
    });
    document.getElementById('att-random').addEventListener('click', () => {
        const rnd = (lo, hi) => lo + Math.random() * (hi - lo);
        attractor.a = rnd(-1.8, -1.2);
        attractor.b = rnd(1.1, 1.6);
        attractor.c = rnd(-1.1, -0.7);
        attractor.d = rnd(0.5, 0.9);
        document.getElementById('att-a').value = attractor.a;
        document.getElementById('att-b').value = attractor.b;
        document.getElementById('att-c').value = attractor.c;
        document.getElementById('att-d').value = attractor.d;
        syncLabels();
        clearAttractor();
    });
    document.getElementById('att-clear').addEventListener('click', clearAttractor);

    document.querySelectorAll('.lab-palette').forEach(select => {
        select.addEventListener('change', () => {
            document.querySelectorAll('.lab-palette').forEach(other => { other.value = select.value; });
            flow.colors = palette(select);
            attractor.colors = palette(select);
            if (mode === 'flow') clearFlow();
            if (mode === 'attractor') clearAttractor();
        });
    });

    document.querySelectorAll('.lab-pause').forEach(btn => {
        btn.addEventListener('click', () => {
            running = !running;
            document.querySelectorAll('.lab-pause').forEach(b => {
                b.textContent = running ? '⏸ Pause' : '▶ Resume';
            });
            if (!running) drawOnce();
        });
    });

    document.querySelectorAll('.lab-save').forEach(btn => {
        btn.addEventListener('click', () => {
            canvas.toBlob(blob => {
                if (!blob) return;
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'generative-lab-' + mode + '.png';
                document.body.appendChild(a);
                a.click();
                a.remove();
                window.setTimeout(() => URL.revokeObjectURL(url), 1500);
            }, 'image/png');
        });
    });

    document.getElementById('universe-reset').addEventListener('click', () => {
        universe.camX = 0;
        universe.camY = 0;
        universe.zoom = 1;
    });

    const listEl = document.getElementById('universe-list');
    listEl.style.display = 'none';
    PLANETS.forEach((p, i) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'lab-planet-btn';
        btn.textContent = p.name;
        btn.addEventListener('click', () => selectPlanet(i));
        listEl.appendChild(btn);
    });

    window.addEventListener('resize', fit);
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && !shouldAnimate()) drawOnce();
    });

    fit();
    initFlow();
    warmUp();
    if (shouldAnimate()) startLoop(); else drawOnce();
})();
