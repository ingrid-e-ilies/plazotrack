"use client";

import { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const API = process.env.NEXT_PUBLIC_API_URL;

type Case = { id: string; name: string; client_name: string };

export default function NewDeadlineDialog({
  open,
  onClose,
  firmId,
}: {
  open: boolean;
  onClose: () => void;
  firmId: string;
}) {
  const [cases, setCases] = useState<Case[]>([]);
  const [caseId, setCaseId] = useState("");
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      fetch(`${API}/cases/?firm_id=${firmId}`)
        .then((r) => r.json())
        .then(setCases);
    }
  }, [open, firmId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!caseId || !title.trim() || !dueDate) return;
    setLoading(true);
    await fetch(`${API}/deadlines/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ case_id: caseId, title, due_date: dueDate, notes }),
    });
    setTitle("");
    setDueDate("");
    setNotes("");
    setCaseId("");
    setLoading(false);
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Nuevo plazo</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          <div className="space-y-1">
            <Label htmlFor="case">Caso</Label>
            <select
              id="case"
              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={caseId}
              onChange={(e) => setCaseId(e.target.value)}
              required
            >
              <option value="">Selecciona un caso...</option>
              {cases.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} {c.client_name ? `· ${c.client_name}` : ""}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <Label htmlFor="title">Descripción del plazo</Label>
            <Input
              id="title"
              placeholder="Ej: Contestación a la demanda"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="due">Fecha límite</Label>
            <Input
              id="due"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              required
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="notes">Notas (opcional)</Label>
            <Input
              id="notes"
              placeholder="Notas adicionales..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Guardando..." : "Añadir plazo"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
