import { useState } from 'react';
import { IMPLANTS } from '../data/implants.js';

// [material, standard, where used, implant ids that use it]
const ROWS = [
  ['Ti-6Al-4V ELI (wrought)', 'ASTM F136 · ISO 5832-3', 'Maxillofacial and cranial plates, fixation, condylar components, pelvic constructs', ['maxfac', 'cranial', 'tmj', 'pelvic']],
  ['Ti-6Al-4V ELI (powder bed fusion)', 'ASTM F3001', 'Patient-matched implants and porous lattice structures', ['dental', 'maxfac', 'acetabular', 'pelvic']],
  ['Commercially pure titanium', 'ASTM F67 · Grades 2 / 4', 'Cranial and orbital mesh', ['maxfac', 'cranial']],
  ['Cobalt-chromium-molybdenum', 'ASTM F75 · ASTM F1537', 'TMJ condylar components and bearing surfaces', ['tmj']],
  ['Implant-grade PEEK', 'ASTM F2026', 'Cranial implants and radiolucent components', ['maxfac', 'cranial']],
  ['UHMWPE', 'ASTM F648 · ISO 5834', 'TMJ fossa components and acetabular liners', ['tmj', 'acetabular']],
  ['Implant-grade polymer', 'Biocompatibility to ISO 10993', 'Surgical guides and cutting jigs', ['jig']],
];

export default function Materials() {
  const [pick, setPick] = useState('all');
  const chips = [['all', 'All'], ...IMPLANTS.map((i) => [i.id, i.name])];

  return (
    <section className="materials on-light" id="materials" aria-labelledby="mat-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="code" style={{ marginBottom: 14 }}>MATERIALS</p>
            <h2 id="mat-h">Specified to standard, certified per lot.</h2>
          </div>
          <p>Every lot ships with its material certificate, and grades are confirmed per case against the approved design. Pick an implant to see what it is made from.</p>
        </div>
        <div className="chips" role="group" aria-label="Show materials for an implant">
          <span className="chips-label">Implant</span>
          {chips.map(([k, label]) => (
            <button key={k} className="chip" aria-pressed={pick === k} onClick={() => setPick(k)}>{label}</button>
          ))}
        </div>
        <table className="mtable">
          <thead><tr><th scope="col">Material</th><th scope="col">Standard</th><th scope="col">Where it is used</th></tr></thead>
          <tbody>
            {ROWS.map(([m, s, w, ids]) => {
              const hit = pick === 'all' || ids.includes(pick);
              return (
                <tr key={m} className={!hit ? 'dim' : pick !== 'all' ? 'hit' : undefined}>
                  <td>{m}</td><td>{s}</td><td>{w}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
