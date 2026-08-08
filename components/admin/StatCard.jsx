import Card from "@/components/ui/Card";

export default function StatCard({ label, value, icon: Icon, accent }) {
  return (
    <Card className="p-5 flex items-center gap-4">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
        style={{ backgroundColor: `color-mix(in srgb, ${accent} 15%, transparent)` }}
      >
        <Icon size={18} style={{ color: accent }} />
      </div>
      <div>
        <p className="text-2xl font-bold text-text font-mono">{value}</p>
        <p className="text-xs text-text-faint">{label}</p>
      </div>
    </Card>
  );
}
