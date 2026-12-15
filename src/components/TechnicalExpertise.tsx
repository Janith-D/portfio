"use client";

import { expertise as defaultExpertise } from "@/data";
import { ExpertiseArea } from "@/types";
import {
  Layout,
  Server,
  Database,
  Cloud,
  ShieldCheck,
  Cpu,
  Workflow,
  Activity,
  GitBranch,
  Boxes,
} from "lucide-react";

interface TechnicalExpertiseProps {
  data?: ExpertiseArea[];
}

// Icon dictionary matching data configuration
const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Layout,
  Server,
  Database,
  Cloud,
  ShieldCheck,
  Cpu,
  Workflow,
  Activity,
  GitBranch,
};

export function TechnicalExpertise({ data = defaultExpertise }: TechnicalExpertiseProps) {
  return (
    <section className="wrap sec" id="expertise">
      <div className="section-header-group">

        <h2>Technical expertise</h2>
        <p className="section-sublead">
          Building modern applications, scalable backend systems, secure solutions, and intelligent software using the latest technologies.
        </p>
      </div>

      <div className="expertise-grid">
        {data.map((group) => {
          const IconComponent = (group.icon && iconMap[group.icon]) || Boxes;
          return (
            <div className="expertise-card" key={group.area}>
              {/* Card top banner with icon and metric highlight */}
              <div className="expertise-card-top">
                <div className="expertise-icon-badge" aria-hidden="true">
                  <IconComponent size={20} className="expertise-icon" />
                </div>
                {group.highlight && (
                  <span className="expertise-highlight-tag">{group.highlight}</span>
                )}
              </div>

              {/* Title & context description */}
              <div className="expertise-content">
                <h3 className="expertise-title">{group.area}</h3>
                {group.description && (
                  <p className="expertise-desc">{group.description}</p>
                )}
              </div>

              {/* Skills chip pills */}
              <ul className="chips expertise-chips">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default TechnicalExpertise;
