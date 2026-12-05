const ITEMS = [
  "Anatomical modelling from the hospital's CT data (DICOM)",
  'Implant design reviewed with the operating surgeon before release',
  'Case-specific design verification',
  'A printed anatomical model for pre-operative rehearsal',
  'Matched instrumentation and, where applicable, surgical guides',
  'Sterile-ready delivery with full lot documentation',
  'On-call technical support for the case',
];

export default function Includes() {
  return (
    <section className="includes" id="includes" aria-labelledby="inc-h">
      <div className="wrap">
        <p className="code" style={{ marginBottom: 14, color: 'var(--sage)' }}>IN EVERY CASE</p>
        <h2 id="inc-h">What arrives with every patient-specific implant.</h2>
        <p className="lede" style={{ marginTop: 18 }}>The implant is one part of the set. The rest is what lets the team rehearse, place it as planned, and file the paperwork.</p>
        <div className="inc-grid">
          {ITEMS.map((t, i) => <div className="inc" key={t}><b>0{i + 1}</b><span>{t}</span></div>)}
          <div className="inc strap"><span>One patient.<br />One design.<br />One fit.</span></div>
        </div>
      </div>
    </section>
  );
}
