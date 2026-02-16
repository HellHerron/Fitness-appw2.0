import { useEffect, useMemo, useState } from "react";
import { db } from "../../db/db";
import type { Workout } from "../../db/schema";
import { Card } from "../../app/ui/Card";
import { startOfWeek } from "../../utils/dates";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function workoutTonnage(w: Workout) {
  let total = 0;
  for (const ex of w.exercises) {
    for (const s of ex.sets) total += (s.weight || 0) * (s.reps || 0);
  }
  return total;
}

export function ProgressPage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);

  useEffect(() => {
    (async () => {
      const all = await db.workouts.orderBy("startedAt").reverse().toArray();
      setWorkouts(all);
    })();
  }, []);

  const weekly = useMemo(() => {
    const map = new Map<number, number>();
    for (const w of workouts) {
      const wk = startOfWeek(w.startedAt);
      map.set(wk, (map.get(wk) ?? 0) + workoutTonnage(w));
    }
    return Array.from(map.entries())
      .sort((a, b) => a[0] - b[0])
      .slice(-12)
      .map(([wk, tonnage]) => ({
        week: new Date(wk).toLocaleDateString(undefined, {
          month: "short",
          day: "numeric",
        }),
        tonnage: Math.round(tonnage),
      }));
  }, [workouts]);

  return (
    <div className="space-y-4">
      <Card>
        <div className="mb-2 font-semibold">Weekly volume (tonnage)</div>
        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weekly}>
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="tonnage" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <Card>
        <div className="mb-2 font-semibold">Recent workouts</div>
        <div className="space-y-2">
          {workouts.slice(0, 10).map((w) => (
            <div
              key={w.id}
              className="flex items-center justify-between border-b border-zinc-800 py-2 last:border-b-0"
            >
              <div>
                <div className="font-medium">
                  {w.templateId ? "Template workout" : "Workout"}
                  {w.lowEnergy ? (
                    <span className="ml-2 text-xs text-zinc-400">(low energy)</span>
                  ) : null}
                </div>
                <div className="text-sm text-zinc-400">
                  {new Date(w.startedAt).toLocaleString()}
                </div>
              </div>
              <div className="text-sm text-zinc-300">
                {Math.round(workoutTonnage(w))}
              </div>
            </div>
          ))}
          {workouts.length === 0 && (
            <div className="text-sm text-zinc-400">
              No workouts yet — start one from the Start tab.
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
