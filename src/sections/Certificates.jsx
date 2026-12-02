import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import Modal from '../components/Modal';
import SectionTitle from '../components/SectionTitle';
import { certificatesData } from '../data/achievements';

export default function Certificates() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  return (
    <section id="certificates" className="section">
      <div className="container">
        <SectionTitle
          kicker="08. Certificates"
          title="Credentials & Certificate Gallery"
          subtitle="Select any certificate card to open a larger preview. Replace placeholder entries in src/data/achievements.js and public/assets/certificates/."
        />

        <div className="certificates-grid">
          {certificatesData.map((cert) => (
            <button
              key={cert.id}
              type="button"
              className="certificate-card"
              onClick={() => setSelectedCertificate(cert)}
              aria-label={`Preview certificate: ${cert.title}`}
            >
              <div className="card-visual-frame" style={{ width: '100%' }}>
                <img
                  src={cert.image}
                  alt={cert.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <div className="certificate-card-body">
                <div className="meta-inline">
                  <span className="meta-inline-highlight">{cert.organization}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{cert.date}</span>
                </div>
                <span className="certificate-title">{cert.title}</span>
                <span
                  className="text-link"
                  style={{ marginTop: '6px', fontSize: '0.84rem' }}
                >
                  <Maximize2 size={14} aria-hidden="true" />
                  <span>Open Preview</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedCertificate)}
        onClose={() => setSelectedCertificate(null)}
        title={selectedCertificate?.title || ''}
        subtitle={
          selectedCertificate
            ? `${selectedCertificate.organization} · ${selectedCertificate.date}`
            : ''
        }
        footer={
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setSelectedCertificate(null)}
          >
            Close Preview
          </button>
        }
      >
        {selectedCertificate ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="modal-visual">
              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.imageAlt}
                referrerPolicy="no-referrer"
                style={{ width: '100%', height: 'auto' }}
              />
            </div>
            <p className="placeholder-note">{selectedCertificate.credentialNote}</p>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
