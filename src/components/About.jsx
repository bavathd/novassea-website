import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../lib.js';

const STATEMENT =
  'Complex reconstruction in India too often means waiting on an import or settling for an implant that almost fits. We shorten that path without lowering the specification.';
const WORDS = STATEMENT.split(' ');
const FUNCTIONS = ['Sourcing', 'Design', 'Quality documentation', 'Logistics', 'Clinical support'];

export default function About() {
  const ref = useRef(null);
  const [lit, setLit] = useState(0);

  // Words light up one by one as the statement scrolls through the viewport.
  useEffect(() => {
    if (reducedMotion()) { setLit(WORDS.length); return; }
    const onScroll = () => {
      const r = ref.current.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.35)));
      setLit(Math.round(p * WORDS.length));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="about" id="about" aria-labelledby="about-h">
      <div className="wrap">
        <h2 id="about-h" className="code" style={{ fontSize: '.8rem', letterSpacing: '.06em', maxWidth: 'none', marginBottom: 28, fontWeight: 500 }}>
          One accountable partner, from imaging to the operating table
        </h2>
        <p className="statement" ref={ref} aria-label={STATEMENT}>
          {WORDS.map((w, i) => (
            <span key={i} aria-hidden="true"><span className={`w${i < lit ? ' on' : ''}`}>{w}</span>{i < WORDS.length - 1 ? ' ' : ''}</span>
          ))}
        </p>
        <div className="grid">
          <p className="label">Who we are</p>
          <div className="col wide">
            <h3>Design, regulatory and the clinical relationship, held by us.</h3>
            <p>Novassea designs patient-matched reconstruction from the patient's own CT data, for the cases where a standard tray will not fit. Manufacturing runs through ISO&nbsp;13485 certified, CDSCO-licensed partner facilities, so every device meets the same bar whichever line built it.</p>
          </div>
          <div className="col">
            <h3>Mission</h3>
            <p>Make dependable, patient-matched implant reconstruction accessible to Indian hospitals, with complete documentation and one point of accountability from scan to surgery.</p>
            <h3 style={{ marginTop: 22 }}>Vision</h3>
            <p>The reconstruction partner Indian surgeons reach for first when standard trays are not enough.</p>
          </div>
        </div>
        <ul className="functions" aria-label="What we hold end to end">
          {FUNCTIONS.map((f, i) => <li key={f}><b>0{i + 1}</b><span>{f}</span></li>)}
        </ul>
        <p className="functions-note">Five functions, one point of contact, so the right device reaches the right table on time.</p>
      </div>
    </section>
  );
}
