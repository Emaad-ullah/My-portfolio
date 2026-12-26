// A 96 × 72 pixel display. All distances below are in screen pixels.
const ink = '#100e0c';
const orange = '#ff5c20';
const light = '#ffb05b';
const dim = '#a63a18';
const clamp = (x) => Math.max(0, Math.min(1, x));
const ease = (x) => 1 - (1 - clamp(x)) ** 3;

const heart = [' 11  11 ', '12111111', '11111111', ' 111111 ', '  1111  ', '   11   '];
const hand = [
  '       222       ',
  '   222 211 222   ',
  '   211 211 211   ',
  '   211 211 211 22',
  '   211 211 211 21',
  '   211 211 211 21',
  '   21111111111111',
  '22 21111111111111',
  '21121111111111111',
  ' 2111333331111111',
  ' 2111111133111111',
  '  21111111111111 ',
  '   211111111111  ',
  '    2111111111   ',
  '     33333333    ',
];
const pointer = [
  '22000000',
  '21200000',
  '21120000',
  '21112000',
  '21111200',
  '21111120',
  '21112222',
  '21212000',
  '22021200',
  '00021200',
  '00002200',
];
const tick = ['      11', '     11 ', '11  11  ', ' 1111   ', '  11    '];
const palette = [ink, orange, light, dim];

export function createScreen(canvas) {
  const ctx = canvas.getContext('2d');
  function rect(x, y, w, h, color = orange) {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  function box(x, y, w, h, color = orange) {
    rect(x + 2, y, w - 4, h, color);
    rect(x, y + 2, w, h - 4, color);
  }
  function sprite(rows, x, y, size = 1, color = orange, tilt = 0) {
    rows.forEach((row, j) => {
      const left = x + (rows.length - j) * tilt;
      for (let i = 0; i < row.length; i++) {
        const p = row[i];
        if (p !== ' ')
          rect(left + i * size, y + j * size, size, size, p === '1' ? color : palette[p]);
      }
    });
  }
  function spark(x, y, r) {
    if (r < 1) return;
    rect(x - r, y, 2 * r + 1, 1, light);
    rect(x, y - r, 1, 2 * r + 1, light);
    if (r > 2) rect(x - 1, y - 1, 3, 3, light);
  }

  function boot(t) {
    const typed = t > 0.48;
    const x = typed ? 20 : 31;
    for (let i = 0; i < 7; i++) rect(x + (3 - Math.abs(i - 3)) * 3, 24 + i * 3, 6, 3);
    if (typed) {
      rect(41, 24, 3, 21, light);
      rect(50, 24, 3, 21, light);
      rect(44, 33, 6, 3, light);
    }
    if (t > 0.68) {
      rect(57, 24, 9, 3, light);
      rect(60, 27, 3, 15, light);
      rect(57, 42, 9, 3, light);
    }
    if (t % 0.64 < 0.42) rect(t > 0.68 ? 70 : typed ? 57 : 49, 41, typed ? 8 : 16, 4);
    if (t > 0.25)
      for (let i = 0; i < 12; i++) rect(24 + 4 * i, 52, 3, 2, i < (t - 0.25) * 10 ? orange : dim);
  }

  function eye(x, y, dx, dy, blink) {
    if (blink) {
      rect(x - 5, y, 10, 3);
      rect(x - 7, y + 2, 2, 3);
      rect(x + 5, y + 2, 2, 3);
      return;
    }
    box(x - 7, y - 9, 14, 18);
    rect(x - 4, y - 9, 8, 2, light);
    box(x - 4 + dx, y - 6 + dy, 8, 12, ink);
    rect(x - 3 + dx, y - 5 + dy, 3, 3, '#ffe4aa');
  }

  function face(t, look, mood) {
    const happy = mood === 'hello';
    const wave = mood === 'face' ? ease(t * 3.5) - ease((t - 1.87) * 2.7) : 0;
    const shades = mood === 'shades' && t > 0.5 && t < 3.85;
    const blink = (t > 1.52 && t < 1.65) || (t % 4.4 > 3.98 && t % 4.4 < 4.13);
    const dx = look.x * 2;
    const dy = look.y * 2;
    const x = 48 + 2 * dx - 6 * wave;
    const y = 30 + dy + Math.sin(t * 3.1) * 1.5;
    ctx.save();
    ctx.translate(Math.round(x), Math.round(y));
    if (shades) {
      const drop = clamp((t - 0.5) * 2.6);
      const top =
        -10 - Math.round((1 - ease(drop)) * 40) + Math.round(3 * Math.sin(drop * Math.PI));
      if (drop < 0.65) for (const side of [-1, 1]) eye(side * 15, 0, dx, dy, blink);
      rect(-32, top, 64, 3, light);
      for (const left of [-28, 4]) {
        box(left, top + 2, 24, 15);
        box(left + 2, top + 2, 20, 12, ink);
        const gleam = (t - 1.2) % 1.8;
        if (gleam >= 0 && gleam < 0.62)
          for (let j = 0; j < 9; j++) {
            const line = left + 4 + gleam * 22 - j * 0.55;
            if (line > left + 2 && line < left + 19) rect(line, top + 3 + j, 3, 1, light);
          }
      }
    } else {
      eye(-15, 0, dx, dy, blink);
      eye(15, 0, dx, dy, blink || (happy && t % 2.8 < 0.58));
      for (const side of wave ? [-1] : [-1, 1]) {
        rect(side * 23 - 3, 12, 3, 2, dim);
        rect(side * 23 + 1, 12, 3, 2, dim);
      }
    }
    rect(-13, 13, 4, 5);
    rect(9, 13, 4, 5);
    rect(-10, 17, 20, 4);
    if (happy || wave) {
      rect(-8, 20, 16, 4);
      rect(-5, 21, 10, 3, light);
    }
    ctx.restore();

    if (wave) {
      sprite(hand, 67, 38 + 36 * (1 - wave), 1, orange, Math.sin(t * 9) * 0.29);
      spark(18, 19, Math.round(3 * Math.sin(t * 4)));
    }
    if (happy) {
      for (const [left, delay] of [
        [77, 0],
        [16, 0.5],
        [46, 1.05],
      ]) {
        const phase = ((t + delay) % 1.8) / 1.8;
        if (phase < 0.84) {
          const size = phase < 0.25 ? 2 : 1;
          const top = left === 46 ? 8 : 16;
          sprite(heart, left - size * 4 + Math.sin(phase * 6) * 2, top * (1 - phase), size);
        }
      }
    }
    if (shades) spark(79, 17, Math.round(4 * Math.sin(t * 4)));
  }

  function frame() {
    box(15, 13, 66, 46);
    rect(17, 15, 62, 42, ink);
    rect(17, 21, 62, 2);
    for (let i = 0; i < 3; i++) rect(20 + i * 5, 17, 3, 2, i === 0 ? light : orange);
  }

  function software(t) {
    frame();
    const progress = t % 3.3;
    for (let i = 0; i < 4; i++) {
      const width = [29, 18, 27, 14][i];
      const x = i === 1 || i === 2 ? 30 : 22;
      const y = 27 + i * 6;
      const fill = clamp((progress - i * 0.32) * 3.2);
      if (fill > 0) rect(x, y, Math.floor(width * fill), 3, i % 2 ? light : orange);
      if (fill > 0 && fill < 1) rect(x + width * fill + 2, y - 1, 2, 5, light);
    }
    rect(22, 52, 51, 2, dim);
    rect(22, 52, 51 * clamp(progress / 1.8), 2, light);
    if (progress > 1.8) {
      box(54, 30, 22, 17, ink);
      sprite(tick, 57, 33, 2, light);
      spark(76, 28, Math.round(3 * Math.sin((progress - 1.8) * 6)));
    } else {
      for (let row = 0; row < 7; row++) {
        const offset = Math.abs(3 - row);
        rect(57 + offset, 30 + row * 2, 3, 2, light);
        rect(70 - offset, 30 + row * 2, 3, 2, light);
      }
    }
  }

  function web(t) {
    frame();
    const progress = t % 3.4;
    box(21, 27, 23, 25, dim);
    rect(25, 31, 4, 4, light);
    for (let i = 0; i < 19; i++) {
      const h = Math.max(2, 8 - Math.abs(5 - i), 13 - Math.abs(13 - i));
      rect(23 + i, 50 - h, 1, h);
    }
    const loaded = ease(progress * 2.5);
    rect(49, 28, 23 * loaded, 3, light);
    rect(49, 34, 17 * loaded, 2);
    const clicked = progress > 1.47 && progress < 2.9;
    box(49, 41, 23, 11, clicked ? light : orange);
    if (clicked) sprite(tick, 56, 44, 1, ink);
    else rect(54, 46, 13, 2, ink);
    const travel = ease((progress - 0.38) * 0.95) - ease((progress - 2.15) * 1.1);
    sprite(
      pointer,
      78 - 13 * travel,
      56 - 9 * travel + (progress > 1.36 && progress < 1.52 ? 2 : 0),
    );
    if (clicked) spark(75, 37, Math.round(3 * Math.sin((progress - 1.47) * 5)));
  }

  function app(t) {
    box(29, 8, 34, 56);
    box(31, 10, 30, 52, ink);
    rect(41, 12, 10, 2);
    rect(42, 58, 8, 2);
    const phase = t % 3.15;
    box(35, 20, 22, 14, dim);
    rect(35, 31, 4, 5, dim);
    for (let i = 0; i < 3; i++) rect(38 + i * 6, 26 - 2 * Math.sin(phase * 7 - i), 3, 3, light);
    if (phase > 0.55) {
      const y = 36 + 12 * (1 - ease((phase - 0.55) * 3));
      rect(41, y - 2, 32, 22, ink);
      box(43, y, 28, 18);
      rect(66, y + 16, 5, 5);
      sprite(heart, 49, y + 3, 2, ink);
      spark(74, 28, Math.round(3 * Math.sin((phase - 0.55) * 4)));
    }
  }

  function automation(t) {
    const phase = (t % 2.8) / 2.8;
    rect(22, 35, 26, 2, dim);
    rect(47, 19, 2, 34, dim);
    for (const y of [19, 51]) {
      rect(48, y, 22, 2, dim);
      const p = phase * 62;
      const dx = 22 + Math.min(p, 26) + Math.max(0, p - 42);
      const dy = 36 + Math.sign(y - 36) * Math.min(16, Math.max(0, p - 26));
      rect(dx - 2, dy - 2, 5, 5, light);
      box(64, y - 8, 18, 18);
      box(66, y - 6, 14, 14, ink);
      if (phase > 0.78) sprite(tick, 69, y - 1, 1, light);
      else rect(71, y - 1, 4, 4, dim);
    }
    box(12, 27, 18, 18);
    box(14, 29, 14, 14, ink);
    spark(21, 36, 5);
    box(38, 26, 20, 20);
    box(40, 28, 16, 16, ink);
    spark(48, 36, phase > 0.3 && phase < 0.64 ? 6 : 3);
  }

  return (scene, time, look, reveal = false) => {
    // Overwrite the previous exposure one row at a time as the beam sweeps down.
    const scan = reveal && time < 0.24;
    if (scan) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, 96, Math.floor(time * 300));
      ctx.clip();
    }
    ctx.clearRect(0, 0, 96, 72);
    switch (scene) {
      case 'prompt':
        boot(time);
        break;
      case 'business-tools':
        software(time);
        break;
      case 'web-development':
        web(time);
        break;
      case 'full-stack':
        app(time);
        break;
      case 'automation':
        automation(time);
        break;
      case 'tool':
        for (const x of [18, 76]) {
          const offset = (x < 48 ? -1 : 1) * Math.sin(time * 3) * 2;
          rect(x + offset, 23, 2, 26);
          for (const y of [23, 47]) rect(x + offset - (x < 48 ? 0 : 5), y, 7, 2);
        }
        break;
      default:
        face(time, look, scene);
    }
    if (scan) ctx.restore();
  };
}
