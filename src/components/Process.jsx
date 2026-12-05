import { useEffect, useRef, useState } from 'react';
import { img } from '../lib.js';
import { Lock } from './Icons.jsx';

const STEPS = [
  ['Scan', 'CT or MRI data arrives from the hospital in standard DICOM format. We check slice quality and coverage before modelling starts.', 'CT reconstruction · defect mapped'],
  ['Design', 'Anatomical modelling and implant design, reviewed with the operating surgeon and frozen. Screw trajectories are planned into the bone that is actually there.', 'Implant designed to the defect margin'],
  ['Manufacture', 'Additive manufacturing or precision CNC at licensed partner facilities, under a documented quality agreement.', 'Built layer by layer in titanium'],
  ['Supply', 'Sterile-ready delivery with full lot documentation, a printed anatomical model and matched instrumentation.', 'Delivered with a printed skull model'],
  ['Surgery', 'On-call technical support for the case, and follow-through after the operation.', "Seated on the patient's own anatomy"],
];

/**
 * Scroll-driven walkthrough: a sticky panel animates a cranial implant from CT scan
 * through design, printing and supply to the fitted result (states styled by [data-s]).
 */
export default function Process() {
  const [step, setStep] = useState(0);
  const stepRefs = useRef([]);

  useEffect(() => {
    const mobile = window.matchMedia('(max-width:860px)').matches;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setStep(+e.target.dataset.i)),
      { rootMargin: mobile ? '-58% 0px -30% 0px' : '-40% 0px -45% 0px' }
    );
    stepRefs.current.forEach((s) => s && obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const n = STEPS.length;
  return (
    <section className="process" id="process" aria-labelledby="proc-h">
      <div className="wrap">
        <p className="code" style={{ marginBottom: 14 }}>HOW WE WORK</p>
        <h2 id="proc-h">From scan to surgery, coordinated case by case.</h2>
        <div className="proc">
          <div className="proc-visual" data-s={step} aria-hidden="true">
            <span className="proc-count">0{step + 1} / 0{n}</span>
            <div className="pv-grid"></div>
            <div className="pv-obj">
              <img className="pv-skull" src={img('cranial-skull.webp')} alt="" width="726" height="704" loading="lazy" />
              <div className="pv-pl">
                <img className="pv-plate" src={img('cranial-plate.webp')} alt="" width="726" height="704" loading="lazy" />
                <i className="pv-laser"></i>
              </div>
              <img className="pv-fit" src={img('cranial-fitted.webp')} alt="" width="726" height="704" loading="lazy" />
              <i className="pv-scan"></i>
              <span className="pv-tag t1">Defect margin traced from CT</span>
              <span className="pv-tag t2">Fixation points planned</span>
              <span className="pv-tag t3">Contour mirrored from healthy side</span>
            </div>
            <p className="pv-cap">{STEPS.map(([h, , cap]) => <span key={h}>{cap}</span>)}</p>
            <div className="proc-bar"><i style={{ width: `${((step + 1) / n) * 100}%` }}></i></div>
          </div>
          <div>
            <ol className="steps">
              {STEPS.map(([h, p], i) => (
                <li key={h} className={`step${i === step ? ' on' : ''}`} data-i={i} ref={(el) => (stepRefs.current[i] = el)}>
                  <span className="code">STEP 0{i + 1}</span><h3>{h}</h3><p>{p}</p>
                </li>
              ))}
            </ol>
            <div className="freeze">
              <Lock />
              <div>
                <b>Design freeze</b>
                <p>Every patient-specific case is approved by the operating surgeon before manufacturing release. Nothing is built on an unapproved design, and every revision is logged against the case file.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
