"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Ticket } from "lucide-react";
import { useQueue } from "@/hooks/useQueue";

const LINKS = [
  { href: "/book", label: "Book" },
  { href: "/queue", label: "My Queue" },
  { href: "/admin", label: "Admin" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { activeTicket } = useQueue();

  const NavLink = ({ href, label, onClick }) => {
    const isActive = pathname === href;
    return (
      <Link
        href={href}
        onClick={onClick}
        className={`relative text-sm font-medium transition-colors ${
          isActive ? "text-text" : "text-text-muted hover:text-text"
        }`}
      >
        {label}
        {label === "My Queue" && activeTicket && (
          <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-accent pulse-live align-middle" />
        )}
        {isActive && (
          <span className="absolute -bottom-3 left-0 right-0 h-0.5 bg-primary rounded-full" />
        )}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-bg/80 border-b border-border-soft">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display font-semibold text-lg text-text">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Ticket size={16} className="text-white" />
          </span>
          Waitless
        </Link>

        <div className="hidden sm:flex items-center gap-8">
          {LINKS.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="sm:hidden p-2 -mr-2 text-text-muted hover:text-text"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="sm:hidden border-t border-border-soft bg-bg-soft px-6 py-4 flex flex-col gap-4">
          {LINKS.map((link) => (
            <NavLink key={link.href} {...link} onClick={() => setOpen(false)} />
          ))}
        </div>
      )}
    </header>
  );
}
