import { useEffect, useState } from 'react';
import Header, { ActionBar } from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Subperiosteal from './components/Subperiosteal.jsx';
import About from './components/About.jsx';
import Implants from './components/Implants.jsx';
import Process from './components/Process.jsx';
import Includes from './components/Includes.jsx';
import Materials from './components/Materials.jsx';
import Manufacturing from './components/Manufacturing.jsx';
import Quality from './components/Quality.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  // Implant pre-selected in the enquiry form by any "Enquire" / "Discuss" button.
  const [enquiry, setEnquiry] = useState('Not sure yet');

  // Triggers the entrance transitions (.loaded in styles.css).
  useEffect(() => {
    const id = requestAnimationFrame(() => document.body.classList.add('loaded'));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Subperiosteal onEnquire={setEnquiry} />
        <About />
        <Implants onEnquire={setEnquiry} />
        <Process />
        <Includes />
        <Materials />
        <Manufacturing />
        <Quality />
        <Contact implant={enquiry} onImplantChange={setEnquiry} />
      </main>
      <Footer />
      <ActionBar />
    </>
  );
}
