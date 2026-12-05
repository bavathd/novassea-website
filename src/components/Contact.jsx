import { useRef, useState } from 'react';
import { IMPLANTS } from '../data/implants.js';
import { CONTACT } from '../lib.js';
import { WhatsApp } from './Icons.jsx';

const EMPTY = { name: '', hospital: '', role: '', city: '', phone: '', email: '', message: '' };

export default function Contact({ implant, onImplantChange }) {
  const [f, setF] = useState(EMPTY);
  const [bad, setBad] = useState({});
  const [status, setStatus] = useState(null);
  const via = useRef('wa');
  const formRef = useRef(null);

  const set = (k) => (e) => {
    setF({ ...f, [k]: e.target.value });
    if (bad[k] || ((k === 'phone' || k === 'email') && bad.phone)) setBad({ ...bad, [k]: false, ...(k === 'phone' || k === 'email' ? { phone: false, email: false } : {}) });
  };

  // Builds the enquiry and opens WhatsApp or the email app with it filled in.
  const submit = (e) => {
    e.preventDefault();
    const v = Object.fromEntries(Object.entries(f).map(([k, x]) => [k, x.trim()]));
    const noContact = !v.phone && !v.email;
    const errs = { name: !v.name, hospital: !v.hospital, phone: noContact, email: noContact };
    setBad(errs);
    if (Object.values(errs).some(Boolean)) {
      setStatus(null);
      requestAnimationFrame(() => formRef.current.querySelector('.bad input, .bad select')?.focus());
      return;
    }
    const lines = [
      'Case enquiry via novassea.com',
      `Name: ${v.name}`, `Hospital: ${v.hospital}`,
      v.role && `Specialty: ${v.role}`, v.city && `City: ${v.city}`,
      v.phone && `Phone: ${v.phone}`, v.email && `Email: ${v.email}`,
      `Implant: ${implant}`, v.message && `\nCase: ${v.message}`,
    ].filter(Boolean).join('\n');
    const wa = via.current === 'wa';
    const url = wa
      ? `${CONTACT.whatsapp}?text=${encodeURIComponent(lines)}`
      : `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Case enquiry: ${implant} · ${v.hospital}`)}&body=${encodeURIComponent(lines)}`;
    try { wa ? window.open(url, '_blank', 'noopener') : (window.location.href = url); } catch { /* fall back to the link below */ }
    setStatus({ url, app: wa ? 'WhatsApp' : 'your email app', label: wa ? 'open WhatsApp' : 'open the email', wa });
  };

  const field = (k, label, props = {}, err) => (
    <div className={`f${bad[k] ? ' bad' : ''}`}>
      <label htmlFor={`f-${k}`}>{label}</label>
      <input id={`f-${k}`} name={k} value={f[k]} onChange={set(k)} {...props} />
      {err && <span className="err">{err}</span>}
    </div>
  );

  return (
    <section className="contact" id="contact" aria-labelledby="c-h">
      <div className="wrap contact-grid">
        <div>
          <p className="code" style={{ marginBottom: 14, color: 'var(--sage)' }}>CONTACT</p>
          <h2 id="c-h">Bring us the case a standard tray can't fit.</h2>
          <p className="lede">Case planning, procurement, tender documentation or rate contracts. Speak to us directly.</p>
          <div className="cdetails">
            <a href={CONTACT.tel}><b>PHONE</b><span>{CONTACT.phone}</span></a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener"><b>WHATSAPP</b><span>Message us on WhatsApp</span></a>
            <a href={`mailto:${CONTACT.email}`}><b>EMAIL</b><span>{CONTACT.email}</span></a>
            <a className="addr" href="https://www.google.com/maps/search/?api=1&query=Poonga+Nagar+Peelamedu+Coimbatore+641014" target="_blank" rel="noopener">
              <b>OFFICE</b><span>Plot No. 358, 1st floor, Poonga Nagar, Civil Aerodrome Post, Peelamedu, Coimbatore 641014</span>
            </a>
            <div><b>WEB</b><span>novassea.com</span></div>
          </div>
        </div>

        <form className="form" ref={formRef} noValidate onSubmit={submit}>
          <h3>Send a case enquiry</h3>
          <p>Tell us about the case. We'll reply with next steps, including how to share the DICOM study.</p>
          <div className="fgrid">
            {field('name', 'Your name', { autoComplete: 'name', required: true }, 'Please add your name.')}
            {field('hospital', 'Hospital', { autoComplete: 'organization', required: true }, 'Please add the hospital.')}
            {field('role', <>Specialty <small>(optional)</small></>, { placeholder: 'Neurosurgery, OMFS, Orthopaedics…' })}
            {field('city', 'City', { autoComplete: 'address-level2' })}
            {field('phone', 'Phone', { type: 'tel', autoComplete: 'tel', inputMode: 'tel' }, 'Add a phone number or an email.')}
            {field('email', 'Email', { type: 'email', autoComplete: 'email' }, 'Add a phone number or an email.')}
            <div className="f full">
              <label htmlFor="f-implant">Implant</label>
              <select id="f-implant" name="implant" value={implant} onChange={(e) => onImplantChange(e.target.value)}>
                <option value="Not sure yet">Not sure yet</option>
                {IMPLANTS.map((i) => <option key={i.id}>{i.name}</option>)}
              </select>
            </div>
            <div className="f full">
              <label htmlFor="f-message">About the case <small>(no patient names, please)</small></label>
              <textarea id="f-message" name="message" value={f.message} onChange={set('message')} placeholder="Indication, side, planned surgery date, imaging available…" />
            </div>
          </div>
          <div className="send">
            <button className="btn" type="submit" onClick={() => (via.current = 'wa')}><WhatsApp />Send on WhatsApp</button>
            <button className="btn ghost" type="submit" onClick={() => (via.current = 'mail')}>Send by email</button>
          </div>
          <p className="hint">Opens WhatsApp or your email app with the details filled in, ready to send.</p>
          <p className="status" role="status">
            {status && <>
              Your enquiry is ready in {status.app}. Press send there to reach us. If nothing opened,{' '}
              <a className="link" href={status.url} target="_blank" rel="noopener">{status.label}</a> or write to {CONTACT.email}.
            </>}
          </p>
        </form>
      </div>
    </section>
  );
}
