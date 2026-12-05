import { img } from '../lib.js';
import { ArrowRight } from './Icons.jsx';

const POINTS = [
  ['Patient-specific', "Every framework is designed from the patient's own CT. No two are the same."],
  ['Light lattice frame', 'A lattice body keeps the profile low and the weight down.'],
  ['Made for the bone that is there', 'Designed from CT onto the existing bone, for patients who cannot take conventional implants without grafting.'],
  ['Surgeon approved', 'Screw positions and design are reviewed and frozen with the operating surgeon before manufacture.'],
];

export default function Subperiosteal({ onEnquire }) {
  return (
    <section className="sp" id="subperiosteal" aria-labelledby="sp-h">
      <div className="wrap">
        <div className="sp-top">
          <div>
            <p className="code" style={{ marginBottom: 14 }}>OUR MAIN IMPLANT · SUBPERIOSTEAL</p>
            <h2 id="sp-h">Built for the bone that is there.</h2>
          </div>
          <p>A titanium framework designed from the patient's CT to sit on their own jaw bone, for cases where there is not enough bone for conventional dental implants.</p>
        </div>
        <div className="sp-grid">
          <figure className="sp-photo">
            <img src={img('subperiosteal-hero.webp')} alt="Bilateral subperiosteal dental implants on a printed skull model" loading="lazy" width="1400" height="819" />
          </figure>
          <div className="sp-compare">
            <div className="sp-col">
              <b className="code">CONVENTIONAL ROUTE ON DEFICIENT BONE</b>
              <ol>{['Bone graft', 'Months of healing', 'Re-assessment', 'Implant placement'].map((s) => <li key={s}>{s}</li>)}</ol>
            </div>
            <div className="sp-col on">
              <b className="code">NOVASSEA SUBPERIOSTEAL</b>
              <p className="one">Designed to the bone</p>
              <p>The framework is shaped to the patient's existing anatomy from their CT, for cases where grafting is not an option.</p>
            </div>
          </div>
        </div>
        <ul className="sp-points">
          {POINTS.map(([h, p]) => <li key={h}><h3>{h}</h3><p>{p}</p></li>)}
        </ul>
        <div className="sp-actions">
          <a className="btn" href="#contact" onClick={() => onEnquire('Subperiosteal dental implant')}>Discuss a dental case <ArrowRight /></a>
          <a className="btn ghost" href="#implants">Full specification</a>
        </div>
      </div>
    </section>
  );
}
