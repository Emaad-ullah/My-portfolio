// Coordinates are shared by the three projected planes. Their order matters
// because each layer occludes the back edge of the one underneath it.
const plane = 'M200 0 370 78 200 156 30 78Z';
function Layer({ y, active, children }) {
  return (
    <g transform={'translate(0 ' + y + ')'}>
      <g className={active ? 'layer active' : 'layer'}>
        <path className="edge" d="M30 78v12l170 78 170-78V78L200 156Z" />
        <path d="M200 156v12" />
        <path d={plane} className="surface" />
        <g transform="matrix(.85 .39 -.85 .39 200 0)">{children}</g>
      </g>
    </g>
  );
}
export default function StackDiagram({ selected }) {
  return (
    <svg
      className="stack-diagram"
      viewBox="0 -10 400 414"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
    >
      <g className={selected === 4 ? 'connection active' : 'connection'}>
        <path d="M30 90H9v220h21m-21-110h21" />
        {[90, 200, 310].map((y) => (
          <circle key={y} cx="9" cy={y} r="6" />
        ))}
      </g>
      <g className={selected === 3 ? 'connection active' : 'connection'}>
        <path d="M370 90h21v220h-21m21-110h-21" />
        {[90, 200, 310].map((y) => (
          <rect key={y} x="385" y={y - 6} width="12" height="12" />
        ))}
      </g>
      <Layer y={220} active={selected === 2}>
        {[84, 115, 146].map((y) => (
          <g key={y} transform={'translate(0 ' + y + ')'}>
            <rect x="30" y="0" width="140" height="23" />
            <path d="M42 12h64m25 0h5m5 0h5m5 0h5" strokeWidth="4" />
          </g>
        ))}
      </Layer>
      <Layer y={110} active={selected === 1}>
        <path d="M97 89v36M50 146v-21h98v21" />
        <rect x="70" y="60" width="54" height="33" className="solid" />
        {[35, 82, 133].map((x) => (
          <rect key={x} x={x} y="146" width="30" height="23" />
        ))}
      </Layer>
      <Layer y={0} active={selected === 0}>
        <rect x="28" y="34" width="144" height="132" rx="3" />
        <path d="M28 59h144M40 47h4m6 0h4m6 0h4" strokeWidth="3" />
        <rect x="42" y="74" width="49" height="76" className="solid" />
        <path d="M106 81h49m-49 15h38m-38 16h45m-45 34h24" strokeWidth="5" />
      </Layer>
    </svg>
  );
}
