(function spaceFlight() {
  "use strict";
  const canvas = document.querySelector("#sky"),
    ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) return;
  const root = document.documentElement;
  const fine = matchMedia("(pointer:fine) and (hover:hover)");
  const stacked = matchMedia("(max-width:700px),(max-aspect-ratio:4/5) and (max-width:1024px)");
  const trail = document.querySelector("#trail");
  const off = () => root.classList.contains("still");
  const clamp = (t) => Math.min(1, Math.max(0, t));
  const smooth = (t) => clamp(t) ** 2 * (3 - 2 * clamp(t));
  let seed = 91;
  function rand() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  let w,
    h,
    dpr,
    phone,
    stars,
    heroY,
    heroSize,
    lastTime = 0,
    frame = 0,
    travel = 0,
    target = 0;
  // The focal point trails the cursor very slightly. The canvas sleeps once it settles.
  const focus = { x: 0, y: 0, toX: 0, toY: 0, strength: 0, active: false };
  const viewer = document.querySelector("dialog");
  function follow(x, y) {
    if (!focus.active && !focus.strength) {
      focus.x = x;
      focus.y = y;
    }
    focus.active = true;
    focus.toX = x;
    focus.toY = y;
    wake();
  }
  function updateFocus(dt) {
    const amount = 1 - Math.exp(-dt / 80);
    const goal = focus.active ? 1 : 0;
    focus.strength += (goal - focus.strength) * (1 - Math.exp(-dt / (goal ? 115 : 180)));
    focus.x += (focus.toX - focus.x) * amount;
    focus.y += (focus.toY - focus.y) * amount;
    if (Math.abs(goal - focus.strength) < 0.005) focus.strength = goal;
    if (off()) focus.strength = 0;
    const delta = Math.hypot(focus.toX - focus.x, focus.toY - focus.y);
    if (delta < 0.35) {
      focus.x = focus.toX;
      focus.y = focus.toY;
    }
    return !off() && (goal !== focus.strength || (focus.active && delta >= 0.35));
  }
  function texture(src) {
    const i = new Image();
    i.onload = wake;
    i.src = "assets/" + src + ".webp";
    return i;
  }
  const sky = texture("sky"),
    saturn = texture("p0"),
    moon = texture("p2");
  function spark(c, x, y, r) {
    c.save();
    c.translate(x, y);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, r * 2.4);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.12, "#bdc4ff91");
    g.addColorStop(0.35, "#806dff38");
    g.addColorStop(1, "#8d76ff00");
    c.fillStyle = g;
    c.fillRect(-3 * r, -3 * r, 6 * r, 6 * r);
    c.fillStyle = "#f9f9ff";
    c.beginPath();
    c.moveTo(0, -r);
    for (let i = 0; i < 4; i++) {
      c.quadraticCurveTo(r * 0.07, -r * 0.07, r, 0);
      c.rotate(Math.PI / 2);
    }
    c.fill();
    c.restore();
  }
  // Cache a small spiral of point clouds for the deep field.
  function galaxy() {
    const g = document.createElement("canvas");
    g.width = g.height = 700;
    const c = g.getContext("2d");
    c.translate(350, 350);
    c.globalCompositeOperation = "lighter";
    for (let i = 0; i < 26000; i++) {
      const r = rand() ** 1.3 * 335;
      const theta =
        Math.log(r + 12) * 3.1 + ((i % 3) * Math.PI * 2) / 3 + (rand() + rand() - 1) * 0.84;
      const scatter = 20 + r * 0.14;
      const x = r * Math.cos(theta) + scatter * (rand() - 0.5),
        y = r * Math.sin(theta) + scatter * (rand() - 0.5);
      c.globalAlpha = (1 - r / 340) * rand() * 0.46;
      c.fillStyle = i % 5 ? "#8f98ff" : "#ffd4f1";
      c.fillRect(x, y, 1.7, 1.7);
    }
    const grad = c.createRadialGradient(0, 0, 0, 0, 0, 310);
    grad.addColorStop(0, "#ffedff");
    grad.addColorStop(0.1, "#dacfffaa");
    grad.addColorStop(0.38, "#8673ff44");
    grad.addColorStop(1, "#806dff00");
    c.globalAlpha = 1;
    c.fillStyle = grad;
    c.fillRect(-350, -350, 700, 700);
    return g;
  }
  const spiral = galaxy();
  function resize() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    phone = stacked.matches;
    dpr = Math.min(devicePixelRatio, phone ? 1.5 : 1.65, Math.sqrt(3700000 / (w * h)));
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const intro = document.querySelector(".intro");
    heroY = phone
      ? (intro.offsetTop + 70) * 0.5
      : document.querySelector("#home").offsetHeight * 0.49;
    heroSize = phone
      ? Math.min(w * 1.1, (intro.offsetTop - 74) * 1.92)
      : Math.min(w * 0.705, h * 1.35, 1190);
    seed = 118;
    stars = Array.from({ length: phone ? 650 : Math.min(3500, Math.floor((w * h) / 420)) }, () => ({
      x: (rand() - 0.5) * 1.65,
      y: (rand() - 0.5) * 1.65,
      z: rand(),
      r: 0.64 + rand() ** 4 * 1.22,
      alpha: 0.55 + rand() * 0.45,
    }));
    scroll();
    travel = target;
    wake();
  }
  function scroll() {
    target = Math.max(0, scrollY / h);
    wake();
  }
  function sprite(img, x, y, size, opacity) {
    if (opacity <= 0 || !img.naturalWidth) return;
    ctx.globalAlpha = opacity;
    ctx.drawImage(img, x - size / 2, y - size / 2, size, size);
    ctx.globalAlpha = 1;
  }
  function drawGalaxy(x, y, size, turn, alpha) {
    if (alpha <= 0) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(turn);
    ctx.scale(1, 0.42);
    ctx.globalAlpha = alpha;
    ctx.drawImage(spiral, -size / 2, -size / 2, size, size);
    ctx.restore();
  }
  function shoot(x, y, len) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.52);
    const grad = ctx.createLinearGradient(0, 0, len, 0);
    grad.addColorStop(0, "#d5ddffdd");
    grad.addColorStop(0.2, "#a7b5ff90");
    grad.addColorStop(1, "#8e90ff00");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, len, 1);
    spark(ctx, 0, 0, 3);
    ctx.restore();
  }
  function render() {
    const t = travel,
      fade = 1 - smooth(t * 1.3),
      staticMode = off();
    ctx.fillStyle = "#060816";
    ctx.fillRect(0, 0, w, h);
    if (sky.naturalWidth) {
      const scale = 1 + 0.21 * Math.sin(t * 0.6) ** 2;
      const sw = Math.max(w, h * 1.32) * scale,
        sh = h * scale;
      ctx.globalAlpha = 0.39 + (phone ? 0.24 : 0.61) * fade;
      ctx.drawImage(sky, -(sw - w) * (phone ? 0.69 : 0.65), -(sh - h) * 0.55, sw, sh);
      ctx.globalAlpha = 1;
    }
    const power = focus.strength;
    const mx = (focus.x / w - 0.5) * power * 2,
      my = (focus.y / h - 0.5) * power * 2;
    const influence = Math.min(138, w * 0.14);
    const nearby = [];
    // Perspective projection with a vanishing point and a cyclic depth buffer.
    const distance = staticMode ? 0 : t * 0.41;
    ctx.fillStyle = "#dadfff";
    for (const star of stars) {
      const z = (star.z - (distance % 1) + 1) % 1,
        near = 1 - z;
      const depth = 3 + 24 * near * near;
      let x = w * (0.5 + star.x / (0.22 + z)) - mx * depth,
        y = h * (0.5 + star.y / (0.22 + z)) - my * depth;
      if (x < 0 || x > w || y < 0 || y > h) continue;
      let pull = 0;
      if (power > 0) {
        const dx = focus.x - x,
          dy = focus.y - y;
        const r2 = dx * dx + dy * dy;
        if (r2 < influence * influence) {
          pull = power * (1 - r2 / (influence * influence)) ** 2;
          x += dx * pull * 0.35;
          y += dy * pull * 0.35;
        }
      }
      const size = star.r * (1.85 - z) + pull * 1.6;
      ctx.globalAlpha = clamp(
        (star.alpha * (0.45 + 0.54 * near) * (0.5 + 0.5 * fade) + pull * 0.78) *
          smooth(near * 6) *
          smooth(z * 12),
      );
      if (pull > 0.05 && ctx.globalAlpha > 0.19 && nearby.length < 9) nearby.push({ x, y, pull });
      if (size > 2.32) spark(ctx, x, y, size * 1.7);
      else ctx.fillRect(x, y, size, size);
    }
    ctx.globalAlpha = 1;
    // Draw a few local constellations behind the planet.
    if (nearby.length > 1) {
      ctx.save();
      ctx.strokeStyle = "#c0cbff";
      ctx.lineWidth = 0.85;
      for (let i = 0; i < nearby.length; i++) {
        const a = nearby[i];
        let range = 100,
          closest;
        for (let j = i + 1; j < nearby.length; j++) {
          const b = nearby[j],
            d = Math.hypot(b.x - a.x, b.y - a.y);
          if (d < range) {
            range = d;
            closest = b;
          }
        }
        if (!closest) continue;
        ctx.globalAlpha = 0.62 * Math.min(a.pull, closest.pull) * (1 - range / 100);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(closest.x, closest.y);
        ctx.stroke();
      }
      ctx.restore();
    }
    if (!staticMode) {
      for (let i = 0; i < 5; i++) {
        const z = (i * 0.2 + 0.93 - t * 0.085 + 1) % 1;
        const k = 1 - z;
        drawGalaxy(
          w * (0.5 + (i % 2 ? 1 : -1) * (0.13 + 0.42 * k)) - mx * (5 + 12 * k),
          h * (0.48 + Math.sin(i * 21) * 0.38) - my * (5 + 12 * k),
          w * (0.07 + k * 0.5),
          i - 0.55 + k * 0.7,
          (0.08 + 0.45 * (1 - fade)) * smooth(k * 7) * smooth(z * 9),
        );
      }
    }
    if (fade > 0) {
      const q = staticMode ? 0 : t;
      const cx = phone ? w * 0.5 : w * 0.5 + Math.min(w * 0.237, 380),
        cy = heroY;
      const size = heroSize * (1 + 0.48 * q);
      const px = cx + q * w * 0.15 - mx * 12,
        py = cy - (staticMode ? t : (phone ? 0.83 : 0.59) * q) * h - my * 9;
      ctx.globalAlpha = fade;
      if (!phone) {
        shoot(w * 0.46, h * 0.265 - q * h * 0.4, w * 0.096);
        shoot(w * 0.78, h * 0.837 - q * h * 0.4, w * 0.055);
        spark(ctx, w * 0.62, h * 0.18 - q * h * 0.4, 6);
        spark(ctx, w * 0.415, h * 0.72 - q * h * 0.6, 5);
        spark(ctx, w * 0.906, h * 0.58 - q * h * 0.58, 7);
        spark(ctx, w * 0.193, h * 0.142 - q * h * 0.4, 4);
        sprite(
          moon,
          px - size * 0.28 + mx * 6,
          py - size * 0.21 + my * 5,
          size * 0.051,
          fade * 0.93,
        );
        sprite(moon, px + size * 0.216 - mx * 10, py + size * 0.221 - my * 8, size * 0.076, fade);
      } else {
        spark(ctx, px - size * 0.28, py - size * 0.15, 6);
        spark(ctx, px + size * 0.35, py + size * 0.12, 5);
      }
      sprite(saturn, px, py, size, fade);
    }
    ctx.globalAlpha = 1;
  }
  function loop(time) {
    frame = 0;
    const dt = Math.min(60, time - lastTime || 16);
    lastTime = time;
    travel = off() ? target : travel + (target - travel) * (1 - Math.exp(-dt / 64));
    if (Math.abs(target - travel) < 0.00025) travel = target;
    const moving = updateFocus(dt);
    render();
    if (travel !== target || moving) wake();
  }
  function wake() {
    if (!frame) frame = requestAnimationFrame(loop);
  }
  addEventListener("scroll", scroll, { passive: true });
  addEventListener("resize", resize);
  addEventListener("motionchange", () => {
    clearCursor();
    wake();
  });
  // A native cursor remains available for touch, reduced motion, dialogs and keyboard use.
  const cursor = document.createElement("i");
  let lastX = 0,
    lastY = 0,
    lastTimeMoved = 0;
  const colors = ["#ffffff", "#bde5ff", "#e1c5ff"];
  function clearCursor() {
    root.classList.remove("custom");
    trail.replaceChildren();
    if (focus.active) {
      focus.active = false;
      wake();
    }
  }
  function sparkle(x, y) {
    const star = document.createElement("b");
    star.style.setProperty("--size", Math.random() * 7 + 8 + "px");
    star.style.color = colors[Math.floor(Math.random() * colors.length)];
    star.style.left = x + "px";
    star.style.top = y + "px";
    if (trail.childElementCount > 16) trail.lastElementChild.remove();
    cursor.after(star);
    const dx = Math.random() * 22 - 11,
      dy = 4 + Math.random() * 17;
    star.animate(
      [
        { opacity: 1, transform: "scale(1) rotate(0deg)" },
        { opacity: 0.85, transform: "scale(.78) rotate(18deg)", offset: 0.33 },
        { opacity: 0, transform: `translate(${dx}px,${dy}px) scale(.12) rotate(70deg)` },
      ],
      { duration: 510 + Math.random() * 155, fill: "forwards" },
    ).onfinish = () => star.remove();
  }
  addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse" || !fine.matches || off() || viewer.open) {
        clearCursor();
        return;
      }
      const x = e.clientX,
        y = e.clientY;
      follow(x, y);
      if (!cursor.isConnected || e.timeStamp - lastTimeMoved > 150) {
        trail.append(cursor);
        lastX = x;
        lastY = y;
        root.classList.add("custom");
      }
      lastTimeMoved = e.timeStamp;
      cursor.style.transform = `translate3d(${x}px,${y}px,0)`;
      // Fill the gaps between pointer events so fast movement still leaves a short trail.
      const dx = x - lastX,
        dy = y - lastY,
        length = Math.hypot(dx, dy);
      if (length < 16) return;
      const steps = Math.min(5, Math.floor(length / 16));
      for (let i = 0; i < steps; i++) {
        const t = i / steps;
        sparkle(lastX + dx * t + Math.random() * 6 - 3, lastY + dy * t + Math.random() * 6 - 3);
      }
      lastX = x;
      lastY = y;
    },
    { passive: true },
  );
  addEventListener("vieweropen", clearCursor);
  root.addEventListener("pointerleave", clearCursor);
  addEventListener("blur", clearCursor);
  addEventListener("keydown", clearCursor);
  fine.addEventListener("change", clearCursor);
  resize();
  document.fonts.ready.then(resize);
})();
