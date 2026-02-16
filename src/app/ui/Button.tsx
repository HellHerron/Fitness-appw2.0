import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost";
};

export function Button({ className = "", variant = "primary", ...props }: Props) {
  const base =
    "rounded-xl px-4 py-2 text-sm font-medium transition active:scale-[0.98]";
  const styles =
    variant === "primary"
      ? "bg-zinc-100 text-zinc-900 hover:bg-white"
      : "bg-transparent text-zinc-100 hover:bg-zinc-900 border border-zinc-800";
  return <button className={`${base} ${styles} ${className}`} {...props} />;
}
