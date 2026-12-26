import { useState } from 'react';
import { DirectionArrow, WhatsApp } from '../components/Icons';
import { WA } from '../data/site';

const phone = '+' + new URL(WA).pathname.slice(1);

export default function Contact() {
  const [status, setStatus] = useState('');
  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(phone);
      setStatus('Number copied');
    } catch {
      setStatus(phone);
    }
  }
  return (
    <section id="contact" className="contact section-space">
      <div className="wrap">
        <div>
          <h2>Let’s talk.</h2>
          <p>What are you building? Tell me who it’s for and where you need a hand.</p>
        </div>
        <div className="contact-actions">
          <a className="action" href={WA} target="_blank" rel="noreferrer">
            <WhatsApp /> Message on WhatsApp <DirectionArrow />
          </a>
          <button className="text-link" onClick={copyNumber} aria-live="polite">
            {status || 'Copy phone number'}
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              width="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <rect x="8" y="8" width="12" height="13" rx="1" />
              <path d="M16 5V3H3v13h2" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
