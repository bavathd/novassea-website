import { useEffect, useRef, useState } from 'react';
import { CONTACT, NAV, img } from '../lib.js';

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const lastY = useRef(0);
  const menuRef = useRef(menuOpen);
  menuRef.current = menuOpen;

  // Solid background after a little scroll; hide while scrolling down past the hero.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 40);
      if (y > window.innerHeight * 0.8 && y > lastY.current + 4 && !menuRef.current) setHidden(true);
      if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu locks page scroll and closes on Escape.
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // Highlight the nav link of the section in view.
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    document.querySelectorAll('main section[id]').forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <>
      <header className={`hdr${solid ? ' solid' : ''}${hidden ? ' hide' : ''}`} id="hdr">
        <div className="wrap">
          <a className="logo" href="#top" aria-label="Novassea home">
            <img className="light" src={img('logo-white.png')} alt="Novassea" width="560" height="157" />
            <img className="dark" src={img('logo-dark.png')} alt="Novassea" width="560" height="157" />
          </a>
          <nav aria-label="Main">
            <ul>
              {NAV.map(([id, label]) => (
                <li key={id}><a href={`#${id}`} className={active === id ? 'active' : undefined}>{label}</a></li>
              ))}
            </ul>
          </nav>
          <div className="cta">
            <a className="tel link" href={CONTACT.tel}>{CONTACT.phone}</a>
            <a className="btn" href="#contact">Discuss a case</a>
            <button
              className="menu-btn"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mnav"
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span></span><span></span>
            </button>
          </div>
        </div>
      </header>
      <div className="mnav" id="mnav" aria-label="Mobile">
        {NAV.map(([id, label]) => <a key={id} href={`#${id}`} onClick={close}>{label}</a>)}
        <a className="btn" href={CONTACT.tel} onClick={close}>Call {CONTACT.phone}</a>
      </div>
    </>
  );
}

/** Sticky call / WhatsApp bar shown on small screens once past the hero. */
export function ActionBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <div className={`abar${show ? ' show' : ''}`} id="abar">
      <a className="btn ghost" style={{ color: 'var(--ink)' }} href={CONTACT.tel}>Call us</a>
      <a className="btn" href={CONTACT.whatsapp} target="_blank" rel="noopener">WhatsApp</a>
    </div>
  );
}
