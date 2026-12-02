import { Github, Linkedin, Mail } from 'lucide-react';
import { profileData } from '../data/profile';
import { NAV_ITEMS } from './Navbar';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-brand">
            <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem' }}>
              {profileData.name}
            </strong>
            <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
              {profileData.title} · {profileData.university}
            </span>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            {NAV_ITEMS.map((item) => (
              <a key={item.id} href={`#${item.id}`}>
                {item.label}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <a
              href={`mailto:${profileData.email}`}
              className="icon-btn"
              aria-label="Email Abdullah Al Masum"
            >
              <Mail size={17} aria-hidden="true" />
            </a>
            <a
              href={profileData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="Abdullah Al Masum on GitHub"
            >
              <Github size={17} aria-hidden="true" />
            </a>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label="Abdullah Al Masum on LinkedIn"
            >
              <Linkedin size={17} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span className="tabular-nums">
            © {currentYear} {profileData.name}. All rights reserved.
          </span>
          <span>BSc in Computer Science and Engineering · Southeast University</span>
        </div>
      </div>
    </footer>
  );
}
