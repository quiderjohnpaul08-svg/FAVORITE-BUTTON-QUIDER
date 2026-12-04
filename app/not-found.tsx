import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[calc(100vh-80px)] w-full max-w-4xl flex-col items-start justify-center px-6 py-20 sm:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
        Page not found
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
        Project not found
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
        The requested project could not be found. Check the address or return
        to the homepage.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex rounded-lg bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
      >
        Back to Home
      </Link>
    </main>
  );
}
