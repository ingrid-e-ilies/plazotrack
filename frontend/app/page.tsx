"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  CheckCircle,
  Clock,
  Plus,
  Calendar,
  ChevronRight,
  Inbox,
} from "lucide-react";
import Sidebar from "@/components/Sidebar";
import NewCaseDialog from "@/components/NewCaseDialog";
import NewDeadlineDialog from "@/components/NewDeadlineDialog";

const API = process.env.NEXT_PUBLIC_API_URL;
const FIRM_ID = "00000000-0000-0000-0000-000000000001";

type Deadline = {
  id: string;
  title: string;
  due_date: string;
  notes: string | null;
  cases: { name: string; client_name: string };
};

function daysUntil(dateStr: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dateStr);
  return Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function urgencyConfig(days: number) {
  if (days < 0) return { label: "Vencido", color: "bg-red-100 text-red-700 border-red-200", dot: "bg-red-500", bar: "bg-red-500" };
  if (days === 0) return { label: "Hoy", color: "bg-red-100 text-red-700 border-red-200", dot: "bg-red-500", bar: "bg-red-500" };
  if (days <= 3) return { label: `${days}d`, color: "bg-orange-100 text-orange-700 border-orange-200", dot: "bg-orange-400", bar: "bg-orange-400" };
  if (days <= 7) return { label: `${days}d`, color: "bg-yellow-100 text-yellow-700 border-yellow-200", dot: "bg-yellow-400", bar: "bg-yellow-400" };
  return { label: `${days}d`, color: "bg-blue-50 text-blue-600 border-blue-100", dot: "bg-blue-400", bar: "bg-blue-400" };
}

export default function Dashboard() {
  const [deadlines, setDeadlines] = useState<Deadline[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNewCase, setShowNewCase] = useState(false);
  const [showNewDeadline, setShowNewDeadline] = useState(false);

  async function fetchDeadlines() {
    try {
      const res = await fetch(`${API}/deadlines/?firm_id=${FIRM_ID}`);
      const data = await res.json();
      setDeadlines(Array.isArray(data) ? data : []);
    } catch {
      setDeadlines([]);
    } finally {
      setLoading(false);
    }
  }

  async function completeDeadline(id: string) {
    await fetch(`${API}/deadlines/${id}/complete`, { method: "PATCH" });
    fetchDeadlines();
  }

  useEffect(() => { fetchDeadlines(); }, []);

  const critical = deadlines.filter((d) => daysUntil(d.due_date) <= 0);
  const urgent = deadlines.filter((d) => { const d2 = daysUntil(d.due_date); return d2 > 0 && d2 <= 7; });
  const upcoming = deadlines.filter((d) => daysUntil(d.due_date) > 7);
  const today = new Date().toLocaleDateString("es-ES", { weekday: "long", day: "numeric", month: "long" });

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />

      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Topbar */}
        <header className="shrink-0 bg-white border-b px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-foreground capitalize">{today}</h1>
            <p className="text-sm text-muted-foreground">
              {deadlines.length === 0 ? "Sin plazos pendientes" : `${deadlines.length} plazos pendientes`}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowNewCase(true)}>
              <Plus className="w-3.5 h-3.5 mr-1.5" />
              Nuevo caso
            </Button>
            <Button size="sm" onClick={() => setShowNewDeadline(true)}>
              <Plus className="w-3.5 h-3.5 mr-1.5" />
              Añadir plazo
            </Button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-6">
          {/* Stats */}
          <div className="grid grid-cols-4 gap-4">
            <StatCard
              label="Vencidos"
              value={critical.length}
              icon={<AlertTriangle className="w-4 h-4 text-red-500" />}
              accent="border-l-red-500"
            />
            <StatCard
              label="Esta semana"
              value={urgent.length}
              icon={<Clock className="w-4 h-4 text-orange-400" />}
              accent="border-l-orange-400"
            />
            <StatCard
              label="Próximos"
              value={upcoming.length}
              icon={<Calendar className="w-4 h-4 text-blue-500" />}
              accent="border-l-blue-500"
            />
            <StatCard
              label="Total pendientes"
              value={deadlines.length}
              icon={<CheckCircle className="w-4 h-4 text-muted-foreground" />}
              accent="border-l-border"
            />
          </div>

          {/* Empty state */}
          {!loading && deadlines.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4">
                <Inbox className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground">Sin plazos pendientes</p>
              <p className="text-sm text-muted-foreground mt-1">Crea un caso y añade tu primer plazo.</p>
              <Button className="mt-4" size="sm" onClick={() => setShowNewDeadline(true)}>
                <Plus className="w-3.5 h-3.5 mr-1.5" /> Añadir plazo
              </Button>
            </div>
          )}

          {/* Critical */}
          {critical.length > 0 && (
            <Section title="Vencidos o vencen hoy" accent="text-red-600">
              {critical.map((d) => <DeadlineRow key={d.id} deadline={d} onComplete={completeDeadline} />)}
            </Section>
          )}

          {/* Urgent */}
          {urgent.length > 0 && (
            <Section title="Esta semana" accent="text-orange-600">
              {urgent.map((d) => <DeadlineRow key={d.id} deadline={d} onComplete={completeDeadline} />)}
            </Section>
          )}

          {/* Upcoming */}
          {upcoming.length > 0 && (
            <Section title="Más adelante">
              {upcoming.map((d) => <DeadlineRow key={d.id} deadline={d} onComplete={completeDeadline} />)}
            </Section>
          )}
        </div>
      </main>

      <NewCaseDialog open={showNewCase} onClose={() => setShowNewCase(false)} firmId={FIRM_ID} />
      <NewDeadlineDialog
        open={showNewDeadline}
        onClose={() => { setShowNewDeadline(false); fetchDeadlines(); }}
        firmId={FIRM_ID}
      />
    </div>
  );
}

function StatCard({ label, value, icon, accent }: { label: string; value: number; icon: React.ReactNode; accent: string }) {
  return (
    <Card className={`border-l-4 ${accent} shadow-none`}>
      <CardContent className="pt-5 pb-4">
        <div className="flex items-center justify-between mb-2">
          {icon}
          <span className="text-2xl font-bold text-foreground">{value}</span>
        </div>
        <p className="text-xs text-muted-foreground font-medium">{label}</p>
      </CardContent>
    </Card>
  );
}

function Section({ title, accent, children }: { title: string; accent?: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className={`text-xs font-semibold uppercase tracking-wider mb-3 ${accent ?? "text-muted-foreground"}`}>
        {title}
      </h2>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function DeadlineRow({ deadline, onComplete }: { deadline: Deadline; onComplete: (id: string) => void }) {
  const days = daysUntil(deadline.due_date);
  const cfg = urgencyConfig(days);

  return (
    <div className="group flex items-center gap-4 bg-white border border-border rounded-lg px-4 py-3.5 hover:border-primary/30 hover:shadow-sm transition-all">
      <div className={`w-2 h-2 rounded-full shrink-0 ${cfg.dot}`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">{deadline.title}</p>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-xs text-muted-foreground">{deadline.cases.name}</span>
          {deadline.cases.client_name && (
            <>
              <ChevronRight className="w-3 h-3 text-muted-foreground/40" />
              <span className="text-xs text-muted-foreground">{deadline.cases.client_name}</span>
            </>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3 shrink-0">
        <span className="text-xs text-muted-foreground">{formatDate(deadline.due_date)}</span>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${cfg.color}`}>
          {cfg.label}
        </span>
        <button
          onClick={() => onComplete(deadline.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity w-7 h-7 rounded-full flex items-center justify-center hover:bg-green-50"
          title="Marcar como completado"
        >
          <CheckCircle className="w-4 h-4 text-green-500" />
        </button>
      </div>
    </div>
  );
}
