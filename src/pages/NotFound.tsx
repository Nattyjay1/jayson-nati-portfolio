import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-slate-50">

      <div className="px-6 text-center">

        <p className="font-mono text-primary-600">
          404
        </p>

        <h1 className="mt-4 text-4xl font-bold text-slate-900">
          Page not found
        </h1>

        <p className="mt-4 text-slate-600">
          The page you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="mt-8 inline-block rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white"
        >
          Return Home
        </Link>

      </div>

    </section>
  );
}