(() => {
  const panel = document.querySelector('.aura-banner');
  const canvas = panel?.querySelector('canvas');
  const context = canvas?.getContext('2d', { alpha: false });
  if (!context) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let visible = false;
  let width = 1;
  let height = 1;
  let ratio = 1;
  let frame = 0;
  let lastPaint = 0;
  let started = 0;
  let motion = 0;
  let backdrop;
  function line(paint, points, color, thickness = 1) {
    paint.beginPath();
    for (const [x, y] of points) paint.lineTo(x, y);
    paint.strokeStyle = color;
    paint.lineWidth = thickness;
    paint.stroke();
  }

  function grid(paint, w, h, split) {
    paint.save();
    paint.beginPath();
    paint.rect(0, 0, split, h);
    paint.clip();
    for (let x = 23; x < split; x += 18) line(paint, [[x, 0], [x, h]], '#6a526326', .65);
    for (let y = 18; y < h; y += 18) line(paint, [[0, y], [split, y]], '#6a526326', .65);
    const margin = 27;
    line(paint, [[margin, 36], [margin, h - 33], [split - 24, h - 33]], '#6e4e656e');
    for (let y = 52; y < h - 26; y += 12) {
      line(paint, [[margin, y], [margin + (y % 36 === 16 ? 8 : 4), y]], '#694d5c84', .65);
    }
    for (let y = 60; y < 124; y += 18) {
      line(paint, [[margin + 17, y], [margin + 51 + (y % 7) * 3, y]], '#714e698e', 1);
    }
    for (const y of [h * .23, h * .72]) {
      const points = Array.from({length: 41}, (_, i) => {
        const x = w * (.03 + .61 * i / 40);
        return [x, y + 39 * Math.sin(i * .115 + y / 200)];
      });
      line(paint, points, '#77547050', 1);
    }
    paint.restore();
  }

  function contour(paint, x, y, scale) {
    paint.save();
    paint.translate(x, y);
    for (let band = 0; band < 30; band++) {
      const radius = scale * (.16 + band * .034);
      const points = [];
      for (let i = 0; i <= 156; i++) {
        const a = i / 156 * Math.PI * 2;
        const r = radius * (1 + .15 * Math.sin(3 * a + .12 * band) + .09 * Math.cos(5 * a - .08 * band));
        points.push([Math.cos(a) * r, Math.sin(a) * r * .74]);
      }
      line(paint, points, band % 5 ? '#ead7fb44' : '#f5e9f895', band % 5 ? .64 : 1.05);
    }
    paint.restore();
  }

  function grain(paint, w, h, tile) {
    const texture = document.createElement('canvas');
    texture.width = 137;
    texture.height = 131;
    const ink = texture.getContext('2d');
    const pixels = ink.createImageData(texture.width, texture.height);
    let seed = 197;
    for (let i = 0; i < pixels.data.length; i += 4) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const bright = Boolean(seed & 128);
      pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = bright ? 255 : 22;
      pixels.data[i + 3] = (seed >>> 24) % 42;
    }
    ink.putImageData(pixels, 0, 0);
    paint.fillStyle = paint.createPattern(texture, 'repeat');
    paint.fillRect(0, 0, w, h);
    if (tile) return context.createPattern(texture, 'repeat');
  }

  let inkGrain;

  function drawBackdrop() {
    const surface = document.createElement('canvas');
    surface.width = canvas.width;
    surface.height = canvas.height;
    const paint = surface.getContext('2d');
    const scale = ratio * height / 500;
    paint.scale(scale, scale);
    const w = width / height * 500;
    const split = w * .70;
    const paper = paint.createLinearGradient(0, 0, split, 500);
    paper.addColorStop(0, '#eadfcf');
    paper.addColorStop(.64, '#f4e9d7');
    paper.addColorStop(1, '#ddc9b7');
    paint.fillStyle = paper;
    paint.fillRect(0, 0, w, 500);
    grid(paint, w, 500, split);

    const dusk = paint.createLinearGradient(split, 500, w, 0);
    dusk.addColorStop(0, '#21182b');
    dusk.addColorStop(.53, '#382547');
    dusk.addColorStop(1, '#573954');
    paint.fillStyle = dusk;
    paint.fillRect(split, 0, w - split, 500);
    paint.save();
    paint.beginPath();
    paint.rect(split, 0, w - split, 500);
    paint.clip();
    paint.rotate(-.10);
    contour(paint, w * .88, 309, 252);
    contour(paint, w * .97, 82, 108);
    paint.restore();
    line(paint, [[split, 0], [split, 500]], '#442e4f');
    line(paint, [[split + 10, 35], [split + 10, 465]], '#c2a2ba88', .8);
    inkGrain = grain(paint, w, 500, true);
    return surface;
  }

  function sheet(w, layer) {
    const mobile = w < 820;
    const opening = Math.sin(motion * Math.PI);
    const shift = opening * Math.cos(layer * .28);
    const pageWidth = Math.min(w * .57, 550);
    const pageHeight = mobile ? 224 : 248;
    const left = w * (mobile ? .13 : .23) + layer * (9 + opening * 6);
    const top = (mobile ? 152 : 132) + layer * (7 + opening * 5);
    const project = (u, v) => [
      left + u * pageWidth + v * (65 - layer * 4) + Math.sin(Math.PI * v) * 11,
      top + v * pageHeight - u * (75 - layer * 4) -
        Math.sin(Math.PI * u) * (24 + shift * (26 + layer * 3.2)) * (1 - v * .79)
    ];
    const edge = (v, reversed = false) => Array.from({length: 49}, (_, i) => project((reversed ? 48 - i : i) / 48, v));
    const outline = [...edge(0), ...edge(1, true)];
    const surface = context.createLinearGradient(left, 80, left + pageWidth * .6, 415);
    surface.addColorStop(0, layer === 0 ? '#f7efdf' : '#c5aabb');
    surface.addColorStop(.54, layer === 0 ? '#eee0d5' : '#d4b9c1');
    surface.addColorStop(1, layer === 0 ? '#d2b7bd' : '#94758f');

    context.beginPath();
    for (const [x, y] of outline) context.lineTo(x, y);
    context.closePath();
    context.shadowColor = '#26182a63';
    context.shadowBlur = layer === 0 ? 18 : 7;
    context.shadowOffsetY = layer === 0 ? 10 : 4;
    context.fillStyle = surface;
    context.fill();
    context.shadowColor = '#0000';
    context.shadowBlur = 0;
    context.shadowOffsetY = 0;
    context.strokeStyle = layer === 0 ? '#654957c9' : '#4e344ee0';
    context.lineWidth = .92;
    context.stroke();

    if (layer) {
      line(context, edge(.973), '#6a4c645b', .6);
      return;
    }

    context.save();
    context.clip();
    context.globalAlpha = .35;
    context.fillStyle = inkGrain;
    context.fillRect(left - 5, top - 115, pageWidth + 80, pageHeight + 135);
    context.restore();
    for (let v = .075; v < .96; v += .036) line(context, edge(v), '#6f536227', .65);
    for (let u = .065; u < .98; u += .035) line(context, [project(u, .08), project(u, .92)], '#77566321', .6);
    line(context, [project(.10, .13), project(.10, .89), project(.93, .89)], '#714b609b', .9);
    for (let u = .11; u < .94; u += .025) {
      line(context, [project(u, .89), project(u, .91)], '#714a6070', .66);
    }

    const stroke = (x, y, x2, y2, color, size) => line(context, [project(x, y), project(x2, y2)], color, size);
    stroke(.145, .22, .44, .22, '#4a2c47', 3);
    stroke(.145, .265, .335, .265, '#714b63', 1.3);
    for (let row = 0; row < 10; row++) {
      const y = .40 + row * .034;
      const end = .425 + .065 * Math.sin(row * 2.4);
      stroke(.148, y, end, y, '#795264ae', .86);
      if (row % 3 === 0) stroke(end + .015, y, .48, y, '#9a6e7e75', .66);
    }
    for (let band = 0; band < 17; band++) {
      const points = [];
      for (let k = 0; k <= 63; k++) {
        const fraction = k / 63;
        const u = .52 + .38 * fraction;
        const v = .29 + band * .029 + .087 * Math.sin(fraction * 7.8 + band * .17) +
          .05 * Math.sin(fraction * 13 - .2 * band);
        points.push(project(u, v));
      }
      line(context, points, band % 4 ? '#925e75ab' : '#583654db', band % 4 ? .74 : 1.12);
    }
    for (const [u, v] of [[.64, .46], [.79, .61], [.886, .39]]) {
      stroke(u - .013, v, u + .013, v, '#48243e', 1.1);
      stroke(u, v - .023, u, v + .023, '#48243e', 1.1);
    }
  }

  function draw() {
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.drawImage(backdrop, 0, 0);
    const scale = ratio * height / 500;
    context.setTransform(scale, 0, 0, scale, 0, 0);
    const w = width / height * 500;
    for (let layer = 5; layer >= 0; layer--) sheet(w, layer);
  }

  function resize() {
    const bounds = panel.getBoundingClientRect();
    width = Math.max(1, bounds.width);
    height = Math.max(1, bounds.height);
    ratio = Math.min(devicePixelRatio || 1, 1.65);
    canvas.width = Math.ceil(width * ratio);
    canvas.height = Math.ceil(height * ratio);
    backdrop = drawBackdrop();
    draw();
  }

  function tick(time) {
    if (!started) started = time;
    if (time - lastPaint >= 32 || time - started >= 4400) {
      motion = Math.min(1, (time - started) / 4400);
      lastPaint = time;
      draw();
    }
    frame = motion < 1 ? requestAnimationFrame(tick) : 0;
  }

  function sync() {
    if (!visible || reduced.matches || document.hidden) {
      cancelAnimationFrame(frame);
      frame = 0;
      if (reduced.matches) {
        motion = 1;
        draw();
      }
      return;
    }
    if (!frame && motion < 1) {
      started = 0;
      frame = requestAnimationFrame(tick);
    }
  }

  function observeVisibility(isVisible) {
    if (visible === isVisible) return;
    visible = isVisible;
    if (visible) {
      motion = 0;
      started = 0;
    }
    sync();
  }

  resize();
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(panel);
  else window.addEventListener('resize', resize, { passive: true });
  const bounds = panel.getBoundingClientRect();
  observeVisibility(bounds.top < innerHeight && bounds.bottom > 0);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      observeVisibility(entry.isIntersecting);
    });
    observer.observe(panel);
  }
  document.addEventListener('visibilitychange', sync);
  reduced.addEventListener('change', () => {
    if (!reduced.matches) motion = 0;
    sync();
  });
})();
