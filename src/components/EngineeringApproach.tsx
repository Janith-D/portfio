"use client";

import { approach as defaultApproach } from "@/data";
import { ApproachItem } from "@/types";
import {
  Compass,
  Activity,
  GitBranch,
  ShieldAlert,
  Cpu,
  Database,
  Sparkles,
  Lightbulb,
} from "lucide-react";

interface EngineeringApproachProps {
  data?: ApproachItem[];
}

const approachIconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Compass,
  Activity,
  GitBranch,
  ShieldAlert,
  Cpu,
  Database,
};

export function EngineeringApproach({
  data = defaultApproach,
}: EngineeringApproachProps) {
  return (
    <section className="wrap sec" id="approach">
      <div className="section-header-group">

        <h2>Engineering approach</h2>
        <p className="section-sublead">
          Engineering principles that guide system design, code quality, testing, and application reliability.
        </p>
      </div>

      <div className="approach-grid">
        {data.map((item, index) => {
          const IconComponent = (item.icon && approachIconMap[item.icon]) || Lightbulb;
          return (
            <div className="card approach-card" key={item.title + index}>
              {/* Header with Kicker & Glowing Icon */}
              <div className="approach-card-top">
                <div className="approach-icon-badge" aria-hidden="true">
                  <IconComponent size={20} className="approach-icon" />
                </div>
                {item.kicker && (
                  <span className="approach-kicker-tag">{item.kicker}</span>
                )}
              </div>

              {/* Title & Core Philosophy */}
              <div className="approach-content">
                <h3 className="approach-title">{item.title}</h3>
                <p className="approach-body">{item.body}</p>
              </div>

              {/* Practical Rule of Thumb Callout */}
              {item.rule && (
                <div className="approach-rule-capsule">
                  <span className="rule-label">Rule of thumb:</span>
                  <p className="rule-text">{item.rule}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default EngineeringApproach;
