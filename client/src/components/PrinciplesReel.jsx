import { useLayoutEffect, useRef } from 'react';
import frames from '../assets/principles-film.svg';
import { principles } from '../data/site';

// Project the film onto an inward bend. The edges, sprockets and artwork all
// travel on the same surface, with a little more film visible at each end.
function createProjection(canvas, texture) {
  const context = canvas.getContext('2d');
  const { width, height } = canvas;
  const frameHeight = texture.height / principles.length;
  const rows = [];
  for (let y = 0; y < height; y++) {
    const t = ((y + 0.5) / height) * 2 - 1;
    const scale = 1 + 0.37 * t * t;
    const w = width * 0.72 * scale;
    rows.push({
      x: (width - w) / 2,
      w,
      offset: frameHeight * (0.5 + (height / width) * (t + 0.076 * t ** 3)),
    });
  }

  const shade = context.createLinearGradient(0, 0, 0, height);
  shade.addColorStop(0, 'rgba(32,29,24,.38)');
  shade.addColorStop(0.3, 'rgba(32,29,24,0)');
  shade.addColorStop(0.7, 'rgba(32,29,24,0)');
  shade.addColorStop(1, 'rgba(32,29,24,.38)');

  return (position) => {
    context.clearRect(0, 0, width, height);
    const shift = (position % principles.length) * frameHeight;
    rows.forEach(({ x, w, offset }, y) => {
      const v = (offset + shift + texture.height * 2) % texture.height;
      context.drawImage(texture, 0, v, texture.width, 1, x, y, w, 1);
    });
    context.globalCompositeOperation = 'source-atop';
    context.fillStyle = shade;
    context.fillRect(0, 0, width, height);
    context.globalCompositeOperation = 'source-over';
  };
}

export default function PrinciplesReel({ reel }) {
  const canvas = useRef(null);
  useLayoutEffect(() => {
    const element = canvas.current;
    const state = reel.current;
    const image = new Image();
    const texture = document.createElement('canvas');
    const size = new ResizeObserver(() => {
      if (!element.clientWidth || !element.clientHeight) return;
      const scale = Math.min(window.devicePixelRatio, 1.5);
      element.width = element.clientWidth * scale;
      element.height = element.clientHeight * scale;
      state.draw = createProjection(element, texture);
      state.draw(state.position);
    });
    image.onload = () => {
      texture.width = image.naturalWidth;
      texture.height = image.naturalHeight;
      texture.getContext('2d').drawImage(image, 0, 0);
      size.observe(element);
    };
    const view = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        view.disconnect();
        image.src = frames;
      },
      { rootMargin: '550px' },
    );
    view.observe(element);
    return () => {
      image.onload = null;
      view.disconnect();
      size.disconnect();
      state.draw = null;
    };
  }, [reel]);
  return <canvas className="film-strip" ref={canvas} aria-hidden="true" />;
}
