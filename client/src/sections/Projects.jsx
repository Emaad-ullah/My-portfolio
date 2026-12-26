import { useRef, useState } from 'react';
import { DirectionArrow } from '../components/Icons';

const featured = ['dragon-wok', 'siraj', 'elysia-hotel'];
const number = (n) => String(n).padStart(2, '0');

function PreviewTools({ mobile, setMobile, dialog, expanded = false }) {
  return (
    <div className="view-tools" role="group" aria-label="Preview size">
      <button onClick={() => setMobile(false)} aria-pressed={!mobile} aria-label="Desktop preview">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="4" width="20" height="13" rx="1.5" />
          <path d="M8 21h8m-4-4v4" />
        </svg>
        <span>Desktop</span>
      </button>
      <button onClick={() => setMobile(true)} aria-pressed={mobile} aria-label="Mobile preview">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="5.5" y="2" width="13" height="20" rx="2" />
          <path d="M11 19h2" />
        </svg>
        <span>Mobile</span>
      </button>
      <button
        aria-label={expanded ? 'Close preview' : 'Expand preview'}
        onClick={() => (expanded ? dialog.current.close() : dialog.current.showModal())}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={expanded ? 'M5 5l14 14M5 19 19 5' : 'M4 10V4h6m4 0h6v6M4 14v6h6m10-6v6h-6'} />
        </svg>
      </button>
    </div>
  );
}

function ProjectStep({ move }) {
  return (
    <div className="project-step">
      <button onClick={() => move(-1)} aria-label="Previous project">
        <DirectionArrow direction="left" />
      </button>
      <button onClick={() => move(1)} aria-label="Next project">
        <DirectionArrow direction="right" />
      </button>
    </div>
  );
}

export default function Projects({ projects }) {
  const [slug, setSlug] = useState(featured[0]);
  const [mobile, setMobile] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef(null);
  const swipe = useRef(null);
  const ordered = [
    ...featured.map((key) => projects.find((item) => item.slug === key)).filter(Boolean),
    ...projects.filter((item) => !featured.includes(item.slug)),
  ];
  const index = Math.max(
    0,
    ordered.findIndex((item) => item.slug === slug),
  );
  const current = ordered[index];
  const src = '/images/' + current.cover + (mobile ? '-mobile' : '') + '.webp';
  const controls = {
    dialog,
    mobile,
    setMobile(value) {
      setZoomed(false);
      setMobile(value);
    },
  };
  function move(step) {
    setZoomed(false);
    setSlug(ordered[(index + step + ordered.length) % ordered.length].slug);
  }
  function handleKeys(event) {
    if (
      zoomed ||
      event.target.tagName === 'SELECT' ||
      event.altKey ||
      event.metaKey ||
      event.ctrlKey
    )
      return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  }
  const gesture = {
    onTouchStart(event) {
      swipe.current = event.touches.length === 1 ? event.touches[0] : null;
    },
    onTouchCancel() {
      swipe.current = null;
    },
    onTouchEnd(event) {
      if (!swipe.current) return;
      const dx = event.changedTouches[0].clientX - swipe.current.clientX;
      const dy = event.changedTouches[0].clientY - swipe.current.clientY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx > 0 ? -1 : 1);
      swipe.current = null;
    },
  };
  const preview = (expanded = false) => (
    <img
      key={src}
      loading="lazy"
      srcSet={
        !mobile && !expanded
          ? '/images/' + current.cover + '-small.webp 720w, ' + src + ' 1440w'
          : undefined
      }
      sizes="(max-width:850px) 82vw, min(48vw, 720px)"
      src={src}
      alt={current.title + ' homepage on ' + (mobile ? 'mobile' : 'desktop')}
      width={mobile ? 390 : 1440}
      height={mobile ? 844 : 900}
    />
  );
  return (
    <section
      className="work wrap section-space"
      id="work"
      aria-labelledby="work-heading"
      onKeyDown={handleKeys}
    >
      <div className="project-gallery">
        <h2 id="work-heading">
          Selected work<span className="period">.</span>
        </h2>
        <div className="project-index">
          <ol aria-label="Select a project">
            {ordered.map(({ title, slug }, i) => (
              <li key={slug}>
                <button aria-pressed={index === i} onClick={() => setSlug(slug)}>
                  <span className="mono">{number(i + 1)}</span>
                  {title}
                  <DirectionArrow direction="left" />
                </button>
              </li>
            ))}
          </ol>
          <div className="project-picker">
            <select
              aria-label="Select a project"
              value={current.slug}
              onChange={(event) => setSlug(event.target.value)}
            >
              {ordered.map(({ title, slug }, i) => (
                <option key={slug} value={slug}>
                  {number(i + 1)} / {title}
                </option>
              ))}
            </select>
            <ProjectStep move={move} />
          </div>
        </div>
        <button
          className="artboard"
          data-cover={current.cover}
          data-mobile={mobile}
          aria-label={'Enlarge ' + current.title + ' preview'}
          onClick={() => dialog.current.showModal()}
          {...gesture}
        >
          {preview()}
        </button>
        <div className="project-toolbar">
          <span className="mono">
            {number(index + 1)} / {number(ordered.length)}
          </span>
          <PreviewTools {...controls} />
        </div>
        <div className="project-detail" aria-live="polite" aria-atomic="true">
          <h3 className="sr-only">{current.title}</h3>
          <p>{current.description}</p>
          <a href={current.url} className="text-link" target="_blank" rel="noreferrer">
            Visit live site{' '}
            <span className="sr-only">for {current.title} (opens in a new tab)</span>
            <DirectionArrow />
          </a>
        </div>
      </div>
      <dialog
        ref={dialog}
        onClose={() => setZoomed(false)}
        className="preview-dialog"
        aria-labelledby="preview-title"
      >
        <div className="preview-heading">
          <h3 id="preview-title" aria-live="polite">
            {current.title}
          </h3>
          <PreviewTools {...controls} expanded />
        </div>
        <div
          className="preview-image"
          data-zoomed={zoomed}
          data-mobile={mobile}
          {...(zoomed ? {} : gesture)}
        >
          <button
            className="zoom-control"
            onClick={() => setZoomed(!zoomed)}
            aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
          >
            {preview(true)}
          </button>
        </div>
        <div className="preview-footer">
          <ProjectStep move={move} />
          <button
            className="zoom-toggle"
            aria-label={zoomed ? 'Fit preview' : 'Magnify preview'}
            onClick={() => setZoomed(!zoomed)}
          >
            <svg
              viewBox="0 0 24 24"
              width="21"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <circle cx="10" cy="10" r="7.3" />
              <path d="M16 16l6 6M6 10h8" />
              {!zoomed && <path d="M10 6v8" />}
            </svg>
          </button>
          <a href={current.url} className="text-link" target="_blank" rel="noreferrer">
            Visit live site <DirectionArrow />
          </a>
        </div>
      </dialog>
    </section>
  );
}
