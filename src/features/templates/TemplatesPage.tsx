import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { db } from "../../db/db";
import type { Template } from "../../db/schema";
import { Card } from "../../app/ui/Card";
import { Button } from "../../app/ui/Button";

export function TemplatesPage() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [lowEnergy, setLowEnergy] = useState(false);
  const nav = useNavigate();

  useEffect(() => {
    db.templates.toCollection().sortBy("createdAt").then(setTemplates);
  }, []);

  const start = (templateId: string) => {
    const q = lowEnergy ? "?lowEnergy=1" : "";
    nav(`/workout/${templateId}${q}`);
  };

  return (
    <div className="space-y-4">
      <Card className="flex items-center justify-between gap-3">
        <div>
          <div className="font-medium">Low Energy Day</div>
          <div className="text-sm text-zinc-400">
            Cuts volume automatically while keeping you consistent.
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={lowEnergy}
            onChange={(e) => setLowEnergy(e.target.checked)}
            className="h-4 w-4"
          />
          On
        </label>
      </Card>

      <div className="grid gap-3">
        {templates.map((t) => (
          <Card key={t.id} className="flex items-center justify-between">
            <div>
              <div className="text-lg font-semibold">{t.name}</div>
              <div className="text-sm text-zinc-400">
                {t.items.length} exercises
              </div>
            </div>
            <Button onClick={() => start(t.id)}>Start</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}
