import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { db } from "../../db/db";
import type { Exercise, Template, Workout } from "../../db/schema";
import { buildWorkoutFromTemplate } from "./WorkoutBuilder";
import { getLastSetsForExercise } from "./copyLast";
import { Card } from "../../app/ui/Card";
import { Button } from "../../app/ui/Button";
import { Input } from "../../app/ui/Input";

export function ActiveWorkoutPage() {
  const { templateId } = useParams();
  const [search] = useSearchParams();
  const nav = useNavigate();

  const lowEnergy = search.get("lowEnergy") === "1";

  const [template, setTemplate] = useState<Template | null>(null);
  const [exerciseMap, setExerciseMap] = useState<Record<string, Exercise>>({});
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [notes, setNotes] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      if (!templateId) return;
      const t = await db.templates.get(templateId);
      if (!t) return;

      const exs = await db.exercises.toArray();
      const map: Record<string, Exercise> = {};
      for (const e of exs) map[e.id] = e;

      setTemplate(t);
      setExerciseMap(map);
      setWorkout(buildWorkoutFromTemplate(t, lowEnergy));
    })();
  }, [templateId, lowEnergy]);

  const durationText = useMemo(() => {
    if (!workout) return "";
    const mins = Math.floor((Date.now() - workout.startedAt) / 60000);
    return `${mins} min`;
  }, [workout]);

  if (!template || !workout) return <div className="text-zinc-400">Loading…</div>;

  const updateSet = (
    wxId: string,
    setId: string,
    patch: Partial<{ weight: number; reps: number; rpe?: number }>
  ) => {
    setWorkout((w) => {
      if (!w) return w;
      return {
        ...w,
        exercises: w.exercises.map((ex) => {
          if (ex.id !== wxId) return ex;
          return {
            ...ex,
            sets: ex.sets.map((s) => (s.id === setId ? { ...s, ...patch } : s)),
          };
        }),
      };
    });
  };

  const addSet = (wxId: string) => {
    setWorkout((w) => {
      if (!w) return w;
      return {
        ...w,
        exercises: w.exercises.map((ex) => {
          if (ex.id !== wxId) return ex;
          const last = ex.sets[ex.sets.length - 1];
          return {
            ...ex,
            sets: [
              ...ex.sets,
              {
                id: crypto.randomUUID(),
                weight: last?.weight ?? 0,
                reps: last?.reps ?? 8,
                createdAt: Date.now(),
              },
            ],
          };
        }),
      };
    });
  };

  const copyLast = async (wxId: string) => {
    const wx = workout.exercises.find((e) => e.id === wxId);
    if (!wx) return;

    const lastSets = await getLastSetsForExercise(wx.exerciseId, workout.id);
    if (!lastSets) {
      setToast("No previous sets found for this exercise yet.");
      setTimeout(() => setToast(null), 2000);
      return;
    }

    setWorkout((w) => {
      if (!w) return w;
      return {
        ...w,
        exercises: w.exercises.map((ex) =>
          ex.id === wxId ? { ...ex, sets: lastSets } : ex
        ),
      };
    });

    setToast("Copied last sets.");
    setTimeout(() => setToast(null), 1500);
  };

  const finish = async () => {
    const finished: Workout = {
      ...workout,
      endedAt: Date.now(),
      notes: notes.trim() || undefined,
    };
    await db.workouts.put(finished);
    nav("/progress");
  };

  return (
    <div className="space-y-4">
      <Card className="flex items-start justify-between gap-4">
        <div>
          <div className="text-lg font-semibold">{template.name}</div>
          <div className="text-sm text-zinc-400">
            {lowEnergy ? "Low energy day • " : ""}
            {durationText}
          </div>
        </div>
        <Button onClick={finish}>Finish</Button>
      </Card>

      {toast && (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/70 px-3 py-2 text-sm text-zinc-200">
          {toast}
        </div>
      )}

      <Card>
        <div className="text-sm text-zinc-400 mb-2">Workout notes</div>
        <Input
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Sleep, stress, tweaks…"
        />
      </Card>

      <div className="space-y-3">
        {workout.exercises
          .slice()
          .sort((a, b) => a.order - b.order)
          .map((wx) => {
            const ex = exerciseMap[wx.exerciseId];
            return (
              <Card key={wx.id} className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="font-semibold">{ex?.name ?? "Exercise"}</div>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      onClick={() => copyLast(wx.id)}
                      title="Replace sets with the last time you did this exercise"
                    >
                      Copy last
                    </Button>
                    <Button variant="ghost" onClick={() => addSet(wx.id)}>
                      + Set
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  {wx.sets.map((s, idx) => (
                    <div key={s.id} className="grid grid-cols-12 gap-2 items-center">
                      <div className="col-span-2 text-sm text-zinc-400">
                        Set {idx + 1}
                      </div>

                      <div className="col-span-5">
                        <label className="text-xs text-zinc-400">Weight (kg)</label>
                        <Input
                          type="number"
                          inputMode="decimal"
                          value={Number.isFinite(s.weight) ? s.weight : 0}
                          onChange={(e) =>
                            updateSet(wx.id, s.id, { weight: Number(e.target.value) })
                          }
                        />
                      </div>

                      <div className="col-span-3">
                        <label className="text-xs text-zinc-400">Reps</label>
                        <Input
                          type="number"
                          inputMode="numeric"
                          value={Number.isFinite(s.reps) ? s.reps : 0}
                          onChange={(e) =>
                            updateSet(wx.id, s.id, { reps: Number(e.target.value) })
                          }
                        />
                      </div>

                      <div className="col-span-2">
                        <label className="text-xs text-zinc-400">RPE</label>
                        <Input
                          type="number"
                          inputMode="numeric"
                          placeholder="—"
                          value={s.rpe ?? ""}
                          onChange={(e) => {
                            const v = e.target.value.trim();
                            updateSet(wx.id, s.id, {
                              rpe: v === "" ? undefined : Number(v),
                            });
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            );
          })}
      </div>
    </div>
  );
}
