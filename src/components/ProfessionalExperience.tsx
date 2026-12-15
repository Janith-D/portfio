"use client";

import { experience as defaultExperience } from "@/data";
import { ExperienceItem } from "@/types";
import {
  Briefcase,
  Calendar,
  MapPin,
  ExternalLink,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

interface ProfessionalExperienceProps {
  data?: ExperienceItem[];
}

export function ProfessionalExperience({
  data = defaultExperience,
}: ProfessionalExperienceProps) {
  return (
    <section className="wrap sec" id="experience">
      <div className="section-header-group">

        <h2>Professional experience</h2>
        <p className="section-sublead">
          Experienced in building reliable software, improving system performance, and delivering practical solutions for real world applications.
        </p>
      </div>

      <div className="card experience-glass-card">
        <div className="experience-timeline">
          {data.map((job, idx) => (
            <article className="job-timeline-item" key={job.role + job.org + idx}>
              {/* Left Timeline Indicator Rail */}
              <div className="timeline-rail" aria-hidden="true">
                <div className="timeline-node">
                  <Briefcase size={14} className="timeline-icon" />
                </div>
                {idx < data.length - 1 && <div className="timeline-line" />}
              </div>

              {/* Job Content Body */}
              <div className="job-body">
                <div className="job-header">
                  <div className="job-title-group">
                    <h3 className="job-role">{job.role}</h3>
                    <div className="job-org-row">
                      {job.companyUrl ? (
                        <a
                          href={job.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="job-org-link"
                          aria-label={`${job.org} website`}
                        >
                          <span>{job.org}</span>
                          <ExternalLink size={13} className="job-ext-icon" />
                        </a>
                      ) : (
                        <span className="job-org-name">{job.org}</span>
                      )}

                      {job.type && <span className="job-type-pill">{job.type}</span>}
                    </div>
                  </div>

                  <div className="job-meta-group">
                    <div className="job-date-pill">
                      <Calendar size={13} />
                      <span>{job.when}</span>
                    </div>
                    {job.location && (
                      <div className="job-location-pill">
                        <MapPin size={13} />
                        <span>{job.location}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Bullets with outcome emphasis */}
                <ul className="job-bullets">
                  {job.points.map((point, pIdx) => (
                    <li key={pIdx}>
                      <CheckCircle2 size={16} className="bullet-check-icon" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                {/* Skills Chips */}
                {job.skills && job.skills.length > 0 && (
                  <div className="job-skills-row">
                    <span className="job-skills-label">Applied Technologies:</span>
                    <ul className="chips job-chips">
                      {job.skills.map((skill) => (
                        <li key={skill}>{skill}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProfessionalExperience;
