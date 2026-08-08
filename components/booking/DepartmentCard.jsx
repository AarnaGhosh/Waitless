"use client";

import { DEPARTMENT_VISUALS } from "@/data/departmentVisuals";
import { formatEta } from "@/utils/eta";

export default function DepartmentCard({ department, waitingCount, selected, onSelect }) {
  const visual = DEPARTMENT_VISUALS[department.id];
  const Icon = visual.icon;
  const etaMinutes = waitingCount * department.baseWaitMinutes;

  return (
    <button
      type="button"
      onClick={() => onSelect(department.id)}
      aria-pressed={selected}
      className={`text-left rounded-2xl border p-5 transition-all duration-200 ${
        selected
          ? "border-primary bg-surface shadow-glow"
          : "border-border bg-surface hover:border-primary-soft/50"
      }`}
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center mb-4"
        style={{ backgroundColor: `color-mix(in srgb, ${visual.accent} 15%, transparent)` }}
      >
        <Icon size={18} style={{ color: visual.accent }} />
      </div>
      <h3 className="font-semibold text-text mb-1">{department.name}</h3>
      <p className="text-xs text-text-muted leading-relaxed mb-4">{department.description}</p>
      <div className="flex items-center justify-between text-xs border-t border-border-soft pt-3">
        <span className="text-text-faint">{waitingCount} waiting</span>
        <span className="font-mono text-accent-soft">{formatEta(etaMinutes)}</span>
      </div>
    </button>
  );
}
