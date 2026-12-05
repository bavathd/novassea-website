import { useEffect, useState } from 'react';
import { img } from '../lib.js';
import { Plus } from './Icons.jsx';

// [process, description, materials, photo]
const PROCESSES = [
  ['Additive manufacturing', 'Patient-matched geometry and porous structures that cannot be machined.', 'Ti-6Al-4V ELI (PBF)', 'additive'],
  ['Precision CNC', 'Bearing surfaces, threads and close-tolerance features.', 'Ti-6Al-4V ELI · Co-Cr-Mo', 'cnc'],
  ['Porous lattice structures', 'Bone-contacting surfaces designed for osseointegration.', 'Ti-6Al-4V ELI', 'additive'],
  ['Wire and die-sink EDM', 'Fine-detail cutting on complex profiles.', 'Titanium · Co-Cr-Mo', 'cnc'],
  ['Injection moulding', 'Polymer components produced at scale.', 'PEEK · UHMWPE', 'additive'],
  ['Surface treatment', 'Anodising, blasting and etching to the specified surface condition.', 'Titanium alloys', 'additive'],
];
const ALT = { additive: 'Laser powder bed fusion building titanium parts', cnc: 'Precision CNC machining of a titanium component' };

export default function Manufacturing() {
  const [open, setOpen] = useState(0);
  const [photo, setPhoto] = useState('additive');
  const [visible, setVisible] = useState(true);

  // Fade the photo out, swap it, fade back in when the open process needs a different one.
  useEffect(() => {
    if (open < 0) return;
    const want = PROCESSES[open][3];
    if (want === photo) return;
    setVisible(false);
    const t = setTimeout(() => setPhoto(want), 250);
    return () => clearTimeout(t);
  }, [open, photo]);

  return (
    <section className="mfg" id="manufacturing" aria-labelledby="mfg-h">
      <div className="wrap">
        <p className="code" style={{ marginBottom: 14, color: 'var(--sage)' }}>MANUFACTURING</p>
        <h2 id="mfg-h">The processes behind every set.</h2>
        <p className="lede" style={{ marginTop: 18 }}>Geometry that only fits one patient needs processes that can make one-offs to implant tolerances. Matched instrumentation ships with every patient-specific set.</p>
        <div className="mfg-grid">
          <div className="mfg-photo">
            <img
              src={img(`${photo}.webp`)} alt={ALT[photo]} loading="lazy" width="650" height="366"
              style={{ opacity: visible ? 1 : 0 }} onLoad={() => setVisible(true)}
            />
          </div>
          <div>
            <ul className="plist">
              {PROCESSES.map(([name, desc, mat], i) => (
                <li key={name} className={open === i ? 'open' : undefined}>
                  <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                    <span>{name}</span><i className="pm"><Plus /></i>
                  </button>
                  <div className="pb"><div><p>{desc}</p><small>{mat}</small></div></div>
                </li>
              ))}
            </ul>
            <p className="partner"><i></i>ISO 13485 certified, CDSCO-licensed partner facilities, under a documented quality agreement.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
