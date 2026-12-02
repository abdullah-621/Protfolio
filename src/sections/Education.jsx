import { motion } from 'motion/react';
import SectionTitle from '../components/SectionTitle';
import { educationData } from '../data/education';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionTitle
          kicker="02. Education"
          title="Academic Background"
          subtitle="Formal computer science training paired with verified undergraduate academic standing."
        />

        <div className="education-grid">
          {educationData.degrees.map((item) => (
            <motion.article
              key={item.id}
              className="edu-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35 }}
            >
              <div className="edu-card-meta">
                <span className="meta-inline-highlight">{item.level}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{item.period}</span>
              </div>

              <div>
                <h3 className="edu-card-degree">{item.degree}</h3>
                <p className="edu-card-school">{item.institution}</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
                  {item.department}
                </p>
              </div>

              <div className="edu-details-grid">
                {item.details.map((detail) => (
                  <div key={detail.label}>
                    <span className="edu-detail-label">{detail.label}</span>
                    <span className="edu-detail-value tabular-nums">{detail.value}</span>
                  </div>
                ))}
              </div>

              <p className={item.isPlaceholder ? 'placeholder-note' : 'research-card-desc'}>
                {item.note}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
