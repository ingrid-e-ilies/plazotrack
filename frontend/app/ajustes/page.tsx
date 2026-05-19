"use client";

import { Building2, User, CreditCard, Shield } from "lucide-react";
import Sidebar from "@/components/Sidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function AjustesPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="shrink-0 bg-white border-b px-8 py-4">
          <h1 className="text-lg font-semibold text-foreground">Ajustes</h1>
          <p className="text-sm text-muted-foreground">Configura tu bufete y cuenta</p>
        </header>

        <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4 max-w-2xl">
          <Card className="shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Building2 className="w-4 h-4 text-primary" />
                Datos del bufete
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1">
                <Label htmlFor="firm-name">Nombre del bufete</Label>
                <Input id="firm-name" defaultValue="Bufete Demo" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="firm-email">Email de notificaciones</Label>
                <Input id="firm-email" type="email" placeholder="contacto@bufete.com" />
              </div>
              <Button size="sm" className="mt-2">Guardar cambios</Button>
            </CardContent>
          </Card>

          <Card className="shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <User className="w-4 h-4 text-primary" />
                Tu perfil
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1">
                <Label htmlFor="user-name">Nombre</Label>
                <Input id="user-name" placeholder="Tu nombre" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="user-email">Email</Label>
                <Input id="user-email" type="email" placeholder="tu@email.com" />
              </div>
              <Button size="sm" className="mt-2">Guardar cambios</Button>
            </CardContent>
          </Card>

          <Card className="shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-primary" />
                Plan actual
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                <div>
                  <p className="text-sm font-medium text-foreground">Plan gratuito</p>
                  <p className="text-xs text-muted-foreground">1 usuario · casos ilimitados</p>
                </div>
                <Button size="sm" variant="outline">Actualizar plan</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                Seguridad
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1">
                <Label htmlFor="password">Nueva contraseña</Label>
                <Input id="password" type="password" placeholder="••••••••" />
              </div>
              <Button size="sm" variant="outline">Cambiar contraseña</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
