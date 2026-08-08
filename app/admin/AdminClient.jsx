"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import toast from "react-hot-toast";
import { Users, CheckCircle2, TimerReset } from "lucide-react";
import { DEPARTMENTS } from "@/data/departments";
import { useQueue } from "@/hooks/useQueue";
import Sidebar from "@/components/admin/Sidebar";
import StatCard from "@/components/admin/StatCard";
import NowServingPanel from "@/components/admin/NowServingPanel";
import QueueTable from "@/components/admin/QueueTable";
import ResetControl from "@/components/admin/ResetControl";
import Card from "@/components/ui/Card";

// Lazy-loaded so recharts (and its ~90kb) ships as its own chunk -- a visitor
// booking an appointment never downloads the admin charting library.
const BacklogChart = dynamic(() => import("@/components/admin/BacklogChart"), {
  ssr: false,
  loading: () => <div className="h-64 flex items-center justify-center text-text-faint text-sm">Loading chart…</div>,
});

export default function AdminClient() {
  const { state, callNext, completeServing, resetAll, backlogByDepartment } = useQueue();
  const [filter, setFilter] = useState("all");

  const visibleDepartments =
    filter === "all" ? DEPARTMENTS : DEPARTMENTS.filter((d) => d.id === filter);

  const totalWaiting = DEPARTMENTS.reduce((sum, d) => sum + state.queues[d.id].length, 0);
  const totalServedToday = DEPARTMENTS.reduce((sum, d) => sum + state.servedToday[d.id], 0);
  const totalBacklogMinutes = backlogByDepartment.reduce((sum, b) => sum + b.backlogMinutes, 0);

  const allTickets = visibleDepartments.flatMap((d) =>
    state.queues[d.id].map((t) => ({ ...t, departmentName: d.name }))
  );

  const handleCallNext = (deptId) => {
    const dept = DEPARTMENTS.find((d) => d.id === deptId);
    callNext(deptId);
    toast.success(`Called next token — ${dept.shortName}`);
  };

  const handleReset = () => {
    resetAll();
    toast("Day reset — all queues cleared", { icon: "↺" });
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-text">Admin dashboard</h1>
          <p className="text-text-muted text-sm">Call next, track backlog, run the day.</p>
        </div>
        <ResetControl onReset={handleReset} />
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <StatCard label="Waiting now" value={totalWaiting} icon={Users} accent="var(--color-primary)" />
        <StatCard label="Served today" value={totalServedToday} icon={CheckCircle2} accent="var(--color-success)" />
        <StatCard label="Backlog (min)" value={totalBacklogMinutes} icon={TimerReset} accent="var(--color-accent)" />
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-8">
        <Sidebar selected={filter} onSelect={setFilter} />

        <div className="flex flex-col gap-8 min-w-0">
          <div className="grid sm:grid-cols-2 gap-4">
            {visibleDepartments.map((d) => (
              <NowServingPanel
                key={d.id}
                department={d}
                nowServing={
                  state.nowServing[d.id] && state.nowServing[d.id].status === "now-serving"
                    ? state.nowServing[d.id]
                    : null
                }
                waitingCount={state.queues[d.id].length}
                onCallNext={handleCallNext}
                onComplete={completeServing}
              />
            ))}
          </div>

          <Card className="p-6">
            <h2 className="font-semibold text-text mb-4">Backlog by department</h2>
            <BacklogChart data={backlogByDepartment} />
          </Card>

          <Card className="p-6">
            <h2 className="font-semibold text-text mb-4">Waiting list</h2>
            <QueueTable tickets={allTickets} />
          </Card>
        </div>
      </div>
    </div>
  );
}
