"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

export default function CTA() {
  return (
    <section className="max-w-6xl mx-auto px-6 pb-24">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface to-surface-2 p-12 text-center">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10" />
        <div className="relative">
          <h2 className="text-3xl sm:text-4xl font-bold text-text mb-4">
            Stop guessing your place in line
          </h2>
          <p className="text-text-muted mb-8 max-w-md mx-auto">
            Pick a department, get a token, and watch it move — all before you&apos;ve found parking.
          </p>
          <Button as={Link} href="/book" size="lg">
            Book your token <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
