import { useState } from 'react';
import { Check, Copy, Download, ExternalLink, FileText, Github, Linkedin, Mail, Send } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import { profileData } from '../data/profile';
import { buildMailtoUrl } from '../utils/portfolioHelpers';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleMailtoCompose = (event) => {
    event.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      setFormError('Please enter your name and message before opening your email client.');
      return;
    }
    setFormError('');
    const mailtoHref = buildMailtoUrl({
      to: profileData.email,
      subject: subject || 'Research / Academic Portfolio Inquiry',
      senderName,
      senderEmail,
      body: message
    });
    window.location.href = mailtoHref;
  };

  return (
    <>
      <section id="cv" className="section section--alt">
        <div className="container">
          <div className="cv-banner">
            <div className="cv-banner-copy">
              <span className="section-kicker">09. Curriculum Vitae</span>
              <h2 className="section-title" style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2rem)' }}>
                Academic CV & Resume
              </h2>
              <p className="section-subtitle">
                Download a structured summary of Abdullah Al Masum’s academic background, research tracks, and technical toolkit.
              </p>
              <p className="placeholder-note">{profileData.cvStatusNote}</p>
            </div>

            <div className="cv-banner-actions">
              <a
                href={profileData.cvFile}
                download={profileData.cvFileName}
                className="btn btn-primary"
              >
                <Download size={17} aria-hidden="true" />
                <span>Download CV (PDF)</span>
              </a>

              <a
                href={profileData.cvFile}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <FileText size={17} aria-hidden="true" />
                <span>Open PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container">
          <SectionTitle
            kicker="10. Contact"
            title="Academic & Research Inquiries"
            subtitle="Open to undergraduate research collaborations, AI/ML internships, and graduate scholarship opportunities."
          />

          <div className="contact-grid">
            <div className="contact-channels">
              <div className="contact-channel-card">
                <div className="contact-channel-info">
                  <Mail size={20} style={{ color: 'var(--highlight)', flexShrink: 0 }} aria-hidden="true" />
                  <div style={{ minWidth: 0 }}>
                    <span className="contact-channel-label">University Email</span>
                    <a href={`mailto:${profileData.email}`} className="contact-channel-value">
                      {profileData.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ minHeight: '36px', padding: '7px 12px', fontSize: '0.82rem' }}
                  onClick={handleCopyEmail}
                  aria-label="Copy university email address"
                >
                  {copiedEmail ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-card"
              >
                <div className="contact-channel-info">
                  <Github size={20} style={{ color: 'var(--accent-secondary)', flexShrink: 0 }} aria-hidden="true" />
                  <div style={{ minWidth: 0 }}>
                    <span className="contact-channel-label">GitHub</span>
                    <span className="contact-channel-value">github.com/abdullah-621</span>
                  </div>
                </div>
                <ExternalLink size={17} style={{ color: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true" />
              </a>

              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel-card"
              >
                <div className="contact-channel-info">
                  <Linkedin size={20} style={{ color: 'var(--highlight)', flexShrink: 0 }} aria-hidden="true" />
                  <div style={{ minWidth: 0 }}>
                    <span className="contact-channel-label">LinkedIn</span>
                    <span className="contact-channel-value">linkedin.com/in/abdullah65</span>
                  </div>
                </div>
                <ExternalLink size={17} style={{ color: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true" />
              </a>
            </div>

            <form className="contact-form-card" onSubmit={handleMailtoCompose} noValidate>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700 }}>Compose Email</h3>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                Prepares a direct message in your default email application addressed to {profileData.email}.
              </p>

              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className="form-input"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Dr. / Prof. / Recruiter Name"
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Your Email (optional)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className="form-input"
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="name@institution.edu"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  className="form-input"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Research Collaboration / Opportunity"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className="form-textarea"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  required
                />
              </div>

              {formError ? (
                <p role="alert" style={{ fontSize: '0.85rem', color: '#F87171', fontWeight: 500 }}>
                  {formError}
                </p>
              ) : null}

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button type="submit" className="btn btn-primary">
                  <Send size={16} aria-hidden="true" />
                  <span>Open in Email Client</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
