import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router";

const navigation = [
  {
    label: "Home",
    href: "/",
  },
  {
    label: "About",
    href: "/#about",
  },
  {
    label: "Projects",
    href: "/projects",
  },
  {
    label: "Experience",
    href: "/#experience",
  },
  {
    label: "Skills",
    href: "/#skills",
  },
  {
    label: "Certifications",
    href: "/#certifications",
  },
  {
    label: "Contact",
    href: "/#contact",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 backdrop-blur-md">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-8">

        {/* =================================================
            BRAND / LOGO
        ================================================= */}

        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3"
          aria-label="Jayson M. Nati - Home"
        >

          {/* JN Icon */}
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-600 font-mono text-sm font-bold text-white shadow-sm">
            JN
          </div>

          {/* Geometric JAYSON Logo */}
          <img
            src="/images/logo/jayson-logo.png"
            alt="Jayson"
            className="h-4 w-auto object-contain sm:h-7 lg:h-10"
          />

        </Link>


        {/* =================================================
            DESKTOP NAVIGATION
        ================================================= */}

        <nav className="hidden items-center gap-8 lg:flex">

          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative text-sm font-medium text-slate-600 transition duration-300 hover:text-primary-600"
            >
              {item.label}
            </a>
          ))}

        </nav>


        {/* =================================================
            MOBILE MENU BUTTON
        ================================================= */}

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          className="rounded-lg p-2 text-slate-700 transition hover:bg-slate-100 lg:hidden"
        >
          {open ? (
            <X size={24} />
          ) : (
            <Menu size={24} />
          )}
        </button>

      </div>


      {/* =================================================
          MOBILE NAVIGATION
      ================================================= */}

      {open && (
        <nav className="border-t border-slate-100 bg-white px-6 py-5 lg:hidden">

          <div className="flex flex-col gap-1">

            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium text-slate-700 transition hover:bg-primary-50 hover:text-primary-600"
              >
                {item.label}
              </a>
            ))}

          </div>

        </nav>
      )}

    </header>
  );
}