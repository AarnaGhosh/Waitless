import { Check } from "lucide-react";

const VISITOR = [
  "Know your exact wait before you commit to standing in line",
  "Step away and come back — your token doesn't lose your place",
  "Get the ETA on your own phone, not a hand-written slip",
];

const FRONT_DESK = [
  "One dashboard for every department instead of paper sign-in sheets",
  "Call next with a click, backlog updates for every visitor instantly",
  "Reset the day in one action, no manual re-counting",
];

function BenefitList({ title, items }) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-text mb-4">{title}</h3>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm text-text-muted leading-relaxed">
            <Check size={16} className="text-success shrink-0 mt-0.5" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Benefits() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <div className="grid sm:grid-cols-2 gap-12 bg-surface border border-border rounded-3xl p-10">
        <BenefitList title="For visitors" items={VISITOR} />
        <BenefitList title="For the front desk" items={FRONT_DESK} />
      </div>
    </section>
  );
}
