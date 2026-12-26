import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import useInViewport from '../hooks/useInViewport';
import { createScreen } from './workstation/screen';

const sequence = [
  ['prompt', 1.65],
  ['face', 6.6],
  ['business-tools', 3.3],
  ['web-development', 3.4],
  ['shades', 4.4],
  ['full-stack', 3.15],
  ['automation', 2.8],
];

function CoffeeSteam() {
  return (
    <svg className="coffee-steam" aria-hidden="true" viewBox="0 0 1312 1199">
      <defs>
        <linearGradient id="steam" x1="0" x2="0" y1="1" y2="0">
          <stop stopColor="currentColor" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke="url(#steam)" fill="none" strokeWidth="3.5" strokeLinecap="round">
        <path pathLength="1" d="M181 572C235 508 87 521 171 432S153 358 183 285" />
        <path pathLength="1" d="M194 572C256 514 151 506 204 449S189 378 214 345" />
      </g>
    </svg>
  );
}

export default function Workstation({ preview }) {
  const [art, inView] = useInViewport();
  const [loaded, setLoaded] = useState(false);
  const [paused, setPaused] = useState(false);
  const [step, setStep] = useState(0);
  const [reduced, setReduced] = useState(
    () => matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const [greeting, setGreeting] = useState(false);
  const screen = useRef(null);
  const canvas = useRef(null);
  const idleTime = useRef(0);
  const reaction = useRef({ scene: null, time: 0 });
  const pointer = useRef({ x: 0, y: 0, moved: -Infinity });
  const gaze = useRef({ x: 0, y: 0 });
  const playing = loaded && inView && !paused && !reduced;
  const [idle, duration] = sequence[step];
  const interaction = preview ? (preview.scene ?? 'tool') : greeting ? 'hello' : null;
  const scene = interaction ?? (reduced ? 'face' : idle);
  const label = paused ? 'Play computer animation' : 'Pause computer animation';

  useEffect(() => {
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!playing) return;
    function trackPointer({ clientX, clientY, pointerType }) {
      if (pointerType !== 'mouse') return;
      const { x, y, width, height } = screen.current.getBoundingClientRect();
      const dx = clientX - x - width / 2;
      const dy = clientY - y - height / 2;
      const distance = Math.max(width, Math.hypot(dx, dy));
      pointer.current = { x: dx / distance, y: dy / distance, moved: performance.now() };
    }
    window.addEventListener('pointermove', trackPointer);
    return () => window.removeEventListener('pointermove', trackPointer);
  }, [playing]);

  useLayoutEffect(() => {
    const draw = createScreen(canvas.current);
    // Preview time is independent of the idle loop so leaving a link resumes the scene.
    if (interaction !== reaction.current.scene) reaction.current = { scene: interaction, time: 0 };
    const look = gaze.current;
    const start = interaction ? reaction.current.time : idleTime.current;
    if (!playing) {
      if (reduced || preview) draw(scene, 2.45, { x: 0, y: 0 });
      else if (loaded) draw(scene, start, look);
      return;
    }

    let last = performance.now();
    let request;
    const reveal = !interaction && start === 0 && step !== 0;
    draw(scene, start, look, reveal);
    function animate(now) {
      const delta = now - last;
      if (delta >= 1000 / 30 - 1) {
        last = now;
        const elapsed = Math.min(delta, 100) / 1000;
        if (interaction) reaction.current.time += elapsed;
        else idleTime.current += elapsed;
        const time = interaction ? reaction.current.time : idleTime.current;
        if (!interaction && time >= duration) {
          idleTime.current = 0;
          // Play the terminal boot sequence only on the first visit.
          setStep((value) => (value + 1 === sequence.length ? 1 : value + 1));
          return;
        }
        if (interaction === 'hello' && time >= 2.4) {
          setGreeting(false);
          return;
        }
        const aim = pointer.current;
        const tracking = now - aim.moved < 2300;
        const glance = time > 2.5 && time < 3.4 ? -1 : time > 4.4 && time < 5.2 ? 0.9 : 0;
        look.x += ((tracking ? aim.x : glance) - look.x) * 0.32;
        look.y += ((tracking ? aim.y : 0) - look.y) * 0.32;
        draw(scene, time, look, reveal);
      }
      request = requestAnimationFrame(animate);
    }
    request = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(request);
  }, [playing, scene, duration, reduced, loaded, interaction, preview, step]);

  return (
    <div
      ref={art}
      className={`hero-illustration${playing ? '' : ' is-paused'}`}
      aria-busy={!loaded}
    >
      <img
        src="/images/station-800.webp"
        srcSet="/images/station-480.webp 480w, /images/station-640.webp 640w, /images/station-800.webp 800w, /images/station-1120.webp 1120w"
        sizes="(max-width: 700px) min(80vw, 380px), min(44vw, 660px)"
        width="1312"
        height="1199"
        fetchPriority="high"
        onLoad={() => setLoaded(true)}
        alt="An ink drawing of a vintage computer, keyboard and red coffee mug."
      />
      <CoffeeSteam />
      <div
        ref={screen}
        className="crt-display"
        data-scene={scene}
        data-preview={preview ? '' : undefined}
      >
        <div className="crt-picture" aria-hidden="true">
          <canvas ref={canvas} width="96" height="72" />
          {scene === 'tool' && (
            <span className="hero-icon" style={{ maskImage: `url("${preview.icon}")` }} />
          )}
        </div>
        {!reduced && (
          <button
            className="crt-control"
            type="button"
            title={label}
            aria-label={label}
            onPointerEnter={(event) => {
              if (playing && event.pointerType === 'mouse') setGreeting(true);
            }}
            onPointerLeave={() => {
              if (!paused) setGreeting(false);
            }}
            onClick={(event) => {
              if (paused) setGreeting(event.nativeEvent.pointerType === 'touch');
              setPaused(!paused);
            }}
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" fill="currentColor">
              <path d={paused ? 'M3 2v12l11-6z' : 'M3 2h4v12H3zM10 2h4v12h-4z'} />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
