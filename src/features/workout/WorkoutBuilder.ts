import type { Template, Workout, WorkoutExercise } from "../../db/schema";

const uid = () => crypto.randomUUID();

export function buildWorkoutFromTemplate(t: Template, lowEnergy: boolean): Workout {
  const now = Date.now();
  const volumeFactor = lowEnergy ? 0.65 : 1;

  const exercises: WorkoutExercise[] = t.items
    .sort((a, b) => a.order - b.order)
    .map((it) => {
      const targetSets = Math.max(1, Math.round(it.targetSets * volumeFactor));
      return {
        id: uid(),
        exerciseId: it.exerciseId,
        order: it.order,
        sets: Array.from({ length: targetSets }, () => ({
          id: uid(),
          weight: 0,
          reps: it.repMin,
          createdAt: now,
        })),
      };
    });

  return {
    id: uid(),
    templateId: t.id,
    startedAt: now,
    lowEnergy,
    exercises,
  };
}
