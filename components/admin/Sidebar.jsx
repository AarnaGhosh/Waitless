"use client";

import { DEPARTMENTS } from "@/data/departments";
import { DEPARTMENT_VISUALS } from "@/data/departmentVisuals";

export default function Sidebar({ selected, onSelect }) {
  return (
    <nav className="flex sm:flex-col gap-2 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0">
      <button
        type="button"
        onClick={() => onSelect("all")}
        className={`shrink-0 text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
          selected === "all" ? "bg-primary/15 text-primary-soft" : "text-text-muted hover:bg-surface-2"
        }`}
      >
        All departments
      </button>
      {DEPARTMENTS.map((d) => {
        const Icon = DEPARTMENT_VISUALS[d.id].icon;
        return (
          <button
            key={d.id}
            type="button"
            onClick={() => onSelect(d.id)}
            className={`shrink-0 flex items-center gap-2 text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              selected === d.id ? "bg-primary/15 text-primary-soft" : "text-text-muted hover:bg-surface-2"
            }`}
          >
            <Icon size={15} />
            {d.shortName}
          </button>
        );
      })}
    </nav>
  );
}
