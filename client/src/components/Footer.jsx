import { nav } from '../data/site';
import { DirectionArrow } from './Icons';

export default function Footer() {
  return (
    <footer className="footer wrap">
      <p>© {new Date().getFullYear()} Emaad Ullah</p>
      <nav aria-label="Footer navigation">
        {nav.map(([text, id]) => (
          <a key={id} href={`#${id}`}>
            {text}
          </a>
        ))}
      </nav>
      <a href="#home" className="footer-up">
        Back to top <DirectionArrow direction="up" />
      </a>
    </footer>
  );
}
