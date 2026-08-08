import { Stethoscope, Smile, FlaskConical, Receipt } from "lucide-react";

// Presentation-only metadata, kept separate from the functional department data
// so the SRS-defined fields in departments.js stay purely data.
export const DEPARTMENT_VISUALS = {
  opd: { icon: Stethoscope, accent: "var(--color-primary)" },
  dental: { icon: Smile, accent: "var(--color-accent)" },
  lab: { icon: FlaskConical, accent: "var(--color-success)" },
  billing: { icon: Receipt, accent: "var(--color-warning)" },
};
