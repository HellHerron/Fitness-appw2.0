import { Outlet, NavLink } from "react-router-dom";

export function Shell() {
  const link = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-xl text-sm ${
      isActive
        ? "bg-zinc-900 border border-zinc-800"
        : "text-zinc-300 hover:text-white"
    }`;

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-10 border-b border-zinc-900 bg-zinc-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <div className="font-semibold">Workout Recorder</div>
          <nav className="flex gap-2">
            <NavLink to="/" className={link} end>
              Start
            </NavLink>
            <NavLink to="/exercises" className={link}>
              Exercises
            </NavLink>
            <NavLink to="/progress" className={link}>
              Progress
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
