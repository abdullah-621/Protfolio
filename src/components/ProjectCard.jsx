import { ArrowUpRight, Eye, Github } from 'lucide-react';

export default function ProjectCard({ project, onOpenDetails }) {
  return (
    <article className="project-card">
      <div className="card-visual-frame">
        <img
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      <div className="project-card-body">
        <div className="meta-inline">
          <span className="meta-inline-highlight">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span>{project.status}</span>
        </div>

        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-desc">{project.description}</p>

        <div className="project-tech-line">
          {project.technologies.join(' · ')}
        </div>

        <div className="project-card-actions">
          <div className="project-links-row">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
                aria-label={`GitHub repository for ${project.title}`}
              >
                <Github size={15} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            ) : null}

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
                aria-label={`Live demo for ${project.title}`}
              >
                <span>Live Demo</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            style={{ minHeight: '36px', padding: '7px 14px', fontSize: '0.84rem' }}
            onClick={() => onOpenDetails(project)}
          >
            <Eye size={14} aria-hidden="true" />
            <span>View Details</span>
          </button>
        </div>
      </div>
    </article>
  );
}
