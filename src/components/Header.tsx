"use client";

import { useEffect, useState } from "react";
import { me, navLinks } from "@/data";
import { MeInfo, NavLink } from "@/types";
import { ArrowUpRight, Menu, X } from "lucide-react";

interface HeaderProps {
  data?: MeInfo;
  links?: NavLink[];
}

export function Header({ data = me, links = navLinks }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;

    const sectionIds = links.map(([, id]) => id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [links]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="header-bar">
        <div className="wrap">
          <nav
            className={`nav${scrolled ? " nav--scrolled" : ""}`}
            aria-label="Primary"
          >
            {/* Brand Anchor */}
            <a
              className="logo"
              href="#top"
              onClick={() => {
                setActiveId("");
                setMobileOpen(false);
              }}
            >
              <span>{data.name}</span>
            </a>

            {/* Desktop Glass Link Track */}
            <ul className="nav-links">
              {links.map(([label, id]) => {
                const isActive = activeId === id;
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className={isActive ? "nav-link--active" : undefined}
                      aria-current={isActive ? "location" : undefined}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Right Actions: Hire CTA + Mobile Toggle */}
            <div className="nav-actions">
              <a
                className="btn nav-cta"
                href="#contact"
                onClick={() => setMobileOpen(false)}
              >
                <span>Hire me</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>

              <button
                type="button"
                className="nav-mobile-toggle"
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                onClick={() => setMobileOpen((prev) => !prev)}
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>

          {/* Mobile Liquid Glass Drawer */}
          {mobileOpen && (
            <div id="mobile-nav-drawer" className="nav-mobile-drawer">
              <ul>
                {links.map(([label, id]) => {
                  const isActive = activeId === id;
                  return (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        className={isActive ? "nav-link--active" : undefined}
                        onClick={() => setMobileOpen(false)}
                      >
                        <span>{label}</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </header>
    </>
  );
}

export default Header;
