"use client";

import { Toaster } from "react-hot-toast";
import { QueueProvider } from "@/context/QueueContext";

export default function Providers({ children }) {
  return (
    <QueueProvider>
      {children}
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "var(--color-surface-2)",
            color: "var(--color-text)",
            border: "1px solid var(--color-border)",
            fontSize: "14px",
          },
          success: { iconTheme: { primary: "#34d399", secondary: "#0d1224" } },
          error: { iconTheme: { primary: "#fb7185", secondary: "#0d1224" } },
        }}
      />
    </QueueProvider>
  );
}
