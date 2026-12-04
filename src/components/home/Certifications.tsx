import { useEffect, useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
} from "lucide-react";

import { certifications } from "../../data/certifications";

type SlideDirection = "next" | "previous";

export default function Certifications() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const [direction, setDirection] =
    useState<SlideDirection>("next");

  const total = certifications.length;

  const activeCertificate =
    certifications[activeIndex];

  const previousIndex =
    activeIndex === 0
      ? total - 1
      : activeIndex - 1;

  const nextIndex =
    activeIndex === total - 1
      ? 0
      : activeIndex + 1;

  const previousCertificate =
    certifications[previousIndex];

  const nextCertificate =
    certifications[nextIndex];

  /* =====================================================
     NEXT CERTIFICATE
  ===================================================== */

  const showNext = () => {
    setDirection("next");

    setActiveIndex((current) =>
      current === total - 1
        ? 0
        : current + 1
    );
  };

  /* =====================================================
     PREVIOUS CERTIFICATE
  ===================================================== */

  const showPrevious = () => {
    setDirection("previous");

    setActiveIndex((current) =>
      current === 0
        ? total - 1
        : current - 1
    );
  };

  /* =====================================================
     DIRECT CERTIFICATE SELECTION
  ===================================================== */

  const selectCertificate = (
    index: number
  ) => {
    if (index === activeIndex) {
      return;
    }

    if (index > activeIndex) {
      setDirection("next");
    } else {
      setDirection("previous");
    }

    setActiveIndex(index);
  };

  /* =====================================================
     KEYBOARD NAVIGATION
  ===================================================== */

  useEffect(() => {
    const handleKeyboard = (
      event: KeyboardEvent
    ) => {
      if (event.key === "ArrowLeft") {
        setDirection("previous");

        setActiveIndex((current) =>
          current === 0
            ? total - 1
            : current - 1
        );
      }

      if (event.key === "ArrowRight") {
        setDirection("next");

        setActiveIndex((current) =>
          current === total - 1
            ? 0
            : current + 1
        );
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyboard
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyboard
      );
    };
  }, [total]);

  return (
    <section
      id="certifications"
      className="scroll-mt-24 bg-slate-50 py-16"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* =================================================
            SECTION HEADER
        ================================================= */}

        <div className="flex items-end justify-between gap-6">

          <div>

            <h2 className="text-xl font-bold uppercase tracking-tight text-slate-900">
              Certifications
            </h2>

            <div className="mt-2 h-1 w-10 rounded-full bg-primary-600" />

            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
              Selected certifications and professional
              training supporting my background in
              software development, cybersecurity,
              networking, IT infrastructure, and
              technical training.
            </p>

          </div>

          {/* Desktop Navigation */}

          <div className="hidden items-center gap-2 sm:flex">

            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous certificate"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition duration-300 hover:-translate-x-0.5 hover:border-primary-300 hover:text-primary-600"
            >
              <ChevronLeft size={19} />
            </button>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next certificate"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition duration-300 hover:translate-x-0.5 hover:border-primary-300 hover:text-primary-600"
            >
              <ChevronRight size={19} />
            </button>

          </div>

        </div>

        {/* =================================================
            CERTIFICATE SHOWCASE
        ================================================= */}

        <div className="relative mt-8">

          <div className="relative flex min-h-100 items-center justify-center overflow-hidden py-6">

            {/* =============================================
                PREVIOUS CERTIFICATE
            ============================================== */}

            <button
              type="button"
              onClick={showPrevious}
              aria-label={`View ${previousCertificate.name}`}
              className="absolute left-[5%] hidden h-56 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white opacity-35 shadow-sm transition duration-500 hover:scale-[1.02] hover:opacity-70 lg:block"
            >
              <img
                src={previousCertificate.image}
                alt={`${previousCertificate.name} certificate preview`}
                className="h-full w-full object-contain p-3"
              />
            </button>

            {/* =============================================
                ACTIVE CERTIFICATE
            ============================================== */}

            <article
              key={activeIndex}
              className={`relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg ${
                direction === "next"
                  ? "certificate-next"
                  : "certificate-previous"
              }`}
            >

              {/* Certificate Image */}

              <div className="flex h-80 items-center justify-center overflow-hidden bg-white p-5 sm:h-90">

                <img
                  src={activeCertificate.image}
                  alt={`${activeCertificate.name} certificate preview`}
                  className="h-full w-full object-contain transition-transform duration-500"
                />

              </div>

              {/* Certificate Information */}

              <div className="border-t border-slate-100 px-5 py-4 sm:px-6">

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                  <div>

                    <p className="text-xs font-semibold uppercase tracking-wider text-primary-600">
                      {activeCertificate.category}
                    </p>

                    <h3 className="mt-1.5 text-lg font-bold text-slate-900">
                      {activeCertificate.name}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-slate-500">
                      {activeCertificate.issuer}
                    </p>

                  </div>

                  {/* View Certificate */}

                  <a
                    href={
                      activeCertificate.certificate
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-primary-700 hover:shadow-md"
                  >
                    <Eye size={17} />

                    View Certificate

                    <ExternalLink size={15} />
                  </a>

                </div>

              </div>

            </article>

            {/* =============================================
                NEXT CERTIFICATE
            ============================================== */}

            <button
              type="button"
              onClick={showNext}
              aria-label={`View ${nextCertificate.name}`}
              className="absolute right-[5%] hidden h-56 w-80 overflow-hidden rounded-xl border border-slate-200 bg-white opacity-35 shadow-sm transition duration-500 hover:scale-[1.02] hover:opacity-70 lg:block"
            >
              <img
                src={nextCertificate.image}
                alt={`${nextCertificate.name} certificate preview`}
                className="h-full w-full object-contain p-3"
              />
            </button>

          </div>

          {/* =================================================
              MOBILE NAVIGATION
          ================================================= */}

          <div className="mt-4 flex items-center justify-center gap-5 sm:hidden">

            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous certificate"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition active:scale-95"
            >
              <ChevronLeft size={19} />
            </button>

            <span className="min-w-14 text-center text-sm font-medium text-slate-500">
              {activeIndex + 1} / {total}
            </span>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next certificate"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition active:scale-95"
            >
              <ChevronRight size={19} />
            </button>

          </div>

        </div>

        {/* =================================================
            DOT INDICATORS
        ================================================= */}

        <div className="mt-6 flex justify-center gap-2">

          {certifications.map(
            (certificate, index) => (
              <button
                key={certificate.id}
                type="button"
                onClick={() =>
                  selectCertificate(index)
                }
                aria-label={`Show ${certificate.name}`}
                className={`h-2 rounded-full transition-all duration-500 ${
                  index === activeIndex
                    ? "w-8 bg-primary-600"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            )
          )}

        </div>

        {/* =================================================
            CERTIFICATE SELECTOR
        ================================================= */}

        <div className="mt-8 overflow-x-auto scroll-smooth rounded-xl border border-slate-200 bg-white">

          <div className="flex min-w-max">

            {certifications.map(
              (
                certificate,
                index
              ) => {

                const isActive =
                  index === activeIndex;

                return (
                  <button
                    key={certificate.id}
                    type="button"
                    onClick={() =>
                      selectCertificate(index)
                    }
                    className={`w-40 border-r border-slate-100 px-4 py-4 text-center transition duration-300 last:border-r-0 ${
                      isActive
                        ? "bg-primary-50"
                        : "bg-white hover:bg-slate-50"
                    }`}
                  >

                    {/* Mini Certificate Preview */}

                    <div
                      className={`mx-auto h-14 w-22 overflow-hidden rounded-md border bg-white transition duration-300 ${
                        isActive
                          ? "scale-105 border-primary-300 shadow-sm"
                          : "border-slate-200"
                      }`}
                    >

                      <img
                        src={certificate.image}
                        alt=""
                        className="h-full w-full object-contain p-1"
                      />

                    </div>

                    {/* Certificate Name */}

                    <p
                      className={`mt-3 line-clamp-2 text-xs font-semibold leading-5 transition-colors duration-300 ${
                        isActive
                          ? "text-primary-700"
                          : "text-slate-700"
                      }`}
                    >
                      {certificate.name}
                    </p>

                    {/* Issuer */}

                    <p className="mt-1 text-[11px] text-slate-500">
                      {certificate.issuer}
                    </p>

                    {/* Active Indicator */}

                    <div
                      className={`mx-auto mt-2.5 flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ${
                        isActive
                          ? "scale-110 bg-primary-600 text-white"
                          : "text-slate-400"
                      }`}
                    >
                      <Eye size={14} />
                    </div>

                  </button>
                );
              }
            )}

          </div>

        </div>

        {/* =================================================
            CERTIFICATE COUNT
        ================================================= */}

        <p className="mt-4 text-center text-xs text-slate-500">
          Showing {activeIndex + 1} of{" "}
          {total} certifications
        </p>

      </div>
    </section>
  );
}