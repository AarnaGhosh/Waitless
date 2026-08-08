import { Check } from "lucide-react";

const STEPS = [
  { key: "waiting", label: "Waiting" },
  { key: "now-serving", label: "Now serving" },
  { key: "completed", label: "Completed" },
];

export default function ProgressTracker({ status }) {
  const currentIndex = STEPS.findIndex((s) => s.key === status);

  return (
    <div className="flex items-center w-full">
      {STEPS.map((step, i) => {
        const done = i < currentIndex || status === "completed";
        const active = i === currentIndex && status !== "completed";
        return (
          <div key={step.key} className="flex items-center flex-1 last:flex-none">
            <div className="flex flex-col items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center border-2 text-xs font-semibold transition-colors ${
                  done
                    ? "bg-success border-success text-white"
                    : active
                      ? "border-accent text-accent"
                      : "border-border text-text-faint"
                }`}
              >
                {done ? <Check size={14} /> : i + 1}
              </div>
              <span
                className={`text-xs font-medium ${active || done ? "text-text" : "text-text-faint"}`}
              >
                {step.label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div
                className={`flex-1 h-0.5 mx-2 rounded-full ${done ? "bg-success" : "bg-border"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
