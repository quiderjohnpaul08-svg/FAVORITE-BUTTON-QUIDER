export default function LoadingProject() {
  return (
    <main
      aria-live="polite"
      className="mx-auto w-full max-w-4xl px-6 py-20 sm:px-8 sm:py-28"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
        Loading project
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        Getting your project ready...
      </h1>
      <p className="mt-4 leading-7 text-slate-300">
        Please wait a moment while the project details load.
      </p>
    </main>
  );
}
