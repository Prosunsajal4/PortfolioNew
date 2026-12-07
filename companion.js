'use strict';

/* Living companion: a small abstract organism that lives in the corner
   of every page. It leans toward the cursor, follows scrolling, changes
   colour by section, startles on clicks, and sleeps when you're away.
   It respects reduced-motion (never appears) and pauses when hidden. */

(function () {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try { if (localStorage.getItem('pm_companion') === '0') return; } catch (e) {}

    const SIZE = 96;
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);

    const wrap = document.createElement('div');
    wrap.className = 'dx-companion';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.style.cssText = 'position:fixed;left:14px;bottom:14px;width:' + SIZE + 'px;height:' + SIZE + 'px;z-index:9990;pointer-events:none';

    const canvas = document.createElement('canvas');
    canvas.width = Math.round(SIZE * DPR);
    canvas.height = Math.round(SIZE * DPR);
    canvas.style.cssText = 'width:' + SIZE + 'px;height:' + SIZE + 'px;display:block';
    wrap.appendChild(canvas);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = '×';
    closeBtn.setAttribute('aria-label', 'Hide the companion');
    closeBtn.style.cssText = 'position:absolute;top:-6px;right:-6px;width:22px;height:22px;border-radius:50%;border:1px solid rgba(255,255,255,0.18);background:rgba(10,10,16,0.8);color:#e5e5e5;font-size:14px;line-height:1;cursor:pointer;pointer-events:auto;padding:0';
    closeBtn.addEventListener('click', () => {
        try { localStorage.setItem('pm_companion', '0'); } catch (e) {}
        wrap.remove();
        stopLoop();
    });
    wrap.appendChild(closeBtn);
    document.body.appendChild(wrap);

    const ctx = canvas.getContext('2d');
    ctx.scale(DPR, DPR);

    const state = {
        x: SIZE / 2,
        y: SIZE / 2,
        vx: 0,
        vy: 0,
        mouseX: -9999,
        mouseY: -9999,
        lastActive: Date.now(),
        blinkAt: Date.now() + 2400,
        blinkUntil: 0,
        startle: 0,
        pulse: 0,
        scrollLean: 0,
        lastScrollY: window.scrollY,
        asleep: false,
        color: [167, 139, 250],
        targetColor: [167, 139, 250]
    };

    function accentRGB() {
        const hex = (getComputedStyle(document.documentElement).getPropertyValue('--accent') || '').trim().replace('#', '');
        if (hex.length !== 6) return [167, 139, 250];
        return [0, 2, 4].map(i => parseInt(hex.substr(i, 2), 16));
    }

    function sectionColor(el) {
        const marker = ((el && (el.id || '') + ' ' + (el.className || '')) || '').toLowerCase();
        if (marker.includes('project')) return [167, 139, 250];
        if (marker.includes('research') || marker.includes('about')) return [56, 189, 248];
        if (marker.includes('tech') || marker.includes('skill')) return [52, 211, 153];
        if (marker.includes('contact')) return [249, 115, 140];
        return accentRGB();
    }

    const observer = ('IntersectionObserver' in window) ? new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) state.targetColor = sectionColor(entry.target);
        });
    }, { threshold: 0.25 }) : null;
    if (observer) {
        document.querySelectorAll('section, footer').forEach(el => observer.observe(el));
    }

    function wake() {
        state.lastActive = Date.now();
        state.asleep = false;
    }

    window.addEventListener('pointermove', (e) => {
        state.mouseX = e.clientX;
        state.mouseY = e.clientY;
        wake();
    }, { passive: true });
    window.addEventListener('pointerdown', () => {
        wake();
        state.startle = 1;
        state.pulse = 1;
    }, { passive: true });
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        state.scrollLean = Math.max(-1, Math.min(1, (y - state.lastScrollY) / 60));
        state.lastScrollY = y;
        wake();
    }, { passive: true });

    let raf = null;

    function motionBlocked() {
        const m = document.documentElement.getAttribute('data-motion');
        return m === 'off' || m === 'reduced';
    }

    function frame(t) {
        raf = requestAnimationFrame(frame);
        if (document.hidden || motionBlocked()) return;

        const now = Date.now();
        state.asleep = now - state.lastActive > 9000;

        // Colour easing toward the current section's tint
        for (let i = 0; i < 3; i++) {
            state.color[i] += (state.targetColor[i] - state.color[i]) * 0.04;
        }

        // Drift toward a point biased by the cursor, then wander gently
        const cx = SIZE / 2;
        const cy = SIZE / 2;
        const rect = wrap.getBoundingClientRect();
        const ex = rect.left + cx;
        const ey = rect.top + cy;
        let tx = cx;
        let ty = cy;
        const dx = state.mouseX - ex;
        const dy = state.mouseY - ey;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < 700) {
            const pull = Math.min(26, dist * 0.05);
            tx += (dx / dist) * pull;
            ty += (dy / dist) * pull * 0.7;
        }
        const wanderX = state.asleep ? Math.sin(t * 0.0003) * 3 : Math.sin(t * 0.0009) * 5;
        const wanderY = state.asleep ? Math.cos(t * 0.00023) * 2 : Math.cos(t * 0.0007) * 4;
        tx += wanderX;
        ty += wanderY + state.scrollLean * 6;
        state.x += (tx - state.x) * 0.045;
        state.y += (ty - state.y) * 0.045;
        state.startle *= 0.92;
        state.pulse *= 0.94;

        ctx.clearRect(0, 0, SIZE, SIZE);
        const [r, g, b] = state.color.map(v => Math.round(v));
        const alpha = state.asleep ? 0.45 : 0.92;
        const breathe = state.asleep ? 1 + Math.sin(t * 0.0006) * 0.04 : 1 + Math.sin(t * 0.0022) * 0.045;

        // Startle ring
        if (state.pulse > 0.03) {
            ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (state.pulse * 0.7).toFixed(2) + ')';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.arc(state.x, state.y, 26 + (1 - state.pulse) * 34, 0, Math.PI * 2);
            ctx.stroke();
        }

        // Morphing body
        const originAngle = t * 0.0004;
        ctx.beginPath();
        for (let i = 0; i <= 40; i++) {
            const a = (i / 40) * Math.PI * 2;
            const wobble = 1 +
                Math.sin(a * 3 + originAngle * 3) * 0.07 +
                Math.sin(a * 5 - originAngle * 5) * 0.045 +
                state.startle * Math.sin(a * 2 + originAngle * 8) * 0.06;
            const radius = 24 * breathe * wobble;
            const px = state.x + Math.cos(a) * radius;
            const py = state.y + Math.sin(a) * radius;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        const grad = ctx.createRadialGradient(state.x - 6, state.y - 8, 2, state.x, state.y, 34);
        grad.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.38 * alpha).toFixed(2) + ')');
        grad.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',' + (0.06 * alpha).toFixed(2) + ')');
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = 'rgba(' + r + ',' + g + ',' + b + ',' + (0.45 * alpha).toFixed(2) + ')';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        // Orbiting spark
        const oa = t * 0.0016;
        const ox = state.x + Math.cos(oa) * 36;
        const oy = state.y + Math.sin(oa) * 30;
        ctx.fillStyle = 'rgba(255,255,255,' + (0.85 * alpha).toFixed(2) + ')';
        ctx.beginPath();
        ctx.arc(ox, oy, 1.8, 0, Math.PI * 2);
        ctx.fill();

        // Eyes look toward the cursor; blink periodically (or while asleep)
        if (now > state.blinkAt && !state.asleep) {
            state.blinkUntil = now + 140;
            state.blinkAt = now + 2400 + Math.random() * 2200;
        }
        const blinking = state.asleep || now < state.blinkUntil;
        const lookX = dist > 1 ? (dx / dist) * 3 : 0;
        const lookY = dist > 1 ? (dy / dist) * 3 : 0;
        const eyeY = state.y - 3;
        ctx.fillStyle = 'rgba(255,255,255,' + (0.9 * alpha).toFixed(2) + ')';
        [-8, 8].forEach(offset => {
            ctx.beginPath();
            ctx.ellipse(state.x + offset, eyeY, 4.2, blinking ? 0.7 : 4.2, 0, 0, Math.PI * 2);
            ctx.fill();
            if (!blinking) {
                ctx.fillStyle = 'rgba(8,8,14,' + (0.9 * alpha).toFixed(2) + ')';
                ctx.beginPath();
                ctx.arc(state.x + offset + lookX, eyeY + lookY, 1.9, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = 'rgba(255,255,255,' + (0.9 * alpha).toFixed(2) + ')';
            }
        });
    }

    function startLoop() {
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(frame);
    }
    function stopLoop() {
        if (raf) cancelAnimationFrame(raf);
        raf = null;
    }

    // If the user picks reduced/off motion in the studio, go dormant.
    const motionWatcher = window.setInterval(() => {
        if (!document.body.contains(wrap)) {
            window.clearInterval(motionWatcher);
            return;
        }
        if (motionBlocked()) {
            wrap.style.opacity = '0.25';
            stopLoop();
        } else {
            wrap.style.opacity = '1';
            if (!raf) startLoop();
        }
    }, 1200);

    startLoop();
})();
