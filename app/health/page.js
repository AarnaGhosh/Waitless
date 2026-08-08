import { CheckCircle2, XCircle } from "lucide-react";
import PageWrapper from "@/components/layout/PageWrapper";
import Card from "@/components/ui/Card";
import { DEPARTMENTS } from "@/data/departments";

// Mock async "fetch" -- acceptable for the Foundations phase per the FE-04
// brief's own Q&A: a local/fake async function is fine here, a real backend
// comes later once AI features are wired up in the Build phase.
async function getHealthStatus() {
  await new Promise((resolve) => setTimeout(resolve, 150));
  return {
    status: "ok",
    service: "waitless-web",
    timestamp: new Date().toISOString(),
    departments: DEPARTMENTS.map((d) => ({ id: d.id, name: d.name, status: "ok" })),
    checks: [
      { name: "App Router rendering", ok: true },
      { name: "Design tokens loaded", ok: true },
      { name: "Department data reachable", ok: true },
    ],
  };
}

export const metadata = { title: "Health — Waitless" };

// Server Component that awaits the fetch directly -- this is the deliverable
// FE-04 asks for: a health-check page that renders fetched data.
export default async function HealthPage() {
  const health = await getHealthStatus();

  return (
    <PageWrapper>
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="flex items-center gap-3 mb-8">
          <CheckCircle2 className="text-success" size={28} />
          <div>
            <h1 className="text-2xl font-bold text-text">System status: {health.status}</h1>
            <p className="text-text-faint text-sm font-mono">{health.timestamp}</p>
          </div>
        </div>

        <Card className="p-6 mb-6">
          <h2 className="font-semibold text-text mb-4">Checks</h2>
          <ul className="space-y-3">
            {health.checks.map((c) => (
              <li key={c.name} className="flex items-center gap-2 text-sm">
                {c.ok ? (
                  <CheckCircle2 size={16} className="text-success" />
                ) : (
                  <XCircle size={16} className="text-danger" />
                )}
                <span className="text-text-muted">{c.name}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="p-6">
          <h2 className="font-semibold text-text mb-4">Departments</h2>
          <ul className="space-y-2">
            {health.departments.map((d) => (
              <li key={d.id} className="flex items-center justify-between text-sm">
                <span className="text-text-muted">{d.name}</span>
                <span className="text-success font-mono text-xs">{d.status}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </PageWrapper>
  );
}
