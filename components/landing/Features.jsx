import { Radar, ShieldCheck, Smartphone, BellRing, BarChart3, Ban } from "lucide-react";
import Card from "@/components/ui/Card";

const FEATURES = [
  { icon: Radar, title: "Live position tracking", body: "See your exact spot in line update in real time as the desk calls each token." },
  { icon: Smartphone, title: "No app install", body: "Runs in any mobile browser. Bookmark the page, that's the whole setup." },
  { icon: ShieldCheck, title: "No account needed", body: "Just a name and phone number. Nothing to sign up for, nothing to remember." },
  { icon: BellRing, title: "Cancel anytime", body: "Change of plans? Cancel before you're called, with a confirm step so it's never accidental." },
  { icon: BarChart3, title: "Admin call-next dashboard", body: "Staff run the whole queue — call next, track backlog, reset the day — from one screen." },
  { icon: Ban, title: "Zero paperwork", body: "No token slips, no sign-in sheets. Everything lives in one live queue." },
];

export default function Features() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <h2 className="text-3xl sm:text-4xl font-bold text-text mb-14 text-center">
        Everything a walk-in counter needs
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {FEATURES.map((f) => (
          <Card key={f.title} className="p-6 hover:border-primary-soft/40 transition-colors">
            <f.icon size={20} className="text-accent mb-4" />
            <h3 className="font-semibold text-text mb-1.5">{f.title}</h3>
            <p className="text-sm text-text-muted leading-relaxed">{f.body}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
