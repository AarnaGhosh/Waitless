const STATS = [
  { value: "4", label: "Departments live" },
  { value: "0", label: "Apps to install" },
  { value: "100%", label: "Client-side, private by default" },
];

export default function Stats() {
  return (
    <section className="border-y border-border-soft bg-bg-soft/50">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-3 gap-6 text-center">
        {STATS.map((s) => (
          <div key={s.label}>
            <p className="font-display text-3xl sm:text-4xl font-bold text-text">{s.value}</p>
            <p className="text-text-faint text-xs sm:text-sm mt-1">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
