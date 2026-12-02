import { useState } from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail, User } from 'lucide-react';
import { profileData } from '../data/profile';
import NeuralBackground from '../components/NeuralBackground';

export default function Hero({ theme }) {
  const [imgError, setImgError] = useState(false);

  const handleExploreResearch = (event) => {
    event.preventDefault();
    const el = document.getElementById('research');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero">
      <NeuralBackground theme={theme} />
      <div className="hero-glow" aria-hidden="true" />

      <div className="container hero-content">
        <div className="hero-grid">
          <div>
            <p className="hero-kicker">{profileData.affiliation}</p>
            <h1 className="hero-title">{profileData.name}</h1>
            <p className="hero-role">{profileData.title}</p>
            <p className="hero-intro">{profileData.heroIntro}</p>

            <div className="hero-cta-group">
              <a
                href="#research"
                className="btn btn-primary"
                onClick={handleExploreResearch}
              >
                <span>Explore Research</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>

              <a
                href={profileData.cvFile}
                download={profileData.cvFileName}
                className="btn btn-secondary"
              >
                <Download size={17} aria-hidden="true" />
                <span>Download CV</span>
              </a>
            </div>

            <div className="hero-socials">
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
              >
                <Github size={16} aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <span aria-hidden="true" style={{ color: 'var(--border-hover)' }}>·</span>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link"
              >
                <Linkedin size={16} aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <span aria-hidden="true" style={{ color: 'var(--border-hover)' }}>·</span>
              <a
                href={`mailto:${profileData.email}`}
                className="hero-social-link"
              >
                <Mail size={16} aria-hidden="true" />
                <span>{profileData.email}</span>
              </a>
            </div>
          </div>

          <div className="hero-portrait-wrap">
            <div className="hero-portrait-frame">
              <div className="hero-portrait-inner">
                {!imgError && profileData.photo ? (
                  <img
                    src={profileData.photo}
                    alt={profileData.photoAlt}
                    className="hero-portrait-img"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '12px',
                      padding: '24px',
                      textAlign: 'center',
                      color: 'var(--text-secondary)'
                    }}
                  >
                    <User size={48} aria-hidden="true" />
                    <span>Portrait Placeholder — Add photo in src/data/profile.js</span>
                  </div>
                )}

                <div className="hero-portrait-caption">
                  <strong>{profileData.name}</strong>
                  <span>BSc CSE · {profileData.university}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-metrics-strip">
          {profileData.heroHighlights.map((item) => (
            <div key={item.label} className="hero-metric">
              <span className="hero-metric-value tabular-nums">{item.value}</span>
              <span className="hero-metric-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
