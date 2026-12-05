import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { IMPLANTS, CASES } from '../data/implants.js';
import { img, reducedMotion } from '../lib.js';
import { ArrowLeft, ArrowRight } from './Icons.jsx';

const PANELS = [['ov', 'Overview'], ['sp', 'Specification'], ['mt', 'Materials']];

/** Restarts the .fade-swap animation on an element. */
const swapAnim = (el) => {
  if (!el || reducedMotion()) return;
  el.classList.remove('fade-swap'); void el.offsetWidth; el.classList.add('fade-swap');
};

export default function Implants({ onEnquire }) {
  const [cur, setCur] = useState(0);
  const [imgIdx, setImgIdx] = useState(0);
  const [panel, setPanel] = useState('ov');
  const [filter, setFilter] = useState('all');
  const tabsRef = useRef([]);
  const detailsRef = useRef(null);
  const panelRef = useRef(null);
  const im = IMPLANTS[cur];

  const select = (i, user) => {
    setCur(i); setImgIdx(0); setPanel('ov');
    if (user) swapAnim(detailsRef.current);
  };

  const onTabKey = (e) => {
    const n = IMPLANTS.length;
    const map = { ArrowDown: (cur + 1) % n, ArrowRight: (cur + 1) % n, ArrowUp: (cur - 1 + n) % n, ArrowLeft: (cur - 1 + n) % n, Home: 0, End: n - 1 };
    if (!(e.key in map)) return;
    e.preventDefault();
    select(map[e.key], true);
    tabsRef.current[map[e.key]]?.focus();
  };

  const pickCase = (k) => {
    setFilter(k);
    if (k !== 'all' && !im.tags.includes(k)) {
      const first = IMPLANTS.findIndex((x) => x.tags.includes(k));
      if (first >= 0) select(first, true);
    }
  };

  const pickPanel = (p) => { setPanel(p); requestAnimationFrame(() => swapAnim(panelRef.current)); };

  return (
    <section className="implants on-light" id="implants" aria-labelledby="imp-h">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <p className="code" style={{ marginBottom: 14 }}>PATIENT-SPECIFIC IMPLANTS · {String(IMPLANTS.length).padStart(2, '0')} SYSTEMS</p>
            <h2 id="imp-h" style={{ maxWidth: '13ch' }}>One patient. One design. One fit.</h2>
          </div>
          <p>For dental rehabilitation on deficient bone, severe bone loss, tumour resection, revision surgery, congenital deformity and post-traumatic defects. Pick a case type to see which implants answer it.</p>
        </div>

        <div className="chips" role="group" aria-label="Filter by indication">
          <span className="chips-label">Case type</span>
          {CASES.map(([k, label]) => (
            <button key={k} className="chip" aria-pressed={filter === k} onClick={() => pickCase(k)}>{label}</button>
          ))}
        </div>

        <div className="explorer">
          <div className="ilist" role="tablist" aria-label="Implants" onKeyDown={onTabKey}>
            {IMPLANTS.map((x, i) => (
              <button
                key={x.id}
                ref={(el) => (tabsRef.current[i] = el)}
                className={`itab${filter !== 'all' && !x.tags.includes(filter) ? ' dim' : ''}`}
                role="tab" id={`tab-${x.id}`} aria-controls="stage"
                aria-selected={i === cur} tabIndex={i === cur ? 0 : -1}
                onClick={() => select(i, true)}
              >
                <span className="n">0{i + 1}{x.feature && <em className="feat">Featured</em>}<ArrowRight className="ar" /></span>
                <span className="t">{x.name}<small>{x.short}</small></span>
              </button>
            ))}
          </div>

          <div className="stage" id="stage" role="tabpanel" aria-live="polite" aria-labelledby={`tab-${im.id}`}>
            <Viewer
              implant={im} index={imgIdx} onIndex={setImgIdx}
              onPrev={() => select((cur - 1 + IMPLANTS.length) % IMPLANTS.length, true)}
              onNext={() => select((cur + 1) % IMPLANTS.length, true)}
            />
            <div className="details" ref={detailsRef}>
              <span className="code">{im.code}</span>
              <h3>{im.name}</h3>
              <p className="tag">{im.tag}</p>
              {im.hl && <div className="hl"><b>{im.hl[0]}</b><p>{im.hl[1]}</p></div>}
              <div className="seg" role="tablist" aria-label={`${im.name} details`}>
                {PANELS.map(([k, label]) => (
                  <button key={k} role="tab" aria-selected={panel === k} onClick={() => pickPanel(k)}>{label}</button>
                ))}
              </div>
              <div className="panel" ref={panelRef}>
                {panel === 'ov' && <><p>{im.body}</p><p className="ind"><b>INDICATIONS</b>{im.ind}</p></>}
                {panel === 'sp' && (
                  <table className="spec"><tbody>
                    {im.specs.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}
                  </tbody></table>
                )}
                {panel === 'mt' && <>
                  <div className="mrow"><b>MATERIALS</b>{im.materials}</div>
                  <div className="mrow"><b>STANDARDS</b>{im.standards}</div>
                </>}
              </div>
              <a className="btn enquire" href="#contact" onClick={() => onEnquire(im.name)}>Enquire about this implant <ArrowRight /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Image stage: cross-fades between images, hover loupe zoom, thumbnails, prev/next implant. */
function Viewer({ implant, index, onIndex, onPrev, onNext }) {
  const [src, alt, fit] = implant.imgs[index];
  const [layers, setLayers] = useState([]);
  const keyRef = useRef(0);
  const pending = useRef(0);
  const layerEls = useRef({});
  const viewerRef = useRef(null);
  const [zoom, setZoom] = useState(null);

  // Once the new layer is in the DOM at opacity 0, flush styles so the fade-in transition runs.
  useLayoutEffect(() => {
    const key = pending.current;
    const el = layerEls.current[key];
    if (!key || !el) return;
    pending.current = 0;
    void el.offsetWidth;
    setLayers((ls) => ls.map((l) => ({ ...l, out: l.key !== key })));
  }, [layers]);

  // Add the new image faded out, then fade it in over the old one and drop the old one.
  useEffect(() => {
    const key = ++keyRef.current;
    let cancelled = false, done = false;
    const go = () => {
      if (cancelled || done) return;
      done = true;
      pending.current = key;
      setLayers((ls) => [...ls, { key, src, alt, fit, out: true }]);
      setTimeout(() => setLayers((ls) => ls.filter((l) => l.key >= key)), 650);
    };
    // Swap once the image has loaded (or failed), with a timeout so a slow image never blocks the change.
    const pre = new Image();
    pre.onload = pre.onerror = go;
    pre.src = img(`${src}.webp`);
    const fallback = setTimeout(go, 1200);
    return () => { cancelled = true; clearTimeout(fallback); };
  }, [src, alt, fit]);

  const canZoom = typeof window !== 'undefined' && window.matchMedia('(hover:hover)').matches && !reducedMotion();
  const onMove = (e) => {
    if (!canZoom) return;
    if (e.target.closest('button')) { setZoom(null); return; }
    const r = viewerRef.current.getBoundingClientRect();
    setZoom(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  const top = layers[layers.length - 1];
  return (
    <div
      className={`viewer${zoom ? ' zoom' : ''}`} ref={viewerRef}
      style={{ background: fit === 'c' ? '#fff' : undefined }}
      onMouseMove={onMove} onMouseLeave={() => setZoom(null)}
    >
      {layers.map((l) => (
        <img
          key={l.key}
          ref={(el) => { if (el) layerEls.current[l.key] = el; else delete layerEls.current[l.key]; }}
          className={`${l.out ? 'out' : ''}${l === top ? ' cur' : ''}`}
          src={img(`${l.src}.webp`)} alt={l.alt}
          style={{
            ...(l.fit === 'c' ? { objectFit: 'contain', padding: '6%' } : null),
            ...(l === top && zoom ? { transformOrigin: zoom, transform: 'scale(1.7)' } : null),
          }}
        />
      ))}
      <span className="zoom-hint" aria-hidden="true">Hover to inspect</span>
      <div className="thumbs">
        {implant.imgs.length > 1 && implant.imgs.map(([s, a], k) => (
          <button key={s} aria-label={`View ${k + 1}: ${a}`} aria-current={k === index} onClick={() => onIndex(k)}>
            <img src={img(`${s}.webp`)} alt="" />
          </button>
        ))}
      </div>
      <div className="nav-arrows">
        <button aria-label="Previous implant" onClick={onPrev}><ArrowLeft /></button>
        <button aria-label="Next implant" onClick={onNext}><ArrowRight className="" /></button>
      </div>
    </div>
  );
}
