import Toolkit from '../components/Toolkit';

export default function TechStack({ selected, setSelected }) {
  return (
    <section id="stack" className="stack section-space">
      <div className="wrap">
        <h2>
          Tech stack<span className="period">.</span>
        </h2>
        <Toolkit selected={selected} setSelected={setSelected} />
        <details className="stack-notes">
          <summary>How this portfolio loads projects</summary>
          <p>
            React starts with a local copy of the project list so you can browse immediately. It
            then requests the latest records from <code>/api/projects</code>. The Express route
            reads them from MongoDB.
          </p>
          <p>
            I validate the response before updating the gallery. If the server takes longer than
            eight seconds or returns incomplete data, the local projects stay visible. Services load
            independently, so a failed request for one section won’t take down the other.
          </p>
        </details>
      </div>
    </section>
  );
}
