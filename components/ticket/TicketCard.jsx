import FlipToken from "./FlipToken";
import StatusBadge from "@/components/ui/StatusBadge";
import { formatEta } from "@/utils/eta";

export default function TicketCard({ ticket, department, position, etaMinutes }) {
  return (
    <div className="relative rounded-2xl border border-border bg-gradient-to-b from-surface to-surface-2 p-6 shadow-glow overflow-hidden">
      <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-primary/10 blur-2xl" />
      <div className="relative flex items-start justify-between mb-6">
        <div>
          <p className="text-xs uppercase tracking-wider text-text-faint mb-1">
            {department?.name ?? "Department"}
          </p>
          <FlipToken tokenId={ticket.id} className="text-4xl text-text" />
        </div>
        <StatusBadge status={ticket.status} />
      </div>
      <div className="relative flex items-center justify-between text-sm border-t border-border-soft pt-4">
        <div>
          <p className="text-text-faint text-xs mb-0.5">Position</p>
          <p className="font-mono font-semibold text-text">
            {ticket.status === "now-serving" ? "Now" : `#${position}`}
          </p>
        </div>
        <div className="text-right">
          <p className="text-text-faint text-xs mb-0.5">Estimated wait</p>
          <p className="font-mono font-semibold text-accent-soft">
            {ticket.status === "now-serving" ? "You're up" : formatEta(etaMinutes)}
          </p>
        </div>
      </div>
    </div>
  );
}
