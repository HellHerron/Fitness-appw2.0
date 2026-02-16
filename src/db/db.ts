import Dexie, { Table } from "dexie";
import type { Exercise, Template, Workout } from "./schema";

export class AppDB extends Dexie {
  exercises!: Table<Exercise, string>;
  templates!: Table<Template, string>;
  workouts!: Table<Workout, string>;

  constructor() {
    super("workout_recorder_db");
    this.version(1).stores({
      exercises: "id, name, muscleGroup, createdAt",
      templates: "id, name, createdAt",
      workouts: "id, startedAt, endedAt, templateId",
    });
  }
}

export const db = new AppDB();
