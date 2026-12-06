// The landing page's interactive pieces (markup: scripts/templates/demos.js).
const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const onceVisible = (el, callback, threshold = 0.35) => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      callback();
    },
    { threshold },
  );
  observer.observe(el);
};

/* ---------- Live demo: connect, unlock, mirror ---------- */
function setupDemo(demo) {
  const steps = [...demo.querySelectorAll('[data-go]')];
  const durations = { connect: 3400, unlock: 3000 };
  let run = 0; // Bumped on every manual choice, so a running autoplay stops.

  const show = (screen) => {
    demo.dataset.screen = screen;
  };
  const press = (step) =>
    steps.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.go === step)));

  async function play(from, token) {
    const order = ['connect', 'unlock', 'mirror'];
    for (const step of order.slice(order.indexOf(from))) {
      if (token !== run) return;
      press(step);
      demo.dataset.step = step;
      demo.classList.remove('is-inviting', 'is-unlocked');
      demo.style.setProperty('--dur', `${durations[step] ?? 0}ms`);

      if (step === 'connect') {
        // The cable goes in, then the screen wakes up.
        show('off');
        demo.dataset.cable = 'out';
        await wait(60);
        if (token !== run) return;
        demo.dataset.cable = 'in';
        await wait(1300);
        if (token !== run) return;
        show('lock');
        await wait(durations.connect - 1360);
      } else if (step === 'unlock') {
        show('lock');
        await wait(1500);
        if (token !== run) return;
        demo.classList.add('is-unlocked');
        await wait(durations.unlock - 1500);
      } else {
        show('home');
        demo.classList.remove('is-playing');
        await wait(900);
        if (token !== run) return;
        demo.classList.add('is-inviting');
      }
    }
  }

  const start = (from) => {
    run += 1;
    demo.classList.toggle('is-playing', from !== 'mirror');
    play(from, run);
  };

  steps.forEach((button) =>
    button.addEventListener('click', () => {
      if (reduceMotion.matches) {
        // No story, just the state the step describes.
        run += 1;
        press(button.dataset.go);
        demo.dataset.step = button.dataset.go;
        demo.dataset.cable = 'in';
        demo.classList.toggle('is-unlocked', button.dataset.go === 'unlock');
        demo.classList.toggle('is-inviting', button.dataset.go === 'mirror');
        show({ connect: 'lock', unlock: 'lock', mirror: 'home' }[button.dataset.go]);
        return;
      }
      start(button.dataset.go);
    }),
  );

  // Apps on the iPhone in the visitor's hand open in both places at once.
  demo.querySelectorAll('.demo__hand [data-app]').forEach((app) =>
    app.addEventListener('click', () => {
      if (demo.dataset.step !== 'mirror') start('mirror');
      demo.classList.add('has-tapped');
      show(app.dataset.app);
      demo.querySelector(`.demo__hand .scr--${app.dataset.app} [data-home]`)?.focus({ preventScroll: true });
    }),
  );
  demo.querySelectorAll('.demo__hand [data-home]').forEach((home) =>
    home.addEventListener('click', () => {
      const from = demo.dataset.screen;
      show('home');
      demo.querySelector(`.demo__hand [data-app="${from}"]`)?.focus({ preventScroll: true });
    }),
  );
  // Only the visible screen's buttons are reachable by keyboard.
  const syncFocusable = () =>
    demo.querySelectorAll('.demo__hand .scr').forEach((screen) => {
      const visible = screen.classList.contains(`scr--${demo.dataset.screen}`);
      screen.querySelectorAll('button').forEach((b) => (b.tabIndex = visible ? 0 : -1));
    });
  new MutationObserver(syncFocusable).observe(demo, { attributes: true, attributeFilter: ['data-screen'] });
  syncFocusable();

  // The cable runs from the bottom of the iPhone to the Mac's stand, whatever the layout.
  const stage = demo.querySelector('.demo__stage');
  const svg = demo.querySelector('.demo__cable');
  const routeCable = () => {
    const box = stage.getBoundingClientRect();
    const phone = demo.querySelector('.demo__hand .phone').getBoundingClientRect();
    const stand = demo.querySelector('.demo__stand').getBoundingClientRect();
    const x0 = phone.left + phone.width / 2 - box.left;
    const y0 = phone.bottom - box.top - phone.width * 0.02;
    const x1 = stand.left + stand.width * (x0 < stand.left - box.left ? 0.25 : 0.75) - box.left;
    const y1 = stand.bottom - box.top - 1;
    const drop = box.height * 0.08;
    const rise = Math.max(drop, (y0 - y1) * 0.9);
    const d = `M${x0} ${y0} C ${x0} ${y0 + drop}, ${x1} ${y1 + rise}, ${x1} ${y1}`;
    svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
    svg.querySelectorAll('path').forEach((path) => path.setAttribute('d', d));
  };
  new ResizeObserver(routeCable).observe(stage);
  routeCable();

  // Without JavaScript the demo shows the mirror; with it, the story plays once it's in view.
  if (reduceMotion.matches) {
    demo.classList.add('is-inviting');
    return;
  }
  demo.dataset.step = 'connect';
  demo.dataset.cable = 'out';
  show('off');
  press('connect');
  onceVisible(stage, () => start('connect'), 0.5);
}

/* ---------- Frame studio ---------- */
function setupStudio(studio) {
  const phone = studio.querySelector('.phone');
  const name = studio.querySelector('[data-finish-name]');
  studio.addEventListener('change', (event) => {
    const input = event.target;
    if (input.name === 'model') phone.dataset.model = input.value;
    if (input.name === 'finish') {
      root.dataset.finish = input.value;
      if (input.dataset.color) root.style.setProperty('--frame', input.dataset.color);
      name.textContent = input.closest('label').querySelector('.visually-hidden').textContent;
    }
  });
}

/* ---------- Capture playground ---------- */
function setupShot(shot) {
  const stage = shot.querySelector('.shot__stage');
  const canvas = shot.querySelector('.shot__canvas');
  const phone = canvas.querySelector('.phone');
  const toast = shot.querySelector('.shot__toast');
  const form = {
    padding: shot.querySelector('[name="padding"]'),
    shadow: shot.querySelector('[name="shadow"]'),
  };

  // Fits the capture into the stage: the device plus padding, in the chosen aspect ratio.
  function layout() {
    const ratio = Number(shot.querySelector('[name="aspect"]:checked').dataset.ratio);
    const deviceRatio = parseFloat(getComputedStyle(phone).getPropertyValue('--ratio')) || 0.4875;
    const pad = Number(form.padding.value) / 100;
    const maxW = stage.clientWidth * 0.86;
    const maxH = stage.clientHeight * 0.86;

    let width;
    let height;
    let device;
    if (!ratio) {
      // Fit Device: the canvas hugs the device.
      const unitW = deviceRatio + 2 * pad;
      const unitH = 1 + 2 * pad;
      device = Math.min(maxW / unitW, maxH / unitH);
      width = device * unitW;
      height = device * unitH;
    } else {
      width = Math.min(maxW, maxH * ratio);
      height = width / ratio;
      const inset = pad * Math.min(width, height);
      device = Math.min(height - 2 * inset, (width - 2 * inset) / deviceRatio);
    }
    canvas.style.width = `${Math.round(width)}px`;
    canvas.style.height = `${Math.round(height)}px`;
    canvas.style.setProperty('--ph', `${Math.round(device)}px`);
  }

  shot.addEventListener('input', (event) => {
    const input = event.target;
    if (input.name === 'bg') {
      shot.dataset.bg = input.value;
      if (input.dataset.css) canvas.style.setProperty('--canvas', input.dataset.css);
    }
    if (input.name === 'shadow') shot.dataset.shadow = input.checked ? 'on' : 'off';
    if (input.name === 'aspect') shot.dataset.aspect = input.value;
    layout();
  });

  let toastTimer;
  function capture() {
    // Flash, then the capture shrinks into the corner, as on a Mac.
    shot.classList.remove('is-flashing');
    void shot.offsetWidth;
    shot.classList.add('is-flashing');

    if (!reduceMotion.matches) {
      const thumb = canvas.cloneNode(true);
      thumb.classList.add('shot__thumb');
      thumb.querySelector('.shot__flash')?.remove();
      thumb.setAttribute('aria-hidden', 'true');
      const from = canvas.getBoundingClientRect();
      const box = shot.getBoundingClientRect();
      Object.assign(thumb.style, {
        left: `${from.left - box.left}px`,
        top: `${from.top - box.top}px`,
        transition: 'none',
      });
      shot.append(thumb);
      const scale = Math.min(0.26, 120 / from.width);
      const dx = box.right - from.right - 18;
      const dy = stage.getBoundingClientRect().bottom - from.bottom - 14;
      requestAnimationFrame(() => {
        thumb.style.transition = '';
        thumb.style.transform = `translate(${dx}px, ${dy}px) scale(${scale})`;
      });
      setTimeout(() => {
        thumb.style.transform += ' translateX(140%)';
        thumb.style.opacity = '0';
      }, 2000);
      setTimeout(() => thumb.remove(), 2800);
    }

    toast.textContent = toast.dataset.saved;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2400);
  }

  shot.querySelector('[data-save]').addEventListener('click', capture);
  // ⌘S / Ctrl+S, as in the app, while working in the playground.
  shot.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's') {
      event.preventDefault();
      capture();
    }
  });

  shot.dataset.shadow = 'on';
  layout();
  new ResizeObserver(layout).observe(stage);
}

/* ---------- Numbers that count up ---------- */
function countUp(el) {
  const target = Number(el.dataset.count);
  if (reduceMotion.matches || !target) return;
  el.textContent = '0';
  onceVisible(el, () => {
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / 1100, 1);
      el.textContent = String(Math.round(target * (1 - (1 - t) ** 3)));
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, 0.6);
}

/* ---------- Hero: the Mac tilts back and settles as you scroll ---------- */
function setupTilt(mac) {
  if (reduceMotion.matches) return;
  let frame = 0;
  const update = () => {
    frame = 0;
    const rect = mac.getBoundingClientRect();
    const progress = Math.min(Math.max((window.innerHeight - rect.top) / (window.innerHeight * 0.9), 0), 1);
    mac.style.setProperty('--tilt', `${(1 - progress) * 18}deg`);
    mac.style.setProperty('--tilt-scale', String(0.94 + progress * 0.06));
  };
  window.addEventListener('scroll', () => (frame ||= requestAnimationFrame(update)), { passive: true });
  window.addEventListener('resize', update);
  update();
}

document.querySelectorAll('[data-demo]').forEach(setupDemo);
document.querySelectorAll('[data-studio]').forEach(setupStudio);
document.querySelectorAll('[data-shot]').forEach(setupShot);
document.querySelectorAll('[data-count]').forEach(countUp);
document.querySelectorAll('.hero__mac').forEach(setupTilt);
