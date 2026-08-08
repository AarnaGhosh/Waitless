import StatusBadge from "@/components/ui/StatusBadge";

export default function QueueTable({ tickets }) {
  if (tickets.length === 0) {
    return (
      <div className="text-center py-12 text-text-faint text-sm">
        No one waiting right now — the queue is clear.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-text-faint text-xs border-b border-border-soft">
            <th className="pb-3 font-medium">Token</th>
            <th className="pb-3 font-medium">Department</th>
            <th className="pb-3 font-medium">Name</th>
            <th className="pb-3 font-medium">Reason</th>
            <th className="pb-3 font-medium">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border-soft">
          {tickets.map((t) => (
            <tr key={t.id}>
              <td className="py-3 font-mono text-text">{t.id}</td>
              <td className="py-3 text-text-muted">{t.departmentName}</td>
              <td className="py-3 text-text-muted">{t.name}</td>
              <td className="py-3 text-text-faint">{t.reason || "—"}</td>
              <td className="py-3">
                <StatusBadge status={t.status} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
