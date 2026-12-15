"use client";

import { useState, useEffect } from "react";
import { education as defaultEducation, certifications as defaultCerts } from "@/data";
import { EducationItem, CertificationItem } from "@/types";
import {
  GraduationCap,
  Award,
  ExternalLink,
  Calendar,
  CheckCircle2,
  ShieldCheck,
  BookOpen,
  Eye,
  X,
} from "lucide-react";

interface EducationCertificationProps {
  educationData?: EducationItem[];
  certificationsData?: CertificationItem[];
}

export function EducationCertification({
  educationData = defaultEducation,
  certificationsData = defaultCerts,
}: EducationCertificationProps) {
  const [activeCert, setActiveCert] = useState<{
    name: string;
    url: string;
  } | null>(null);

  useEffect(() => {
    if (!activeCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCert]);

  return (
    <section className="wrap sec" id="education">
      <div className="section-header-group">

        <h2>Education &amp; certification</h2>
        <p className="section-sublead">
          Strong foundation in Computer Science and Software Engineering, complemented by continuous learning in cloud technologies and modern web development.
        </p>
      </div>

      <div className="edu-cert-container">
        {/* Education Block */}
        <div className="edu-column">
          <div className="edu-cert-subhead">
            <GraduationCap size={20} className="subhead-icon" />
            <h3>Academic Background</h3>
          </div>

          <div className="edu-cards-list">
            {educationData.map((edu, idx) => (
              <div className="card edu-glass-card" key={edu.name + idx}>
                <div className="edu-card-header">
                  <div className="edu-icon-badge" aria-hidden="true">
                    <BookOpen size={22} className="edu-icon" />
                  </div>

                  <div className="edu-header-text">
                    <h4 className="edu-degree-name">{edu.name}</h4>
                    <div className="edu-org-row">
                      {edu.website ? (
                        <a
                          href={edu.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="edu-uni-link"
                          aria-label={`Visit ${edu.org} official website`}
                        >
                          <span>{edu.org}</span>
                          <ExternalLink size={13} className="edu-ext-icon" />
                        </a>
                      ) : (
                        <span className="edu-uni-name">{edu.org}</span>
                      )}
                    </div>
                  </div>

                  <div className="edu-date-pill">
                    <Calendar size={13} />
                    <span>{edu.when}</span>
                  </div>
                </div>

                {edu.degree && (
                  <div className="edu-grade-pill">
                    <span className="grade-dot" />
                    <strong>{edu.degree}</strong>
                  </div>
                )}

                {edu.details && edu.details.length > 0 && (
                  <ul className="edu-details-list">
                    {edu.details.map((detail, dIdx) => (
                      <li key={dIdx}>
                        <CheckCircle2 size={15} className="edu-check-icon" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Certifications Block */}
        <div className="cert-column">
          <div className="edu-cert-subhead">
            <Award size={20} className="subhead-icon" />
            <h3> Certifications</h3>
          </div>

          <div className="cert-grid">
            {certificationsData.map((cert, cIdx) => (
              <div className="card cert-glass-card" key={cert.name + cIdx}>
                <div className="cert-card-top">
                  <div className="cert-badge-wrapper">
                    {cert.badgeUrl ? (
                      <img
                        src={cert.badgeUrl}
                        alt={`${cert.issuer} verification emblem`}
                        className="cert-emblem-img"
                        onError={(e) => {
                          // Hide broken img if file isn't uploaded yet
                          (e.target as HTMLElement).style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="cert-emblem-fallback">
                        <ShieldCheck size={24} className="cert-fallback-icon" />
                      </div>
                    )}
                  </div>

                  {cert.badgeText && (
                    <span className="cert-status-badge">{cert.badgeText}</span>
                  )}
                </div>

                <div className="cert-body">
                  <h4 className="cert-name">{cert.name}</h4>
                  <p className="cert-issuer">{cert.issuer}</p>
                  <p className="cert-meta-date">Issued: {cert.when}</p>
                </div>

                {cert.skills && cert.skills.length > 0 && (
                  <ul className="chips cert-chips">
                    {cert.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                )}

                {(cert.certificateUrl || cert.credentialUrl) && (
                  <div className="cert-action-row">
                    {cert.certificateUrl && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveCert({
                            name: cert.name,
                            url: cert.certificateUrl!,
                          })
                        }
                        className="btn-ghost cert-verify-btn"
                        aria-label={`View certificate for ${cert.name}`}
                      >
                        <Eye size={13} />
                        <span>View Certificate</span>
                      </button>
                    )}
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost cert-verify-btn"
                        aria-label={`Verify credential for ${cert.name}`}
                      >
                        <span>Verify Credential</span>
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Liquid Glass Certificate PDF Modal */}
      {activeCert && (
        <div
          className="proj-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeCert.name}
          onClick={() => setActiveCert(null)}
        >
          <div
            className="card proj-lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="proj-lightbox-header">
              <span className="proj-lightbox-title">{activeCert.name}</span>
              <div className="cert-lightbox-actions">
                <a
                  href={activeCert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost cert-verify-btn"
                >
                  <span>Open PDF</span>
                  <ExternalLink size={13} />
                </a>
                <button
                  type="button"
                  className="proj-lightbox-close"
                  onClick={() => setActiveCert(null)}
                  aria-label="Close certificate preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
            <div className="proj-lightbox-body">
              <iframe
                src={`${activeCert.url}#toolbar=0&navpanes=0`}
                title={activeCert.name}
                className="cert-lightbox-pdf"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default EducationCertification;
