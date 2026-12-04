import type { ReactNode } from "react";

export default function ProjectsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <div className="border-b border-slate-800 bg-slate-900/40">
        <p className="mx-auto w-full max-w-6xl px-6 py-4 text-sm font-semibold text-slate-300 sm:px-8">
          My Projects
        </p>
      </div>
      {children}
    </>
  );
}
