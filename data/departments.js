// Department catalog: the 4 departments preserved from the original SRS.
// baseWaitMinutes = average service time per token, used unchanged in the ETA formula.
export const DEPARTMENTS = [
  {
    id: "opd",
    name: "OPD Consultation",
    shortName: "OPD",
    description: "General physician consultation for walk-in patients.",
    baseWaitMinutes: 12,
  },
  {
    id: "dental",
    name: "Dental Care",
    shortName: "Dental",
    description: "Checkups, cleaning, and minor dental procedures.",
    baseWaitMinutes: 20,
  },
  {
    id: "lab",
    name: "Lab & Diagnostics",
    shortName: "Lab",
    description: "Blood work, sample collection, and diagnostic tests.",
    baseWaitMinutes: 8,
  },
  {
    id: "billing",
    name: "Billing & Records",
    shortName: "Billing",
    description: "Payments, insurance claims, and record requests.",
    baseWaitMinutes: 5,
  },
];

export function getDepartment(id) {
  return DEPARTMENTS.find((d) => d.id === id) ?? null;
}
