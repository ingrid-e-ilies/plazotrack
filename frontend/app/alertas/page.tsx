"use client";

import { Bell, Mail, Clock } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AlertasPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="shrink-0 bg-white border-b px-8 py-4">
          <h1 className="text-lg font-semibold text-foreground">Alertas</h1>
          <p className="text-sm text-muted-foreground">Configuración de notificaciones automáticas</p>
        </header>

        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4">
          <Card className="shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                Notificaciones por email
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { label: "7 días antes del plazo", desc: "Aviso anticipado para preparar el escrito" },
                { label: "3 días antes del plazo", desc: "Recordatorio urgente" },
                { label: "1 día antes del plazo", desc: "Alerta crítica" },
                { label: "El mismo día del plazo", desc: "Notificación de último momento" },
              ].map(({ label, desc }) => (
                <div key={label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{label}</p>
                    <p className="text-xs text-muted-foreground">{desc}</p>
                  </div>
                  <div className="w-9 h-5 rounded-full bg-primary relative cursor-pointer">
                    <div className="absolute right-0.5 top-0.5 w-4 h-4 rounded-full bg-white shadow-sm" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                Horario de envío
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-muted rounded-lg px-4 py-3">
                  <p className="text-sm font-medium text-foreground">08:00</p>
                  <p className="text-xs text-muted-foreground">Los emails se envían cada mañana a esta hora</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="rounded-lg bg-accent/50 border border-accent px-4 py-3 flex items-start gap-3">
            <Bell className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-medium text-foreground">Sistema de alertas activo</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Las alertas por email se envían automáticamente cada mañana a los abogados asignados a cada plazo.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
