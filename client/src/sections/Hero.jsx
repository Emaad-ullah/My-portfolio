import { useState } from 'react';
import javascript from 'simple-icons/icons/javascript.svg';
import typescript from 'simple-icons/icons/typescript.svg';
import react from 'simple-icons/icons/react.svg';
import node from 'simple-icons/icons/nodedotjs.svg';
import express from 'simple-icons/icons/express.svg';
import html from 'simple-icons/icons/html5.svg';
import css from 'simple-icons/icons/css.svg';
import mongodb from 'simple-icons/icons/mongodb.svg';
import python from 'simple-icons/icons/python.svg';
import n8n from 'simple-icons/icons/n8n.svg';
import sql from '../assets/database.svg';
import software from '../assets/software.svg';
import web from '../assets/web.svg';
import app from '../assets/app.svg';
import automation from '../assets/automation.svg';
import { DirectionArrow } from '../components/Icons';
import Workstation from '../components/Workstation';
import { services } from '../../../shared/content.js';
import { toolkit } from '../data/site';

const serviceIcons = {
  'business-tools': software,
  'web-development': web,
  'full-stack': app,
  automation,
};

const toolIcons = {
  HTML: html,
  CSS: css,
  JavaScript: javascript,
  TypeScript: typescript,
  React: react,
  'Node.js': node,
  'Express.js': express,
  Python: python,
  MongoDB: mongodb,
  SQL: sql,
  n8n,
};

const stack = toolkit.flatMap(({ tools }, category) =>
  tools.filter((name) => toolIcons[name]).map((name) => ({ name, category })),
);

function PreviewLink({ href, icon, scene, children, onPreview, onSelect }) {
  const show = () => onPreview({ icon, scene });
  return (
    <a
      href={href}
      onMouseEnter={show}
      onMouseLeave={() => onPreview(null)}
      onFocus={show}
      onBlur={() => onPreview(null)}
      onClick={() => {
        onSelect();
        onPreview(null);
      }}
    >
      <span className="hero-icon" aria-hidden="true" style={{ maskImage: `url("${icon}")` }} />
      {children}
    </a>
  );
}

export default function Hero({ onSelectCategory, onSelectService }) {
  const [preview, setPreview] = useState(null);
  const [showTools, setShowTools] = useState(false);

  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-main">
        <p className="hero-role label">
          <svg
            aria-hidden="true"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="3.5"
          >
            <path d="M12 0v24M0 12h24M3.5 3.5l17 17m0-17-17 17" />
          </svg>
          Full-stack web developer
        </p>
        <h1 id="hero-title" aria-label="Emaad Ullah">
          Emaad{' '}
          <span>
            Ullah
            <span className="period" aria-hidden="true">
              .
            </span>
          </span>
        </h1>
        <div className="hero-art">
          <div className="sun" aria-hidden="true" />
          <Workstation preview={preview} />
        </div>
        <p className="hero-intro">
          I build online stores, booking apps and custom software that automates everyday work.
        </p>
        <div className="hero-actions">
          <a className="action" href="#work">
            View my work <DirectionArrow direction="down" />
          </a>
          <a className="text-link" href="#about">
            About me <DirectionArrow direction="right" />
          </a>
        </div>
      </div>
      <div className="hero-rail">
        <div className="rail-switch" role="group" aria-label="Explore my work">
          {['Services', 'Tech stack'].map((label, index) => (
            <button
              key={label}
              aria-pressed={showTools === Boolean(index)}
              onClick={() => {
                setPreview(null);
                setShowTools(Boolean(index));
              }}
            >
              {label}
            </button>
          ))}
        </div>
        {showTools ? (
          <ul className="hero-tools" aria-label="Tech stack">
            {stack.map(({ name, category }) => (
              <li key={name}>
                <PreviewLink
                  href="#stack"
                  icon={toolIcons[name]}
                  onPreview={setPreview}
                  onSelect={() => onSelectCategory(category)}
                >
                  <span className="tool-name mono">{name}</span>
                </PreviewLink>
              </li>
            ))}
          </ul>
        ) : (
          <ul className="hero-services" aria-label="My services">
            {services.map(({ slug, title }) => (
              <li key={slug}>
                <PreviewLink
                  href="#services"
                  icon={serviceIcons[slug]}
                  scene={slug}
                  onPreview={setPreview}
                  onSelect={() => onSelectService(slug)}
                >
                  {title}
                </PreviewLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
