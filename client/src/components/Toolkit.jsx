import { useEffect, useState } from 'react';
import StackDiagram from './StackDiagram';
import { DirectionArrow } from './Icons';
import { toolkit } from '../data/site';
export default function Toolkit({ selected, setSelected }) {
  const current = toolkit[selected];
  const [horizontal, setHorizontal] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(max-width:790px)');
    const update = () => setHorizontal(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  function onKey(event, index) {
    let next;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight')
      next = (index + 1) % toolkit.length;
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft')
      next = (index + toolkit.length - 1) % toolkit.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = toolkit.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    event.currentTarget.parentElement.children[next].focus();
  }
  return (
    <div className="toolkit-browser">
      <div
        className="toolkit-tabs"
        role="tablist"
        aria-label="Technology categories"
        aria-orientation={horizontal ? 'horizontal' : 'vertical'}
      >
        {toolkit.map((item, i) => (
          <button
            key={item.name}
            id={`tool-tab-${i}`}
            role="tab"
            aria-selected={selected === i}
            aria-controls="tool-panel"
            tabIndex={selected === i ? 0 : -1}
            onKeyDown={(e) => onKey(e, i)}
            onClick={() => setSelected(i)}
          >
            {item.name}
            <DirectionArrow direction="right" />
          </button>
        ))}
      </div>
      <div
        className="toolkit-panel"
        id="tool-panel"
        role="tabpanel"
        aria-labelledby={`tool-tab-${selected}`}
        tabIndex={0}
      >
        <StackDiagram selected={selected} />
        <div className="toolkit-panel-intro" key={current.name}>
          <h3>{current.headline}</h3>
          <p>{current.description}</p>
          <ul>
            {current.tools.map((tool) => (
              <li className="mono" key={tool}>
                {tool}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
