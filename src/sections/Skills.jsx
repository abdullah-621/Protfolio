import { BarChart3, Code2, Cpu, Globe, Layers, Sparkles, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import SectionTitle from '../components/SectionTitle';
import { skillsData } from '../data/skills';

const ICON_MAP = {
  Code2,
  BarChart3,
  Layers,
  Cpu,
  Sparkles,
  Globe,
  Wrench
};

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionTitle
          kicker="05. Skills"
          title="Technical Capabilities & Stack"
          subtitle="Core programming languages, AI/ML frameworks, web engineering, and research tooling organized by domain."
        />

        <div className="skills-grid">
          {skillsData.map((group, idx) => {
            const IconComponent = ICON_MAP[group.icon] || Code2;
            return (
              <motion.article
                key={group.id}
                className="skill-card"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
              >
                <div className="skill-card-header">
                  <IconComponent size={19} aria-hidden="true" />
                  <h3 className="skill-card-title">{group.category}</h3>
                </div>

                <ul className="skill-items-list">
                  {group.items.map((item) => (
                    <li key={item} className="skill-item-row">
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
