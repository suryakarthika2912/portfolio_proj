import { useState } from 'react';
import CityScene from './components/CityScene.jsx';
import { buildings } from './data/buildings.js';

const links = [
  ['ABOUT', 'about'], ['SKILLS', 'skills'], ['PROJECTS', 'admission'], ['EDUCATION', 'education'],
];

export default function App() {
  const [selected, setSelected] = useState('admission');
  const current = buildings.find((building) => building.id === selected) ?? buildings[0];

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#home">SURYA<span> / </span>SKYLINE</a>
        <nav aria-label="Main navigation">
          {links.map(([label, id]) => (
            <button key={id} className={selected === id ? 'nav-active' : ''} onClick={() => setSelected(id)}>{label}</button>
          ))}
        </nav>
        <a className="contact-link" href="https://github.com/suryakarthika2912" target="_blank" rel="noreferrer">GITHUB ↗</a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> DIGITAL CITY / PORTFOLIO 2026</p>
          <h1>BUILDING<br /><em>THE FUTURE.</em></h1>
          <p className="intro">Hi, I’m Surya — an Artificial Intelligence & Machine Learning engineering student, curious developer, and lifelong learner.</p>
          <div className="hero-actions">
            <button className="gold-button" onClick={() => setSelected('admission')}>EXPLORE THE CITY <span>↗</span></button>
            <a href="https://github.com/suryakarthika2912" target="_blank" rel="noreferrer">VIEW GITHUB ↗</a>
          </div>
          <div className="coordinates"><span>11°00' N</span><i /> <span>76°58' E</span><i /> <span>INDIA</span></div>
        </div>
        <div className="hero-art"><CityScene /></div>
        <div className="hero-index"><span>01</span> / 07 <small>DISCOVER THE DISTRICTS</small></div>
      </section>

      <section className="district">
        <div className="district-heading">
          <div><p className="eyebrow">CITY DIRECTORY / SELECTED DISTRICT</p><h2>{current.name}<span>.</span></h2></div>
          <p className="district-number">{current.number} <span>/ 07</span></p>
        </div>
        <div className="district-content">
          <div><p className="district-subtitle">{current.subtitle}</p><p className="district-description">{current.description}</p></div>
          <div className="district-selector">
            {buildings.map((building) => (
              <button key={building.id} onClick={() => setSelected(building.id)} className={selected === building.id ? 'selected' : ''}>
                <span>{building.number}</span>{building.name}<b>↗</b>
              </button>
            ))}
          </div>
        </div>
      </section>

      <footer><span>© {new Date().getFullYear()} SURYA SKYLINE</span><span>DESIGNED IN MIDNIGHT BLUE & GOLD</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
