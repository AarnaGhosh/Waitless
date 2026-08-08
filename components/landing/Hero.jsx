"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import TicketCard from "@/components/ticket/TicketCard";
import { DEPARTMENTS } from "@/data/departments";

// Self-contained demo cycling through waiting -> now-serving -> completed,
// reusing the same TicketCard the real Queue page uses. This is the hero's
// thesis: show the actual product state, not a mockup screenshot of it.
const DEMO_SEQUENCE = [
  { status: "waiting", position: 4, etaMinutes: 48 },
  { status: "waiting", position: 2, etaMinutes: 24 },
  { status: "now-serving", position: 0, etaMinutes: 0 },
  { status: "completed", position: 0, etaMinutes: 0 },
];

export default function Hero() {
  const [step, setStep] = useState(0);
  const department = DEPARTMENTS[0];

  useEffect(() => {
    const id = setInterval(() => {
      setStep((s) => (s + 1) % DEMO_SEQUENCE.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  const demo = DEMO_SEQUENCE[step];
  const ticket = { id: "OPD-014", status: demo.status };

  return (
    <section className="max-w-6xl mx-auto px-6 pt-16 pb-20 sm:pt-24 sm:pb-28 grid lg:grid-cols-2 gap-16 items-center">
      <div>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 text-xs font-medium text-accent bg-accent/10 border border-accent/20 rounded-full px-3 py-1 mb-6"
        >
          <Sparkles size={12} />
          No more guessing your place in line
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] text-text mb-6"
        >
          Book ahead.
          <br />
          Watch your token move.
          <br />
          <span className="bg-gradient-to-r from-primary-soft to-accent-soft bg-clip-text text-transparent">
            Skip the wait.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-text-muted text-lg leading-relaxed mb-8 max-w-md"
        >
          Turn any walk-in line — OPD, dental, lab, billing — into a live token
          you can track from your pocket. No app, no account, just your name
          and a number that moves.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex flex-wrap items-center gap-4"
        >
          <Button as={Link} href="/book" size="lg">
            Book your token <ArrowRight size={16} />
          </Button>
          <Button as={Link} href="/queue" variant="secondary" size="lg">
            Track my queue
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="max-w-sm mx-auto w-full"
      >
        <TicketCard
          ticket={ticket}
          department={department}
          position={demo.position}
          etaMinutes={demo.etaMinutes}
        />
      </motion.div>
    </section>
  );
}
