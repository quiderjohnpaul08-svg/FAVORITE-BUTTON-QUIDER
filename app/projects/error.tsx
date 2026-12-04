"use client";

export default function ProjectsError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-20 sm:px-8 sm:py-28">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
        Project error
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        We couldn&apos;t load this project.
      </h1>
      <p className="mt-4 leading-7 text-slate-300">
        {error.message || "An unexpected error occurred. Please try again."}
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-8 inline-flex rounded-lg bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
      >
        Try Again
      </button>
    </main>
  );
}
