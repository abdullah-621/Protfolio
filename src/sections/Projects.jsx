import { useMemo, useState } from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import Modal from '../components/Modal';
import ProjectCard from '../components/ProjectCard';
import SectionTitle from '../components/SectionTitle';
import { projectCategories, projectsData } from '../data/projects';
import { filterProjectsByCategory, getCategoryCounts } from '../utils/portfolioHelpers';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const counts = useMemo(
    () => getCategoryCounts(projectsData, projectCategories),
    []
  );

  const filteredProjects = useMemo(
    () => filterProjectsByCategory(projectsData, activeCategory),
    [activeCategory]
  );

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle
          kicker="04. Projects"
          title="Engineering & Research Implementations"
          subtitle="Filterable showcase of machine learning prototypes, NLP tooling, and frontend systems managed in src/data/projects.js."
        />

        <div className="filter-bar">
          <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category} ({counts[category] || 0})
                </button>
              );
            })}
          </div>

          <span className="filter-count tabular-nums" data-testid="projects-showing-count">
            Showing {filteredProjects.length} of {projectsData.length} projects
          </span>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenDetails={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="about-panel" style={{ textAlign: 'center', padding: '48px 24px' }}>
            <p style={{ color: 'var(--text-secondary)' }}>
              No projects match this category yet.
            </p>
            <div>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setActiveCategory('All')}
              >
                Show All Projects
              </button>
            </div>
          </div>
        )}
      </div>

      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || ''}
        subtitle={selectedProject ? `${selectedProject.category} · ${selectedProject.status}` : ''}
        footer={
          <>
            {selectedProject?.githubUrl ? (
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Github size={16} aria-hidden="true" />
                <span>View GitHub</span>
              </a>
            ) : null}
            {selectedProject?.demoUrl ? (
              <a
                href={selectedProject.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            ) : null}
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setSelectedProject(null)}
            >
              Close
            </button>
          </>
        }
      >
        {selectedProject ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div className="modal-visual">
              <img
                src={selectedProject.thumbnail}
                alt={selectedProject.thumbnailAlt}
                referrerPolicy="no-referrer"
                style={{ width: '100%', height: 'auto' }}
              />
            </div>

            <div>
              <p className="modal-section-label">Summary</p>
              <p className="modal-body-text">{selectedProject.description}</p>
            </div>

            <div>
              <p className="modal-section-label">Architecture & Implementation Notes</p>
              <p className="modal-body-text">{selectedProject.details}</p>
            </div>

            <div>
              <p className="modal-section-label">Technologies</p>
              <p className="mono" style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>
                {selectedProject.technologies.join(' · ')}
              </p>
            </div>
          </div>
        ) : null}
      </Modal>
    </section>
  );
}
