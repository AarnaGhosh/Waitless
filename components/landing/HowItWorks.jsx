const STEPS = [
  {
    n: "01",
    title: "Pick a department",
    body: "See who's already waiting and today's estimated wait before you commit to a line.",
  },
  {
    n: "02",
    title: "Get your token",
    body: "One form — name and phone. Your token appears instantly, no account required.",
  },
  {
    n: "03",
    title: "Watch it move",
    body: "Your position and ETA update the moment the desk calls the person ahead of you.",
  },
];

// Numbered markers are meaningful here -- this genuinely is a 3-step sequence,
// not a feature list dressed up as one.
export default function HowItWorks() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-3xl sm:text-4xl font-bold text-text mb-14 text-center">
        Three steps. No front desk needed.
      </h2>
      <div className="grid sm:grid-cols-3 gap-10">
        {STEPS.map((step) => (
          <div key={step.n} className="relative">
            <span className="font-mono text-xs text-primary-soft border border-primary/30 rounded-full px-2.5 py-1">
              {step.n}
            </span>
            <h3 className="text-xl font-semibold text-text mt-4 mb-2">{step.title}</h3>
            <p className="text-text-muted text-sm leading-relaxed">{step.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
