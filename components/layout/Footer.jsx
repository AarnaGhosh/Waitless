export default function Footer() {
  return (
    <footer className="border-t border-border-soft mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-text-faint">
        <p>&copy; {new Date().getFullYear()} Waitless. Built for walk-in counters that hate waiting rooms.</p>
        <p className="font-mono text-xs">No account needed &middot; Runs entirely in your browser</p>
      </div>
    </footer>
  );
}
