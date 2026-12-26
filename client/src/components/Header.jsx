import { useEffect, useRef, useState } from 'react';
import { WA, nav } from '../data/site';
import { DirectionArrow } from './Icons';

export default function Header() {
  const [menu, setMenu] = useState(false);
  const menuButton = useRef(null);

  useEffect(() => {
    if (!menu) return;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setMenu(false);
        menuButton.current.focus();
      }
    };
    const closeOutside = (event) => {
      if (!event.target.closest('.header')) setMenu(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [menu]);

  return (
    <header className="header">
      <div className="wrap masthead">
        <a
          className="wordmark"
          href="#home"
          aria-label="Emaad Ullah home"
          onClick={() => setMenu(false)}
        >
          <img src="/favicon.svg" width="31" height="31" alt="" />
          emaad
        </a>
        <button
          ref={menuButton}
          className="menu-button"
          type="button"
          aria-expanded={menu}
          aria-controls="navigation"
          aria-label={menu ? 'Close menu' : 'Open menu'}
          onClick={() => setMenu(!menu)}
        >
          <span />
          <span />
        </button>
        <nav id="navigation" className={menu ? 'nav open' : 'nav'} aria-label="Main navigation">
          {nav.map(([text, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
              {text}
            </a>
          ))}
        </nav>
        <a
          href={WA}
          target="_blank"
          rel="noreferrer"
          className="nav-contact"
          aria-label="Let’s talk on WhatsApp"
          onClick={() => setMenu(false)}
        >
          Let’s talk <DirectionArrow />
        </a>
      </div>
    </header>
  );
}
