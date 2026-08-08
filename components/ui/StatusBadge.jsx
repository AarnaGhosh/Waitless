const STATUS_STYLES = {
  waiting: "bg-warning/10 text-warning border-warning/30",
  "now-serving": "bg-accent/10 text-accent border-accent/30",
  completed: "bg-success/10 text-success border-success/30",
};

const STATUS_LABELS = {
  waiting: "Waiting",
  "now-serving": "Now serving",
  completed: "Completed",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${STATUS_STYLES[status] ?? STATUS_STYLES.waiting}`}
    >
      {status === "now-serving" && (
        <span className="w-1.5 h-1.5 rounded-full bg-accent pulse-live" />
      )}
      {STATUS_LABELS[status] ?? status}
    </span>
  );
}
