import { PhoneCall } from "lucide-react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import FlipToken from "@/components/ticket/FlipToken";

export default function NowServingPanel({ department, nowServing, waitingCount, onCallNext, onComplete }) {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-semibold text-text">{department.name}</h3>
        <span className="text-xs text-text-faint">{waitingCount} waiting</span>
      </div>

      {nowServing ? (
        <div className="flex items-center justify-between bg-accent/5 border border-accent/20 rounded-xl px-4 py-3 mb-4">
          <div>
            <p className="text-xs text-text-faint mb-0.5">Now serving</p>
            <FlipToken tokenId={nowServing.id} className="text-lg text-accent-soft" />
          </div>
          <Button variant="secondary" size="sm" onClick={() => onComplete(department.id)}>
            Mark done
          </Button>
        </div>
      ) : (
        <p className="text-sm text-text-faint mb-4">No one currently being served.</p>
      )}

      <Button
        onClick={() => onCallNext(department.id)}
        disabled={waitingCount === 0}
        title={waitingCount === 0 ? "No one waiting in this department" : undefined}
        className="w-full"
      >
        <PhoneCall size={15} /> Call next
      </Button>
    </Card>
  );
}
