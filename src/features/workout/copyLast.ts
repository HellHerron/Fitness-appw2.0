import { db } from "../../db/db";
import type { WorkoutSet } from "../../db/schema";

export async function getLastSetsForExercise(
  exerciseId: string,
  excludeWorkoutId?: string
) {
  const recent = await db.workouts
    .orderBy("startedAt")
    .reverse()
    .limit(50)
    .toArray();

  for (const w of recent) {
    if (excludeWorkoutId && w.id === excludeWorkoutId) continue;

    const match = w.exercises
      .slice()
      .sort((a, b) => a.order - b.order)
      .find((ex) => ex.exerciseId === exerciseId);

    if (!match) continue;

    const sets: WorkoutSet[] = match.sets.map((s) => ({
      id: crypto.randomUUID(),
      weight: s.weight ?? 0,
      reps: s.reps ?? 0,
      rpe: s.rpe,
      isWarmup: s.isWarmup,
      createdAt: Date.now(),
    }));

    if (sets.length > 0) return sets;
  }

  return null;
}
