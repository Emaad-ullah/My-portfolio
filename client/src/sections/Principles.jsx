import { useLayoutEffect, useRef, useState } from 'react';
import { DirectionArrow } from '../components/Icons';
import PrinciplesReel from '../components/PrinciplesReel';
import { principles } from '../data/site';

const number = (value) => String(value).padStart(2, '0');
const last = principles.length - 1;

// The sticky panel stays in place for the extra height of its parent.
// Both page scrolling and the arrow controls use this same stretch of page.
function measure(section) {
  const panel = section.firstElementChild;
  const distance = section.offsetHeight - panel.offsetHeight;
  const inset = parseFloat(getComputedStyle(panel).top) || 0;
  return { top: section.getBoundingClientRect().top - inset, distance };
}

function useFilmPosition(section, reel, timeline) {
  const [index, setIndex] = useState(0);
  function show(position) {
    if (reel.current.position === position) return;
    reel.current.position = position;
    reel.current.draw?.(position);
    timeline.current.style.transform = 'scaleX(' + (position + 1) / principles.length + ')';
    setIndex(Math.round(position));
  }

  useLayoutEffect(() => {
    const element = section.current;
    let frame = 0;
    function update() {
      frame = 0;
      const { top, distance } = measure(element);
      // Short screens and reduced motion use direct navigation only.
      if (!distance) return;
      const step = Math.max(0, Math.min(1, -top / distance)) * last;
      const whole = Math.floor(step);
      const fraction = step - whole;
      show(whole + fraction * fraction * (3 - 2 * fraction));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    const size = new ResizeObserver(schedule);
    const view = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.addEventListener('scroll', schedule, { passive: true });
          size.observe(element);
          size.observe(document.body);
          schedule();
        } else {
          window.removeEventListener('scroll', schedule);
          size.disconnect();
        }
      },
      { rootMargin: '300px' },
    );
    view.observe(element);
    return () => {
      view.disconnect();
      size.disconnect();
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
    };
  }, [section, reel, timeline]);

  function move(direction) {
    const target = index + direction;
    if (target < 0 || target > last) return;
    const { top, distance } = measure(section.current);
    if (!distance) show(target);
    else window.scrollTo({ top: window.scrollY + top + (target / last) * distance });
  }
  return { index, move };
}

export default function Principles() {
  const section = useRef(null);
  const swipeStart = useRef(null);
  const reel = useRef({ position: 0, draw: null });
  const timeline = useRef(null);
  const { index, move } = useFilmPosition(section, reel, timeline);

  function onKeyDown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  }

  function onPointerUp(event) {
    if (!swipeStart.current) return;
    const dx = event.clientX - swipeStart.current.x;
    const dy = event.clientY - swipeStart.current.y;
    const distance = Math.abs(dx) > Math.abs(dy) ? dx : event.pointerType === 'mouse' ? dy : 0;
    if (Math.abs(distance) > 36) move(distance > 0 ? -1 : 1);
    swipeStart.current = null;
  }

  return (
    <section
      className="principles-scroll"
      id="principles"
      ref={section}
      aria-labelledby="principles-heading"
      onKeyDown={onKeyDown}
      style={{ '--steps': last }}
    >
      <div className="principles wrap">
        <h2 id="principles-heading">
          Working
          <br /> principles<span className="period">.</span>
        </h2>

        <div
          className="principles-reel"
          onPointerDown={(event) => {
            swipeStart.current = { x: event.clientX, y: event.clientY };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (swipeStart.current = null)}
        >
          <PrinciplesReel reel={reel} />
        </div>

        <div className="principle-info">
          <div className="principle-caption" aria-live="polite" aria-atomic="true">
            {principles.map(([title, description], i) => (
              <article key={title} aria-hidden={i !== index}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className="film-controls" role="group" aria-label="Working principles">
            <button
              type="button"
              onClick={() => move(-1)}
              aria-disabled={index === 0}
              aria-label="Previous principle"
            >
              <DirectionArrow direction="left" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-disabled={index === last}
              aria-label="Next principle"
            >
              <DirectionArrow direction="right" />
            </button>
            <div className="film-counter mono">
              <span>{number(index + 1)}</span>
              <div className="film-timeline" aria-hidden="true">
                <span ref={timeline} />
              </div>
              {number(principles.length)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
