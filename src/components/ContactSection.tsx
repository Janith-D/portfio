"use client";

import { useState } from "react";
import { me as defaultMe } from "@/data";
import { MeInfo } from "@/types";
import {
  Mail,
  Send,
  MessageSquare,
  Sparkles,
  ExternalLink,
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
} from "lucide-react";

/**
 * Pixel-perfect SVG brand icon for WhatsApp
 */
function WhatsAppIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.63C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.59 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.81 13.47 3.81 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.95 7.42C8.76 7.42 8.46 7.49 8.2 7.77C7.94 8.05 7.21 8.74 7.21 10.14C7.21 11.54 8.23 12.89 8.37 13.08C8.51 13.27 10.33 16.07 13.13 17.28C13.8 17.56 14.32 17.74 14.72 17.87C15.39 18.08 16 18.05 16.48 17.98C17.02 17.9 18.14 17.3 18.37 16.65C18.6 16 18.6 15.45 18.53 15.33C18.46 15.22 18.28 15.15 18 15.01C17.72 14.87 16.36 14.2 16.11 14.11C15.86 14.02 15.67 13.97 15.49 14.25C15.3 14.53 14.77 15.15 14.61 15.33C14.45 15.52 14.29 15.54 14.01 15.4C13.73 15.27 12.84 14.97 11.78 14.03C10.96 13.3 10.4 12.39 10.24 12.11C10.08 11.83 10.22 11.68 10.36 11.54C10.49 11.41 10.65 11.2 10.79 11.04C10.93 10.88 10.98 10.76 11.07 10.58C11.16 10.4 11.11 10.24 11.04 10.1C10.97 9.96 10.42 8.6 10.19 8.04C9.96 7.5 9.73 7.57 9.56 7.56C9.4 7.56 9.21 7.55 9.03 7.55L8.95 7.42Z" />
    </svg>
  );
}

interface ContactSectionProps {
  data?: MeInfo;
}

export function ContactSection({ data = defaultMe }: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const cleanPhone = (data.whatsappNumber || "").replace(/[^0-9]/g, "") || "94789603393";

  // Form submission handler — formats message and opens WhatsApp
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMessage) return;

    const formattedText = `Hi ${data.name || "Janith"},\n\nName: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`;
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(formattedText)}`;

    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
    setName("");
    setEmail("");
    setMessage("");
  };

  const whatsappLink =
    data.whatsapp ||
    `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
      "Hi, I saw your portfolio and would like to discuss an engineering role!"
    )}`;

  return (
    <section className="wrap sec" id="contact">
      <div className="contact contact-glass-console">
        {/* Top Header */}
        <div className="contact-console-header">

          <h2>Let&apos;s build something that holds up.</h2>
          <p className="contact-sublead">
            Looking for a developer, technical collaborator, or software engineering support? Feel free to contact me via email or WhatsApp.
          </p>
        </div>

        {/* Dual Channel Quick Cards: Email & WhatsApp */}
        <div className="contact-channels-grid">
          {/* Channel 1: Instant WhatsApp */}
          <div className="contact-channel-card whatsapp-channel">
            <div className="channel-top">
              <div className="channel-icon-pill whatsapp-icon-pill">
                <WhatsAppIcon size={22} className="whatsapp-svg-icon" />
              </div>
              <div className="channel-status-badge">
                <span className="channel-pulse-dot" />
                <span>Fastest Response</span>
              </div>
            </div>

            <div className="channel-info">
              <h3 className="channel-title">Chat on WhatsApp</h3>
              <p className="channel-desc">
                Instant messaging for recruiter inquiries, role overviews, or quick questions.
              </p>
              {data.whatsappNumber && (
                <span className="channel-meta">{data.whatsappNumber}</span>
              )}
            </div>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
              aria-label="Send message on WhatsApp"
            >
              <WhatsAppIcon size={18} />
              <span>Message on WhatsApp</span>
              <ExternalLink size={14} className="btn-ext-icon" />
            </a>
          </div>

          {/* Channel 2: Direct Email */}
          <div className="contact-channel-card email-channel">
            <div className="channel-top">
              <div className="channel-icon-pill email-icon-pill">
                <Mail size={22} className="email-svg-icon" />
              </div>
              <div className="channel-status-badge">
                <Clock size={12} />
                <span>Replies &lt; 24h</span>
              </div>
            </div>

            <div className="channel-info">
              <h3 className="channel-title">Direct Email</h3>
              <p className="channel-desc">
                Ideal for detailed project scopes, job descriptions, and formal interview invitations.
              </p>
              <span className="channel-meta">{data.email}</span>
            </div>

            <a
              href={`mailto:${data.email}?subject=${encodeURIComponent(
                "Engineering Opportunity - " + data.role
              )}`}
              className="btn-ghost btn-email-launch"
              aria-label={`Send direct email to ${data.email}`}
            >
              <Mail size={16} />
              <span>Launch Mail Client</span>
              <ArrowRight size={14} className="btn-ext-icon" />
            </a>
          </div>
        </div>

        {/* Embedded Interactive Message Form */}
        <div className="contact-form-wrapper">
          <div className="form-legend-row">
            <MessageSquare size={16} className="form-legend-icon" />
            <h3 className="form-legend-title">Or send a message right here</h3>
          </div>

          <form
            onSubmit={handleSubmit}
            className="contact-liquid-form"
          >
            <div className="form-inputs-row">
              <div className="form-field">
                <label htmlFor="contact-name" className="field-label">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sarah Jenkins"
                  required
                  className="glass-input"
                />
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="field-label">
                  Your Work Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                  className="glass-input"
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="field-label">
                Role Details or Problem Statement
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me a bit about your product, team structure, tech stack, and what challenge you need solved..."
                required
                className="glass-textarea"
              />
            </div>

            <div className="form-submit-row">
              <button type="submit" className="btn btn-submit-glass">
                <Send size={16} />
                <span>Send via WhatsApp</span>
              </button>

              <div className="form-privacy-note">
                <ShieldCheck size={14} />
                <span>Direct delivery to WhatsApp · No spam</span>
              </div>
            </div>

            {submittedUrl && (
              <div className="form-success-banner" role="status">
                <CheckCircle2 size={18} />
                <span>
                  Opening WhatsApp with your message.{" "}
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "underline", fontWeight: 600 }}
                  >
                    Click here if it didn&apos;t open
                  </a>
                </span>
              </div>
            )}
          </form>
        </div>

        {/* Footer Meta Coordinates */}
        <div className="contact-footer-meta">
          <span className="meta-label">Connect across the web:</span>
          <div className="meta-links-list">
            <a href={`mailto:${data.email}`} className="meta-chip">
              <Mail size={13} />
              <span>{data.email}</span>
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="meta-chip"
            >
              <WhatsAppIcon size={13} />
              <span>WhatsApp</span>
            </a>
            <a
              href={data.github}
              target="_blank"
              rel="noopener noreferrer"
              className="meta-chip"
            >
              <span>GitHub</span>
            </a>
            <a
              href={data.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="meta-chip"
            >
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
