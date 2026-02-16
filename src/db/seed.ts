import { db } from "./db";
import type { Exercise, Template } from "./schema";

const uid = () => crypto.randomUUID();

export async function seedIfEmpty() {
  const count = await db.templates.count();
  if (count > 0) return;

  const now = Date.now();

  const exercises: Exercise[] = [
    { id: uid(), name: "Bench Press", muscleGroup: "chest", equipment: "barbell", createdAt: now },
    { id: uid(), name: "Incline DB Press", muscleGroup: "chest", equipment: "dumbbell", createdAt: now },
    { id: uid(), name: "Overhead Press", muscleGroup: "shoulders", equipment: "barbell", createdAt: now },
    { id: uid(), name: "Lateral Raise", muscleGroup: "shoulders", equipment: "dumbbell", createdAt: now },
    { id: uid(), name: "Triceps Pushdown", muscleGroup: "arms", equipment: "cable", createdAt: now },

    { id: uid(), name: "Pull-up", muscleGroup: "back", equipment: "bodyweight", isBodyweight: true, createdAt: now },
    { id: uid(), name: "Barbell Row", muscleGroup: "back", equipment: "barbell", createdAt: now },
    { id: uid(), name: "Cable Row", muscleGroup: "back", equipment: "cable", createdAt: now },
    { id: uid(), name: "Rear Delt Fly", muscleGroup: "shoulders", equipment: "machine", createdAt: now },
    { id: uid(), name: "DB Curl", muscleGroup: "arms", equipment: "dumbbell", createdAt: now },

    { id: uid(), name: "Squat", muscleGroup: "legs", equipment: "barbell", createdAt: now },
    { id: uid(), name: "Romanian Deadlift", muscleGroup: "legs", equipment: "barbell", createdAt: now },
    { id: uid(), name: "Leg Curl", muscleGroup: "legs", equipment: "machine", createdAt: now },
    { id: uid(), name: "Leg Extension", muscleGroup: "legs", equipment: "machine", createdAt: now },
    { id: uid(), name: "Calf Raise", muscleGroup: "legs", equipment: "machine", createdAt: now },
  ];

  await db.exercises.bulkAdd(exercises);

  const byName = (n: string) => exercises.find(e => e.name === n)!.id;

  const makeTpl = (name: string, items: Array<[string, number, number, number]>) => {
    const tid = uid();
    const t: Template = {
      id: tid,
      name,
      createdAt: now,
      items: items.map(([exerciseName, sets, repMin, repMax], idx) => ({
        exerciseId: byName(exerciseName),
        order: idx,
        targetSets: sets,
        repMin,
        repMax,
        restSec: 120,
      })),
    };
    return t;
  };

  const push = makeTpl("Push", [
    ["Bench Press", 3, 6, 10],
    ["Incline DB Press", 3, 8, 12],
    ["Overhead Press", 3, 6, 10],
    ["Lateral Raise", 3, 12, 20],
    ["Triceps Pushdown", 3, 10, 15],
  ]);

  const pull = makeTpl("Pull", [
    ["Pull-up", 3, 6, 10],
    ["Barbell Row", 3, 6, 10],
    ["Cable Row", 3, 8, 12],
    ["Rear Delt Fly", 3, 12, 20],
    ["DB Curl", 3, 8, 12],
  ]);

  const legs = makeTpl("Legs", [
    ["Squat", 3, 6, 10],
    ["Romanian Deadlift", 3, 6, 10],
    ["Leg Curl", 3, 10, 15],
    ["Leg Extension", 3, 10, 15],
    ["Calf Raise", 4, 8, 15],
  ]);

  await db.templates.bulkAdd([push, pull, legs]);
}
