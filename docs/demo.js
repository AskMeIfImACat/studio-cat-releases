// The display that follows the light in the room, with the app's own levels and way of learning.
(() => {
  'use strict';

  // From BrightnessCurve.cs: the brightness for some amounts of light, in lux, with straight lines between them on a
  // log scale. Changes teach it the level for similar light.
  const defaults = [[0, 15], [10, 35], [100, 60], [500, 85], [1000, 100]];
  const similarLight = 0.15;
  const scale = (lux) => Math.log10(1 + lux);

  function levelAt(points, lux) {
    const next = points.findIndex(([light]) => light >= lux);
    if (next < 0) {
      return points.at(-1)[1];
    }
    if (next === 0) {
      return points[0][1];
    }
    const [from, to] = [points[next - 1], points[next]];
    return from[1] + (to[1] - from[1]) * (scale(lux) - scale(from[0])) / (scale(to[0]) - scale(from[0]));
  }

  function learn(points, lux, percent) {
    return points
      .filter(([light]) => Math.abs(scale(light) - scale(lux)) > similarLight)
      .map(([light, level]) => [light, light < lux ? Math.min(level, percent) : Math.max(level, percent)])
      .concat([[lux, percent]])
      .sort((a, b) => a[0] - b[0]);
  }

  // The slider's full range, on the log scale: about 2000 lux.
  const brightest = 3.3;

  // The wall for some positions on that scale. It jumps at `dusk`, over the shades that no text is easy to read on.
  const dusk = 0.95;
  const walls = [
    [0, [11, 16, 38]], [0.462, [27, 39, 84]], [dusk, [66, 87, 156]],
    [dusk, [143, 168, 224]], [1.452, [185, 210, 248]], [2, [214, 230, 253]], [brightest, [255, 243, 189]],
  ];

  // The display's screen, from off to full brightness.
  const screens = [[0, [27, 28, 34]], [46, [47, 134, 148]], [100, [236, 255, 252]]];

  function colorAt(colors, value) {
    const next = colors.findIndex(([at]) => at > value);
    const [from, to] = next < 0 ? colors.slice(-2) : [colors[next - 1], colors[next]];
    const part = Math.min(1, (value - from[0]) / (to[0] - from[0]));
    return `rgb(${from[1].map((value, i) => Math.round(value + (to[1][i] - value) * part)).join(' ')})`;
  }

  const rooms = [
    [1.5, 'with the lights off'], [10, 'in dim light'], [60, 'in normal room light'], [300, 'in a bright room'],
    [1000, 'in daylight'], [Infinity, 'in sunlight'],
  ];
  const roomAt = (lux) => rooms.find(([below]) => lux < below)[1];

  const root = document.documentElement;
  const find = (selector) => document.querySelector(selector);
  const light = find('#light-level');
  const brightness = find('#brightness');
  const auto = find('#auto');
  const learned = find('#learned');
  const reset = find('#reset');
  const eyes = find('.eyes');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const introduction = learned.textContent;

  let points = defaults;
  let percent = 0;
  let fade = 0;

  const position = () => light.value / 100 * brightest;
  const lux = () => 10 ** position() - 1;

  function showBrightness(value) {
    percent = value;
    brightness.value = Math.round(value);
    find('#percent').textContent = `${Math.round(value)}%`;
    root.style.setProperty('--screen', colorAt(screens, value));
    // The screen lights the wall only when the room doesn't.
    root.style.setProperty('--glow', Math.max(0, 1 - position() / 1.2) * Math.min(1, 0.25 + value / 60));
  }

  function showRoom() {
    const wall = colorAt(walls, position());
    root.dataset.room = position() < dusk ? 'dark' : 'light';
    root.style.setProperty('--wall', wall);
    find('meta[name="theme-color"]').content = wall;
    light.setAttribute('aria-valuetext', roomAt(lux()).replace(/^(with the|in a|in) /, ''));
    // Wide in the dark, slits in the sun.
    const width = 16 - 13 * position() / brightest;
    document.querySelectorAll('.pupil').forEach((pupil) => pupil.setAttribute('rx', width.toFixed(1)));
    showBrightness(percent);
  }

  function fadeTo(target) {
    cancelAnimationFrame(fade);
    if (calm.matches) {
      showBrightness(target);
      return;
    }
    const start = performance.now();
    const from = percent;
    const step = (now) => {
      const part = Math.min(1, Math.max(0, (now - start) / 500));
      showBrightness(from + (target - from) * part);
      if (part < 1) {
        fade = requestAnimationFrame(step);
      }
    };
    fade = requestAnimationFrame(step);
  }

  function follow() {
    if (auto.checked) {
      fadeTo(levelAt(points, lux()));
    }
  }

  light.addEventListener('input', () => {
    showRoom();
    follow();
  });

  brightness.addEventListener('input', () => {
    cancelAnimationFrame(fade);
    showBrightness(Number(brightness.value));
  });

  // Once the slider is let go.
  brightness.addEventListener('change', () => {
    if (!auto.checked) {
      learned.textContent = 'Auto-brightness is off, so StudioCat learns nothing from this.';
      return;
    }
    points = learn(points, lux(), Number(brightness.value));
    learned.textContent = `Learned: ${brightness.value}% ${roomAt(lux())}. Change the light and come back to see it.`;
    reset.hidden = false;
    eyes.classList.remove('blink');
    eyes.getBoundingClientRect(); // Lets the animation start again.
    eyes.classList.add('blink');
  });

  auto.addEventListener('change', () => {
    find('#auto-status').textContent = `Auto-brightness is ${auto.checked ? 'on' : 'off'}.`;
    if (auto.checked) {
      learned.textContent = introduction;
      follow();
    } else {
      learned.textContent = 'With auto-brightness off, the screen stays at the level you choose.';
    }
  });

  reset.addEventListener('click', () => {
    points = defaults;
    learned.textContent = 'Auto-brightness is back to its default levels.';
    reset.hidden = true;
    light.focus();
    follow();
  });

  // Browsers can bring back what the sliders were at before a reload.
  light.value = matchMedia('(prefers-color-scheme: dark)').matches ? 14 : 44;
  auto.checked = true;
  percent = levelAt(points, lux());
  showRoom();
  find('#demo').hidden = false;
})();
