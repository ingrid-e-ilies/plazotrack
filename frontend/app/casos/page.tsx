"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, FolderOpen, ChevronRight, Circle } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import NewCaseDialog from "@/components/NewCaseDialog";

const API = process.env.NEXT_PUBLIC_API_URL;
const FIRM_ID = "00000000-0000-0000-0000-000000000001";

type Case = { id: string; name: string; client_name: string; created_at: string; status: string };

export default function CasosPage() {
  const [cases, setCases] = useState<Case[]>([]);
  const [loading, setLoading] = useState(true);
  const [showNew, setShowNew] = useState(false);

  async function fetchCases() {
    try {
      const res = await fetch(`${API}/cases/?firm_id=${FIRM_ID}`);
      const data = await res.json();
      setCases(Array.isArray(data) ? data : []);
    } catch {
      setCases([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchCases(); }, []);

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="shrink-0 bg-white border-b px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-foreground">Casos</h1>
            <p className="text-sm text-muted-foreground">{cases.length} casos activos</p>
          </div>
          <Button size="sm" onClick={() => setShowNew(true)}>
            <Plus className="w-3.5 h-3.5 mr-1.5" /> Nuevo caso
          </Button>
        </header>

        <div className="flex-1 overflow-y-auto px-8 py-6">
          {loading && <p className="text-sm text-muted-foreground">Cargando...</p>}

          {!loading && cases.length === 0 && (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center mb-4">
                <FolderOpen className="w-6 h-6 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground">Sin casos todavía</p>
              <p className="text-sm text-muted-foreground mt-1">Crea tu primer caso para empezar a gestionar plazos.</p>
              <Button className="mt-4" size="sm" onClick={() => setShowNew(true)}>
                <Plus className="w-3.5 h-3.5 mr-1.5" /> Crear caso
              </Button>
            </div>
          )}

          <div className="space-y-2">
            {cases.map((c) => (
              <Card key={c.id} className="shadow-none hover:border-primary/30 hover:shadow-sm transition-all cursor-pointer">
                <CardContent className="py-4 px-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shrink-0">
                      <FolderOpen className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{c.name}</p>
                      {c.client_name && (
                        <p className="text-xs text-muted-foreground mt-0.5">{c.client_name}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center gap-1.5">
                        <Circle className="w-2 h-2 fill-green-400 text-green-400" />
                        <span className="text-xs text-muted-foreground">Activo</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground/40" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <NewCaseDialog
        open={showNew}
        onClose={() => { setShowNew(false); fetchCases(); }}
        firmId={FIRM_ID}
      />
    </div>
  );
}
