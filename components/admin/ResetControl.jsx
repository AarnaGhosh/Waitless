"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import Button from "@/components/ui/Button";

export default function ResetControl({ onReset }) {
  const [confirming, setConfirming] = useState(false);

  if (confirming) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-sm text-text-muted">Clear all queues and stats?</span>
        <Button
          variant="danger"
          size="sm"
          onClick={() => {
            onReset();
            setConfirming(false);
          }}
        >
          Yes, reset
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>
          Cancel
        </Button>
      </div>
    );
  }

  return (
    <Button variant="secondary" size="sm" onClick={() => setConfirming(true)}>
      <RotateCcw size={14} /> Reset day
    </Button>
  );
}
