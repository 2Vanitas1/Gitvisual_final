(function () {
  const canvas = document.getElementById('lluvia-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const chars = '01{}[]<>/\\=+-*#$%&;:()_|~^?!@'.split('');
  const fontSize = 16;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w = 0;
  let h = 0;
  let cols = 0;
  let drops = [];
  let last = 0;

  function init() {
    const dpr = window.devicePixelRatio || 1;
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    cols = Math.floor(w / fontSize);
    drops = Array.from({ length: cols }, () => Math.floor(Math.random() * -40));
  }

  function draw() {
    // Desvanece el cuadro anterior para dejar la estela
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.12)';
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = 'source-over';

    ctx.font = fontSize + 'px "Courier New", monospace';

    for (let i = 0; i < cols; i++) {
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      if (y > 0) {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        const bright = Math.random() > 0.9;
        ctx.fillStyle = bright ? '#ffffff' : '#4cc2ff';
        ctx.shadowColor = '#0a84ff';
        ctx.shadowBlur = bright ? 12 : 8;
        ctx.fillText(ch, x, y);
        ctx.shadowBlur = 0;
      }

      if (y > h && Math.random() > 0.975) drops[i] = 0;
      drops[i]++;
    }
  }

  function loop(t) {
    if (t - last > 55) {
      draw();
      last = t;
    }
    requestAnimationFrame(loop);
  }

  init();

  if (reduceMotion) {
    // Sin movimiento: se dibuja una imagen fija
    for (let i = 0; i < 40; i++) draw();
  } else {
    requestAnimationFrame(loop);
  }

  window.addEventListener('resize', init);
})();