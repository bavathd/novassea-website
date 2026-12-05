import { Check } from './Icons.jsx';

const POINTS = [
  ['Licensed manufacturing', 'Produced at ISO 13485 certified, CDSCO-licensed partner facilities under a documented quality agreement.'],
  ['Lot traceability', 'Every device carries a lot number traceable to its material certificate, process records and release documentation.'],
  ['Design controls', 'Patient-matched designs are developed under documented design controls, with risk management to ISO 14971.'],
  ['Verified to standard', 'Designs are verified against the device standards for their category, with test evidence held on file.'],
  ['Sterile-ready supply', 'Terminally sterilised under validated protocols in tamper-evident packaging, with sterility documentation per pack.'],
  ['Named clinical contact', 'One point of contact per institution, from case planning through post-operative follow-up.'],
];
const DOCS = ['Certificate of conformity', 'Material certificate', 'Sterilisation certificate', 'Lot traceability record', 'Instructions for use'];

export default function Quality() {
  return (
    <section className="quality" id="quality" aria-labelledby="q-h">
      <div className="wrap">
        <p className="code" style={{ marginBottom: 14 }}>QUALITY AND REGULATORY</p>
        <h2 id="q-h">Built on documentation, not shortcuts.</h2>
        <div className="q-grid">
          {POINTS.map(([h, p], i) => <article className="q" key={h}><b>0{i + 1}</b><h3>{h}</h3><p>{p}</p></article>)}
        </div>
        <div className="docs">
          <h3>Documentation supplied with every lot</h3>
          <ul>{DOCS.map((d) => <li key={d}><Check />{d}</li>)}</ul>
        </div>
        <p className="fine">Regulatory paperwork for tender and procurement files is available on request. Specifications are indicative: ranges describe the configurations Novassea supplies and are confirmed per order against the approved design and the manufacturing partner's validated catalogue. Availability may vary by state. For use by healthcare institutions and professionals.</p>
      </div>
    </section>
  );
}
