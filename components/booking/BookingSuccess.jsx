"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import TicketCard from "@/components/ticket/TicketCard";

export default function BookingSuccess({ ticket, department, waitingCount }) {
  const etaMinutes = waitingCount * department.baseWaitMinutes;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-sm mx-auto text-center"
    >
      <p className="text-success text-sm font-medium mb-2">Token booked</p>
      <h2 className="text-2xl font-bold text-text mb-6">You&apos;re in the queue</h2>
      <TicketCard
        ticket={ticket}
        department={department}
        position={waitingCount}
        etaMinutes={etaMinutes}
      />
      <Button as={Link} href="/queue" size="lg" className="mt-8 w-full">
        View my live queue <ArrowRight size={16} />
      </Button>
    </motion.div>
  );
}
