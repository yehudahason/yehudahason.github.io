import type { Project } from "../projects";
import { ArrowUpRight } from "lucide-react";
import { categoryLabels, translations, type Language } from "../translations";

export default function ProjectCard({
  project,
  language,
}: {
  project: Project;
  language: Language;
}) {
  const { title, description } = language === "he" ? project.he : project;
  const isLatinTitle = language === "he" && !/[\u0590-\u05FF]/.test(title);
  const copy = translations[language];
  const baseUrl = (import.meta as ImportMeta & { env: { BASE_URL: string } })
    .env.BASE_URL;
  return (
    <article className="project-card group">
      <div className={`project-art art-${project.color}`}>
        {project.image ? (
          <img
            src={`${baseUrl}${project.image}`}
            alt={copy.preview(title)}
            className="project-image"
            loading="lazy"
          />
        ) : (
          <>
            <div className="art-grid" aria-hidden="true" />

            <div className="browser-shell" aria-hidden="true">
              <div className="browser-top">
                <span />
                <span />
                <span />
                <div className="browser-address" />
              </div>

              <div className="browser-body">
                <div className="mock-sidebar">
                  <b />
                  <i />
                  <i />
                  <i />
                </div>

                <div className="mock-content">
                  <div className="mock-label" />
                  <div className="mock-heading" />
                  <div className="mock-heading short" />

                  <div className="mock-panels">
                    <div />
                    <div />
                    <div />
                  </div>

                  <div className="mock-line" />
                  <div className="mock-line narrow" />
                </div>
              </div>
            </div>
          </>
        )}

        <span className="project-number">
          {copy.project} / {String(project.id).padStart(2, "0")}
        </span>

        <span className="project-open" aria-hidden="true">
          <ArrowUpRight size={19} />
        </span>
      </div>

      <div className="project-details">
        <div className="project-meta">
          <span>{categoryLabels[language][project.category]}</span>
          <span className="meta-divider" aria-hidden="true">
            ·
          </span>
          <span dir="ltr" lang="en">
            {project.stack.join(" / ")}
          </span>
        </div>

        <div className="project-title-row">
          <h3>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-title-link"
            >
              <bdi lang={isLatinTitle ? "en" : undefined}>{title}</bdi>
              <span className="sr-only"> {copy.opensNewTab}</span>
            </a>
          </h3>

          <span className="title-arrow" aria-hidden="true">
            <ArrowUpRight size={19} />
          </span>
        </div>

        <p>{description}</p>
      </div>
    </article>
  );
}
