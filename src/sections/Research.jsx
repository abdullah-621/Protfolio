import { useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';
import Modal from '../components/Modal';
import SectionTitle from '../components/SectionTitle';
import { researchData } from '../data/research';

export default function Research() {
  const [selectedResearch, setSelectedResearch] = useState(null);

  return (
    <section id="research" className="section section--alt">
      <div className="container">
        <SectionTitle
          kicker="03. Research"
          title="Research Interests & Ongoing Investigations"
          subtitle="Applied deep learning, multi-branch CNN feature fusion, and low-resource Bangla conversational datasets."
        />

        <div className="research-grid">
          {researchData.map((item, idx) => (
            <motion.article
              key={item.id}
              className="research-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
            >
              <div className="card-visual-frame">
                <img
                  src={item.image}
                  alt={item.imageAlt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              <div className="research-card-body">
                <div className="meta-inline">
                  <span className="meta-inline-highlight">{item.area}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.status}</span>
                </div>

                <h3 className="research-card-title">{item.title}</h3>
                <p className="research-card-desc">{item.description}</p>

                <p className="research-card-method">
                  <strong>Methodology Focus:</strong> {item.methodology}
                </p>

                <div className="research-card-footer">
                  {item.paperUrl ? (
                    <a
                      href={item.paperUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      <span>Read Paper</span>
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                  ) : (
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                      {item.paperLabel}
                    </span>
                  )}

                  <button
                    type="button"
                    className="btn btn-secondary"
                    style={{ minHeight: '36px', padding: '7px 14px', fontSize: '0.84rem' }}
                    onClick={() => setSelectedResearch(item)}
                  >
                    <BookOpen size={14} aria-hidden="true" />
                    <span>View Scope</span>
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedResearch)}
        onClose={() => setSelectedResearch(null)}
        title={selectedResearch?.title || ''}
        subtitle={selectedResearch ? `${selectedResearch.area} · ${selectedResearch.status}` : ''}
        footer={
          <>
            {selectedResearch?.paperUrl ? (
              <a
                href={selectedResearch.paperUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>Open Manuscript</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ) : null}
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setSelectedResearch(null)}
            >
              Close
            </button>
          </>
        }
      >
        {selectedResearch ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="modal-visual">
              <img
                src={selectedResearch.image}
                alt={selectedResearch.imageAlt}
                referrerPolicy="no-referrer"
                style={{ width: '100%', height: 'auto' }}
              />
            </div>

            <div>
              <p className="modal-section-label">Problem Overview</p>
              <p className="modal-body-text">{selectedResearch.description}</p>
            </div>

            <div>
              <p className="modal-section-label">Methodology</p>
              <p className="modal-body-text">{selectedResearch.methodology}</p>
            </div>

            <div>
              <p className="modal-section-label">Research Scope & Status</p>
              <p className="modal-body-text">{selectedResearch.scopeNotes}</p>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
