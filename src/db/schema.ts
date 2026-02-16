export type ID = string;

export type MuscleGroup =
  | "chest"
  | "back"
  | "legs"
  | "shoulders"
  | "arms"
  | "core"
  | "full";

export type Exercise = {
  id: ID;
  name: string;
  muscleGroup: MuscleGroup;
  equipment?: string;
  isBodyweight?: boolean;
  notes?: string;
  createdAt: number;
};

export type TemplateItem = {
  exerciseId: ID;
  order: number;
  targetSets: number;
  repMin: number;
  repMax: number;
  restSec?: number;
};

export type Template = {
  id: ID;
  name: string;
  items: TemplateItem[];
  createdAt: number;
};

export type WorkoutSet = {
  id: ID;
  weight: number;
  reps: number;
  rpe?: number;
  isWarmup?: boolean;
  createdAt: number;
};

export type WorkoutExercise = {
  id: ID;
  exerciseId: ID;
  order: number;
  notes?: string;
  sets: WorkoutSet[];
};

export type Workout = {
  id: ID;
  templateId?: ID;
  startedAt: number;
  endedAt?: number;
  notes?: string;
  lowEnergy?: boolean;
  exercises: WorkoutExercise[];
};
