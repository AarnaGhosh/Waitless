"use client";

import Link from "next/link";
import { Compass } from "lucide-react";
import PageWrapper from "@/components/layout/PageWrapper";
import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <PageWrapper className="flex items-center justify-center">
      <div className="text-center px-6">
        <Compass size={32} className="text-text-faint mx-auto mb-6" />
        <h1 className="text-2xl font-bold text-text mb-2">This page isn&apos;t in the queue</h1>
        <p className="text-text-muted mb-8">The page you&apos;re looking for doesn&apos;t exist.</p>
        <Button as={Link} href="/">
          Back to home
        </Button>
      </div>
    </PageWrapper>
  );
}
