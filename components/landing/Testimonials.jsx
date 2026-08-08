import Card from "@/components/ui/Card";

// Fictional personas -- no real people or brands.
const QUOTES = [
  {
    quote: "I used to budget an hour just for the lab queue. Now I book from the parking lot and walk in three minutes before my token's called.",
    name: "Reema K.",
    role: "Visitor, Lab & Diagnostics",
  },
  {
    quote: "Call-next used to mean shouting across a waiting room. Now it's one click and the whole queue updates on its own.",
    name: "Front desk lead",
    role: "OPD reception",
  },
  {
    quote: "Cancelling used to mean losing my spot entirely if I came back. Waitless just keeps the token live until I'm actually done.",
    name: "Devansh P.",
    role: "Visitor, Billing",
  },
];

export default function Testimonials() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-3xl sm:text-4xl font-bold text-text mb-14 text-center">
        What the line actually feels like now
      </h2>
      <div className="grid sm:grid-cols-3 gap-5">
        {QUOTES.map((t) => (
          <Card key={t.name} className="p-6 flex flex-col justify-between">
            <p className="text-text-muted text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
            <div>
              <p className="text-sm font-medium text-text">{t.name}</p>
              <p className="text-xs text-text-faint">{t.role}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
