export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-brand-950 py-6">

      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 text-center text-sm text-slate-500 sm:flex-row sm:justify-between lg:px-8">

        <p>
          © {new Date().getFullYear()} Jayson M. Nati
        </p>

        <p>
          Built with React, TypeScript & Tailwind CSS
        </p>

      </div>

    </footer>
  );
}