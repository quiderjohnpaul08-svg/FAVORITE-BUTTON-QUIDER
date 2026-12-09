"use client";

import { useState } from "react";
import Link from "next/link";

type ProjectSearchProps = {
  projects: ReadonlyArray<{
    slug: string;
    name: string;
    description: string;
  }>;
};

export default function ProjectSearch({ projects }: ProjectSearchProps) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const filteredProjects = projects.filter((project) =>
    [project.name, project.description, project.slug].some((value) =>
      value.toLowerCase().includes(normalizedQuery),
    ),
  );

  return (
    <section className="mt-8">
      <label
        htmlFor="project-search"
        className="mb-2 block text-sm font-medium text-slate-300"
      >
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by name or description"
        className="w-full max-w-xl rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-white placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
      />

      {filteredProjects.length > 0 ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="rounded-2xl border border-slate-800 bg-slate-900/70 p-7 transition-colors hover:border-blue-400/50 hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
            >
              <div className="mb-6 flex size-11 items-center justify-center rounded-xl bg-blue-500/10 text-lg font-semibold text-blue-400">
                <span aria-hidden="true">{"</>"}</span>
              </div>
              <h2 className="text-xl font-semibold leading-7 text-white">
                {project.name}
              </h2>
              <p className="mt-3 leading-7 text-slate-400">
                {project.description}
              </p>
            </Link>
          ))}
        </div>
      ) : (
        <p className="mt-8 text-slate-300">No projects found.</p>
      )}
    </section>
  );
}
