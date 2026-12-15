"use client";

import { useEffect, useState } from "react";
import { me as defaultMe, about as defaultAbout } from "@/data";
import { MeInfo } from "@/types";
import {
  Mail,
  MapPin,
  ExternalLink,
  Sparkles,
  ArrowRight,
  FileText,
} from "lucide-react";

/**
 * Pixel-perfect Lucide-spec SVG brand icons for GitHub and LinkedIn
 * (Maintained locally as Lucide v0.400+ deprecated third-party brand logos)
 */
function GithubIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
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

function LinkedinIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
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
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

interface AboutSectionProps {
  person?: MeInfo;
  data?: string[];
}

export function AboutSection({
  person = defaultMe,
  data = defaultAbout,
}: AboutSectionProps) {
  const [imageError, setImageError] = useState(false);
  const avatarSrc = encodeURI(person.avatar || "/profile.jpg");

  useEffect(() => {
    setImageError(false);
  }, [avatarSrc]);

  // Compute initials for graceful avatar fallback if image is missing
  const getInitials = (name: string) => {
    const clean = name.replace(/\[|\]/g, "").trim();
    if (!clean) return "DEV";
    const parts = clean.split(" ").filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  return (
    <section className="wrap sec" id="about">
      <h2>About me</h2>

      {/* Liquid Glassmorphism Card */}
      <div className="card liquid-glass-card">
        <div className="about-grid">
          {/* Left Column: Visual Profile Anchor */}
          <div className="about-profile-col">
            <div className="avatar-specular-container">
              <div className="avatar-ambient-glow" aria-hidden="true" />
              <div className="avatar-glass-frame">
                {!imageError ? (
                  <img
                    key={avatarSrc}
                    src={avatarSrc}
                    alt={person.name}
                    className="avatar-photo"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="avatar-fallback-art">
                    <span className="avatar-initials-text">
                      {getInitials(person.name)}
                    </span>
                  </div>
                )}
              </div>

              {/* Status Indicator Badge */}
              <div className="avatar-status-pill">
                <span className="status-glow-dot" />
                <span>Available for opportunities</span>
              </div>
            </div>

            <div className="about-identity">
              <h3 className="about-name">{person.name}</h3>

              <div className="about-location">
                <MapPin size={15} className="location-pin-icon" />
                <span>{person.location}</span>
              </div>
            </div>

            {/* Social & Contact Hub */}
            <div className="about-social-hub">
              <span className="social-hub-label">Connect with me</span>
              <div className="about-social-buttons">
                <a
                  href={person.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-liquid-btn"
                  aria-label="GitHub Profile"
                >
                  <GithubIcon size={18} className="social-icon" />
                  <span>GitHub</span>
                  <ExternalLink size={12} className="social-ext-icon" />
                </a>

                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-liquid-btn"
                  aria-label="LinkedIn Profile"
                >
                  <LinkedinIcon size={18} className="social-icon" />
                  <span>LinkedIn</span>
                  <ExternalLink size={12} className="social-ext-icon" />
                </a>

                <a
                  href={`mailto:${person.email}`}
                  className="social-liquid-btn"
                  aria-label="Send Email"
                >
                  <Mail size={18} className="social-icon" />
                  <span>Gmail</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Narrative & Pillars */}
          <div className="about-content-col">


            <h3 className="about-headline">
              Designing Solutions. Delivering Results.
            </h3>

            <div className="about-narrative">
              {data.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Impact & Principles Pills */}
            <div className="about-pillars-grid">
              <div className="pillar-capsule">
                <span className="pillar-kicker">Scope</span>
                <strong className="pillar-title">End-to-End</strong>
                <p className="pillar-desc">Database schema to responsive React screens</p>
              </div>

              <div className="pillar-capsule">
                <span className="pillar-kicker">Standard</span>
                <strong className="pillar-title">High Reliability</strong>
                <p className="pillar-desc">Measured latency, alerts &amp; zero rollbacks</p>
              </div>

              <div className="pillar-capsule">
                <span className="pillar-kicker">Mindset</span>
                <strong className="pillar-title">Outcome Ownership</strong>
                <p className="pillar-desc">Driving business metrics, not closing tickets</p>
              </div>
            </div>

            {/* Action Row */}
            <div className="about-action-row">
              <a href="#contact" className="btn">
                <span>Start a conversation</span>
                <ArrowRight size={16} />
              </a>

              <a href={person.resume} className="btn-ghost" download="JanithDharmasiri.pdf">
                <FileText size={16} />
                <span>Download résumé</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
