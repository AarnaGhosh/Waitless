"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";
import { Ticket, ArrowRight } from "lucide-react";
import { useQueue } from "@/hooks/useQueue";
import TicketCard from "@/components/ticket/TicketCard";
import ProgressTracker from "@/components/ticket/ProgressTracker";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function QueueClient() {
  const { activeTicket, cancelTicket, clearActiveTicket } = useQueue();
  const [confirmingCancel, setConfirmingCancel] = useState(false);

  if (!activeTicket) {
    return (
      <div className="max-w-md mx-auto px-6 py-24 text-center">
        <div className="w-14 h-14 rounded-2xl bg-surface-2 border border-border flex items-center justify-center mx-auto mb-6">
          <Ticket size={22} className="text-text-faint" />
        </div>
        <h1 className="text-xl font-semibold text-text mb-2">No active token</h1>
        <p className="text-text-muted text-sm mb-8">
          You don&apos;t have a ticket in the queue right now. Book one to see it live here.
        </p>
        <Button as={Link} href="/book">
          Book a token <ArrowRight size={15} />
        </Button>
      </div>
    );
  }

  const isServing = activeTicket.status === "now-serving";
  const isCompleted = activeTicket.status === "completed";

  const handleCancel = () => {
    cancelTicket(activeTicket.id, activeTicket.departmentId);
    toast("Booking cancelled", { icon: "✕" });
    setConfirmingCancel(false);
  };

  return (
    <div className="max-w-md mx-auto px-6 py-16">
      <h1 className="text-2xl font-bold text-text text-center mb-2">Your live token</h1>
      <p className="text-text-muted text-center mb-10 text-sm">
        This updates automatically — no need to refresh.
      </p>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTicket.status}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
        >
          <TicketCard
            ticket={activeTicket}
            department={activeTicket.department}
            position={activeTicket.position}
            etaMinutes={activeTicket.etaMinutes}
          />
        </motion.div>
      </AnimatePresence>

      <Card className="p-6 mt-6">
        <ProgressTracker status={activeTicket.status} />
      </Card>

      <div className="mt-8 flex flex-col gap-3">
        {isCompleted ? (
          <>
            <p className="text-center text-sm text-success font-medium">
              All done — thanks for using Waitless.
            </p>
            <Button onClick={clearActiveTicket}>
              Book another token <ArrowRight size={15} />
            </Button>
          </>
        ) : isServing ? (
          <p className="text-center text-sm text-accent-soft font-medium">
            You&apos;re being served now — head to the counter.
          </p>
        ) : confirmingCancel ? (
          <div className="flex gap-3">
            <Button variant="danger" className="flex-1" onClick={handleCancel}>
              Confirm cancel
            </Button>
            <Button variant="ghost" className="flex-1" onClick={() => setConfirmingCancel(false)}>
              Keep my token
            </Button>
          </div>
        ) : (
          <Button
            variant="secondary"
            disabled={isServing}
            title={isServing ? "You're already being served — can't cancel now" : undefined}
            onClick={() => setConfirmingCancel(true)}
          >
            Cancel booking
          </Button>
        )}
      </div>
    </div>
  );
}
