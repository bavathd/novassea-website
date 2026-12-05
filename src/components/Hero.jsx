import { img } from '../lib.js';
import { ArrowRight } from './Icons.jsx';

const FACTS = [
  ['01 · FIT', "Designed onto the patient's own jaw bone"],
  ['02 · DESIGN', 'From CT, frozen with the operating surgeon'],
  ['03 · DELIVERY', 'Sterile-ready, with a printed jaw model'],
];

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="h1">
      <div className="bg">
        <img
          src={img('subperiosteal-hero.webp')}
          alt="Bilateral titanium subperiosteal dental implants on a printed skull model"
          width="1400" height="819" fetchPriority="high"
        />
      </div>
      <div className="wrap">
        <p className="eyebrow" data-enter="1"><i></i>Subperiosteal dental implants</p>
        <h1 id="h1" data-enter="2">Fixed teeth on deficient bone, <em>designed from your patient's CT.</em></h1>
        <p className="sub" data-enter="3">
          Patient-specific subperiosteal implants for patients who lack the bone for conventional dental implants.
          Each titanium framework is designed onto the bone that is there, reviewed with the operating surgeon, and
          built at ISO&nbsp;13485 certified, CDSCO-licensed partner facilities.
        </p>
        <div className="actions" data-enter="4">
          <a className="btn" href="#contact">Discuss a case <ArrowRight /></a>
          <a className="btn ghost" href="#subperiosteal">See the implant</a>
        </div>
        <div className="facts" data-enter="5">
          {FACTS.map(([b, t]) => <div key={b}><b>{b}</b><span>{t}</span></div>)}
        </div>
      </div>
      <div className="scroll-cue" aria-hidden="true"></div>
    </section>
  );
}
