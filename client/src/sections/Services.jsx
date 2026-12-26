import { DirectionArrow } from '../components/Icons';

export default function Services({ services, active, setActive }) {
  return (
    <section id="services" className="services wrap section-space">
      <div>
        <h2>
          Services<span className="period">.</span>
        </h2>
        <a className="text-link" href="#contact">
          Discuss a project <DirectionArrow direction="down" />
        </a>
      </div>
      <div className="service-list">
        {services.map(({ slug, title, description, tags }) => {
          const open = active === slug;
          return (
            <article key={slug}>
              <h3>
                <button
                  aria-controls={'service-' + slug}
                  aria-expanded={open}
                  onClick={() => setActive(open ? null : slug)}
                >
                  {title}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 12h18" />
                    <path d="M12 3v18" />
                  </svg>
                </button>
              </h3>
              <div id={'service-' + slug} hidden={!open} className="service-detail">
                <p>{description}</p>
                <ul>
                  {tags.map((tag) => (
                    <li className="mono" key={tag}>
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
