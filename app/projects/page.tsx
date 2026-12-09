
import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import ProjectSearch from "./project-search";

export const metadata: Metadata = {
  title: "Projects | John Paul Quider",
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 py-20 sm:px-8 sm:py-28">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
        Selected work
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        Projects
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
        A selection of systems and database projects I have worked on as a
        student.
      </p>
      <ProjectSearch projects={projects} />
    </main>
  );
}
