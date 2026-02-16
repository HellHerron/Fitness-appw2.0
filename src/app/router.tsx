import { createBrowserRouter } from "react-router-dom";
import { Shell } from "./layout/Shell";
import { TemplatesPage } from "../features/templates/TemplatesPage";
import { ActiveWorkoutPage } from "../features/workout/ActiveWorkoutPage";
import { ExercisesPage } from "../features/exercises/ExercisesPage";
import { ExerciseDetailPage } from "../features/exercises/ExerciseDetailPage";
import { ProgressPage } from "../features/progress/ProgressPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Shell />,
    children: [
      { index: true, element: <TemplatesPage /> },
      { path: "workout/:templateId", element: <ActiveWorkoutPage /> },
      { path: "exercises", element: <ExercisesPage /> },
      { path: "exercises/:exerciseId", element: <ExerciseDetailPage /> },
      { path: "progress", element: <ProgressPage /> },
    ],
  },
]);
