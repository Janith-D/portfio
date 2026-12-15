"use client";

import { useEffect, useRef, useState } from "react";
import { projects as defaultProjects } from "@/data";
import { ProjectItem } from "@/types";
import {
  Layers,
  ArrowUpRight,
  Maximize2,
  X,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Cpu,
  Zap,
  ShieldCheck,
  Cloud,
  Clock,
} from "lucide-react";

/**
 * Pixel-perfect Lucide-spec SVG GitHub brand icon
 */
function GithubIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

interface FeaturedProjectsProps {
  data?: ProjectItem[];
}

export function FeaturedProjects({ data = defaultProjects }: FeaturedProjectsProps) {
  const [expandedMap, setExpandedMap] = useState<Record<number, boolean>>({});
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [activePreview, setActivePreview] = useState<{
    src: string;
    alt: string;
    title: string;
  } | null>(null);

  useEffect(() => {
    if (!activePreview) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePreview(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activePreview]);

  const toggleExpanded = (index: number) => {
    const isCollapsing = !!expandedMap[index];
    setExpandedMap((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));

    // Keep the user anchored on the collapsed project card instead of jumping down the page
    if (isCollapsing) {
      requestAnimationFrame(() => {
        const el = cardRefs.current[index];
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < 100 || rect.bottom > window.innerHeight) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }
  };

  return (
    <section className="wrap sec" id="projects">
      <div className="section-header-group">
        <h2>Featured projects</h2>
        <p className="section-sublead">
          Building reliable enterprise applications with a focus on performance, secure payment processing, and efficient software delivery.
        </p>
      </div>

      <div className="projects-collection">
        {data.map((project, index) => {
          const isExpanded = !!expandedMap[index];
          const previewChips = isExpanded ? project.stack : project.stack.slice(0, 4);
          const hiddenChipCount = !isExpanded ? Math.max(0, project.stack.length - 4) : 0;

          const deepDiveSections = [
            { title: "LLD & Architecture Patterns", icon: Cpu, items: project.lldPatterns },
            { title: "Performance Optimization", icon: Zap, items: project.performance },
            { title: "Security Hardening", icon: ShieldCheck, items: project.security },
            { title: "Cloud & Infrastructure", icon: Cloud, items: project.cloudAndInfra },
          ].filter((section) => section.items && section.items.length > 0);

          return (
            <article
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className={`proj-item${isExpanded ? " proj-item--expanded" : ""}`}
              key={project.title + index}
            >
              {/* Left Column: Glassy Device Preview */}
              <div className="proj-media-col">
                {project.image && (
                  <button
                    type="button"
                    className="card proj-preview-card"
                    onClick={() =>
                      setActivePreview({
                        src: project.image!,
                        alt: project.imageAlt || project.title,
                        title: project.title,
                      })
                    }
                    aria-label={`Expand preview for ${project.title}`}
                  >
                    <div className="proj-preview-viewport">
                      <img
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        className="proj-preview-img"
                        loading="lazy"
                      />
                      <div className="proj-preview-gloss" aria-hidden="true" />
                      <span className="proj-preview-pill">
                        <Maximize2 size={12} aria-hidden="true" />
                        <span>Preview</span>
                      </span>
                    </div>
                  </button>
                )}
              </div>

              {/* Right Column: Equal-Height Compact Card (Expands on "See more") */}
              <div
                className={`card proj-details-card${
                  isExpanded ? " proj-details-card--expanded" : " proj-details-card--compact"
                }`}
              >
                <div className="proj-card-header">
                  <div className="proj-header-left">
                    <div className="proj-badges-row">
                      <span className="tag proj-category-tag">{project.tag}</span>
                      <span
                        className={`proj-industrial-badge${
                          project.statusVariant === "developing"
                            ? " proj-industrial-badge--developing"
                            : ""
                        }`}
                      >
                        {project.statusVariant === "developing" ? (
                          <Clock size={12} aria-hidden="true" />
                        ) : (
                          <Briefcase size={12} aria-hidden="true" />
                        )}
                        <span>{project.status || "100% Industrial Work"}</span>
                      </span>
                    </div>
                    <h3 className="proj-title">{project.title}</h3>
                  </div>

                  {/* External Action Links */}
                  <div className="proj-links-row">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost proj-action-btn"
                        aria-label={`Visit live website for ${project.title}`}
                      >
                        <span>Live Site</span>
                        <ArrowUpRight size={15} />
                      </a>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost proj-action-btn"
                        aria-label={`View source code for ${project.title}`}
                      >
                        <GithubIcon size={15} />
                        <span>Code</span>
                      </a>
                    )}
                  </div>
                </div>

                {!isExpanded ? (
                  /* Compact Summary Matching Image Card Height */
                  <div className="proj-compact-body">
                    <p className="proj-compact-summary">
                      {project.metricsSummary || project.problem}
                    </p>
                  </div>
                ) : (
                  /* Full Expanded Case Study */
                  <>
                    <dl className="proj-narrative-list">
                      <div className="proj-dl-group">
                        <dt>
                          <span className="dl-kicker dl-kicker-problem">The Problem</span>
                        </dt>
                        <dd>{project.problem}</dd>
                      </div>

                      <div className="proj-dl-group">
                        <dt>
                          <span className="dl-kicker dl-kicker-solution">What I Architected</span>
                        </dt>
                        <dd>{project.decision}</dd>
                      </div>

                      <div className="proj-dl-group">
                        <dt>
                          <span className="dl-kicker dl-kicker-impact">Business &amp; Technical Impact</span>
                        </dt>
                        <dd>{project.why}</dd>
                      </div>
                    </dl>

                    {deepDiveSections.length > 0 && (
                      <div className="proj-deep-dive-grid">
                        {deepDiveSections.map((section) => {
                          const Icon = section.icon;
                          return (
                            <div className="proj-deep-dive-box" key={section.title}>
                              <div className="proj-deep-dive-title">
                                <Icon size={15} aria-hidden="true" />
                                <span>{section.title}</span>
                              </div>
                              <ul className="proj-deep-dive-list">
                                {section.items!.map((item, idx) => (
                                  <li key={idx}>{item}</li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </>
                )}

                {/* Bottom Bar: Stack Chips + See More Toggle */}
                <div className="proj-footer-bar">
                  <div className="proj-stack-group">
                    {isExpanded && (
                      <div className="proj-stack-header">
                        <Layers size={13} className="proj-stack-icon" />
                        <span>Architecture &amp; Tooling</span>
                      </div>
                    )}
                    <ul className="chips proj-chips">
                      {previewChips.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                      {hiddenChipCount > 0 && (
                        <li className="proj-chip-more">+{hiddenChipCount} more</li>
                      )}
                    </ul>
                  </div>

                  <button
                    type="button"
                    className="btn-ghost proj-see-more-btn"
                    onClick={() => toggleExpanded(index)}
                    aria-expanded={isExpanded}
                  >
                    <span>{isExpanded ? "Show less" : "See more"}</span>
                    {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Liquid Glass Lightbox Modal for full-size UI inspection */}
      {activePreview && (
        <div
          className="proj-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activePreview.title}
          onClick={() => setActivePreview(null)}
        >
          <div
            className="card proj-lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="proj-lightbox-header">
              <span className="proj-lightbox-title">{activePreview.title}</span>
              <button
                type="button"
                className="proj-lightbox-close"
                onClick={() => setActivePreview(null)}
                aria-label="Close project preview"
              >
                <X size={18} />
              </button>
            </div>
            <div className="proj-lightbox-body">
              <img
                src={activePreview.src}
                alt={activePreview.alt}
                className="proj-lightbox-img"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

// Aliases for alternate naming (e.g. features product)
export const FeaturesProduct = FeaturedProjects;
export const FeaturedProduct = FeaturedProjects;

export default FeaturedProjects;
