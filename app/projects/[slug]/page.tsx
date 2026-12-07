import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";
import FavoriteButton from "./favorite-button";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // This two-second delay is for demonstrating the loading screen.
  await new Promise<void>((resolve) => setTimeout(resolve, 2000));

  if (slug === "broken") {
    throw new Error("This project page is intentionally broken for the demo.");
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-20 sm:px-8 sm:py-28">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
        Project details
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        {project.name}
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
        {project.description}
      </p>
      <FavoriteButton />
      <Link
        href="/projects"
        className="mt-8 inline-flex rounded-lg border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-blue-400 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
      >
        &larr; Back to Projects
      </Link>
    </main>
  );
}
