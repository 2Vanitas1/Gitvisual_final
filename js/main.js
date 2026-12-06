const canvas = document.getElementById('constellation-canvas');
const ctx = canvas.getContext('2d');
let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

const mouse = { x: width / 2, y: height / 2, active: false };
let stars = [];

window.addEventListener('resize', () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  initConstellations();
});

window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  mouse.active = true;

  const frame = document.getElementById('logo-frame');
  const moveX = (e.clientX / width - 0.5) * 12;
  const moveY = (e.clientY / height - 0.5) * 12;
  frame.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
});

window.addEventListener('mouseleave', () => {
  mouse.active = false;
  document.getElementById('logo-frame').style.transform = 'translate3d(0,0,0)';
});

class OrbitStar {
  constructor(index, total) {
    this.index = index;
    this.total = total;
    this.reset(true);
  }

  reset(initial = false) {
    const minDim = Math.min(width, height);
    const ring = 0.28 + (this.index % 4) * 0.11 + Math.random() * 0.08;
    this.rx = minDim * ring * 1.32;
    this.ry = minDim * ring * 0.8;
    this.angle = (this.index / this.total) * Math.PI * 2 + Math.random() * 0.3;
    const dir = this.index % 3 === 0 ? -1 : 1;
    this.speed = (0.0022 + Math.random() * 0.0026) * dir;
    this.size = Math.random() * 2.2 + 1.2;
    this.phase = Math.random() * Math.PI * 2;
    this.twinkle = 0.025 + Math.random() * 0.03;
    this.alt = this.index % 5 === 0;
    this.spread = initial ? (150 + Math.random() * 130) : 0;

    const cx = width / 2;
    const cy = height * 0.45;
    this.x = cx + Math.cos(this.angle) * (this.rx + this.spread);
    this.y = cy + Math.sin(this.angle) * (this.ry + this.spread);
  }

  update() {
    this.angle += this.speed;
    this.phase += this.twinkle;
    this.spread *= 0.96;

    const cx = width / 2;
    const cy = height * 0.45;
    let tx = cx + Math.cos(this.angle) * (this.rx + this.spread);
    let ty = cy + Math.sin(this.angle) * (this.ry + this.spread);

    if (mouse.active) {
      const dx = mouse.x - tx;
      const dy = mouse.y - ty;
      const dist = Math.hypot(dx, dy);
      if (dist < 145 && dist > 1) {
        const pull = ((145 - dist) / 145) * 16;
        tx += (dx / dist) * pull;
        ty += (dy / dist) * pull;
      }
    }

    this.x += (tx - this.x) * 0.12;
    this.y += (ty - this.y) * 0.12;
  }

  draw(c1, c2) {
    const alpha = 0.55 + 0.45 * Math.sin(this.phase);
    const col = this.alt ? c2 : c1;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = col;
    ctx.shadowColor = col;
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function initConstellations() {
  const total = Math.min(80, Math.max(40, Math.floor((width * height) / 14500)));
  stars = Array.from({ length: total }, (_, i) => new OrbitStar(i, total));
}

function drawConstellations() {
  ctx.clearRect(0, 0, width, height);
  const styles = getComputedStyle(document.body);
  const c1 = styles.getPropertyValue('--star-main').trim();
  const c2 = styles.getPropertyValue('--star-alt').trim();
  const line = styles.getPropertyValue('--line-color').trim();

  for (let i = 0; i < stars.length; i++) stars[i].update();

  const maxDist = Math.min(135, Math.max(92, width * 0.11));
  for (let i = 0; i < stars.length; i++) {
    for (let j = i + 1; j < stars.length; j++) {
      const d = Math.hypot(stars[i].x - stars[j].x, stars[i].y - stars[j].y);
      if (d < maxDist) {
        const strength = 1 - d / maxDist;
        ctx.save();
        ctx.strokeStyle = line;
        ctx.globalAlpha = strength * 0.85;
        ctx.lineWidth = strength * 1.1;
        ctx.beginPath();
        ctx.moveTo(stars[i].x, stars[i].y);
        ctx.lineTo(stars[j].x, stars[j].y);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  for (let i = 0; i < stars.length; i++) stars[i].draw(c1, c2);
  requestAnimationFrame(drawConstellations);
}

initConstellations();
drawConstellations();

document.getElementById('btn-theme').addEventListener('click', () => {
  document.body.classList.toggle('soft-slate');
});







//ARREGLO MENU PRUEVA 1




const menu = document.querySelector('.menu');
const menuWrap = document.querySelector('.menu-wrap');
const items = Array.from(menu.querySelectorAll('a'));
const prevBtn = document.getElementById('menu-prev');
const nextBtn = document.getElementById('menu-next');
const mobileQuery = window.matchMedia('(max-width: 900px)');
let start = 0;

function renderMenu() {
  items.forEach((a) => (a.style.display = ''));

  if (!mobileQuery.matches) {
    menuWrap.classList.remove('has-overflow');
    return;
  }

  const cs = getComputedStyle(menu);
  const avail = menu.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const gap = parseFloat(cs.columnGap) || 0;
  const widths = items.map((a) => a.offsetWidth);
  const total = widths.reduce((s, w) => s + w, 0) + gap * (items.length - 1);

  if (total <= avail) {
    menuWrap.classList.remove('has-overflow');
    return;
  }
  menuWrap.classList.add('has-overflow');

  const fit = (s) => {
    let used = 0, c = 0;
    for (let i = s; i < items.length; i++) {
      const need = widths[i] + (c ? gap : 0);
      if (used + need > avail) break;
      used += need;
      c++;
    }
    return Math.max(c, 1);
  };

  let maxStart = 0;
  while (maxStart + fit(maxStart) < items.length) maxStart++;
  start = Math.min(start, maxStart);

  const count = fit(start);
  items.forEach((a, i) => {
    a.style.display = i >= start && i < start + count ? '' : 'none';
  });

  prevBtn.disabled = start === 0;
  nextBtn.disabled = start >= maxStart;
  menu.dataset.maxStart = maxStart;
  menu.dataset.count = count;
}

prevBtn.addEventListener('click', () => {
  start = Math.max(0, start - Number(menu.dataset.count));
  renderMenu();
});

nextBtn.addEventListener('click', () => {
  start = Math.min(Number(menu.dataset.maxStart), start + Number(menu.dataset.count));
  renderMenu();
});

window.addEventListener('resize', renderMenu);
renderMenu();