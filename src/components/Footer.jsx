import { img } from '../lib.js';

const LINKS = [['implants', 'Implants'], ['process', 'Process'], ['materials', 'Materials'], ['manufacturing', 'Manufacturing'], ['quality', 'Quality'], ['contact', 'Contact']];

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="top">
          <div>
            <img src={img('logo-white.png')} alt="Novassea" width="560" height="157" loading="lazy" />
            <p>ADVANCING POSSIBILITIES</p>
          </div>
          <nav aria-label="Footer">
            {LINKS.map(([id, label]) => <a key={id} className="link" href={`#${id}`}>{label}</a>)}
          </nav>
        </div>
        <div className="bot">
          <span>© {new Date().getFullYear()} Novassea · Coimbatore, India</span>
          <span>For use by healthcare institutions and professionals. Product availability may vary by state.</span>
        </div>
      </div>
    </footer>
  );
}
