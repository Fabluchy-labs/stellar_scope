

"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import dataset from "@/data/projects.json";

type Project = (typeof dataset.projects)[number];

const PAGE_SIZE = 12;

function externalUrl(value: string | null | undefined) {
  if (!value) return null;
  return value.startsWith("http") ? value : `https://${value}`;
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All categories");
  const [fundedOnly, setFundedOnly] = useState(false);
  const [page, setPage] = useState(1);

  const projects = dataset.projects as Project[];
  const categories = Object.keys(dataset.summary.categories);

  const stats = useMemo(() => {
    return {
      total: projects.length,
      funded: projects.filter((project) => project.scf.funded).length,
      audited: projects.filter((project) => project.auditsCount > 0).length,
      community: projects.filter((project) => !project.scf.funded).length,
    };
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesSearch =
        !query ||
        [
          project.title,
          project.description,
          project.category,
          project.basedIn ?? "",
          ...(project.tags ?? []),
          ...(project.operatingRegions ?? []),
        ]
          .join(" ")
          .toLowerCase()
          .includes(query);

      const matchesCategory =
        category === "All categories" || project.category === category;

      const matchesFunding = !fundedOnly || project.scf.funded;

      return matchesSearch && matchesCategory && matchesFunding;
    });
  }, [projects, search, category, fundedOnly]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const visibleProjects = filteredProjects.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  function resetFilters() {
    setSearch("");
    setCategory("All categories");
    setFundedOnly(false);
    setPage(1);
  }

  return (
    <main className="min-h-screen bg-[#080d19] text-slate-100">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {/* Header */}
        <header className="mb-12 flex flex-col gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-xl font-bold text-blue-400">
                S
              </div>
              <div>
                <h1 className="text-xl font-bold tracking-tight">
                  Stellar<span className="text-blue-400">Scope</span>
                </h1>
                <p className="text-xs text-slate-500">
                  Stellar ecosystem intelligence
                </p>
              </div>
            </div>
          </div>

          {/* Main Navigation */}
          <nav className="flex flex-wrap items-center gap-3 sm:gap-5">
            <Link
              href="/"
              className="text-sm font-medium text-slate-300 transition hover:text-blue-400"
            >
              Explore Projects
            </Link>

            <Link
              href="/analytics"
              className="rounded-lg bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400 transition hover:bg-blue-500/20"
            >
              Analytics →
            </Link>
          </nav>

          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Ecosystem dataset loaded
          </div>
        </header>

        {/* Hero */}
        <section className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
            Explore the ecosystem
          </p>
          <h2 className="max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
            Discover the projects building on{" "}
            <span className="text-blue-400">Stellar.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Explore projects, discover developers and examine the wider Stellar
            ecosystem through a searchable project directory.
          </p>
        </section>

        {/* Statistics */}
        <section className="mb-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {
              label: "Total projects",
              value: stats.total,
              detail: "Projects in the directory",
            },
            {
              label: "SCF-funded",
              value: stats.funded,
              detail: "Projects with recorded awards",
            },
            {
              label: "Community projects",
              value: stats.community,
              detail: "Without recorded SCF awards",
            },
            {
              label: "With audits",
              value: stats.audited,
              detail: "Projects with audit records",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-[#101827] p-5"
            >
              <p className="text-sm text-slate-400">{stat.label}</p>
              <p className="mt-3 text-3xl font-bold tracking-tight">
                {formatNumber(stat.value)}
              </p>
              <p className="mt-2 text-xs text-slate-500">{stat.detail}</p>
            </div>
          ))}
        </section>

        {/* Explorer */}
        <section id="explorer">
          <div className="mb-6">
            <h3 className="text-2xl font-bold">Project Explorer</h3>
            <p className="mt-2 text-sm text-slate-400">
              Search and filter projects across the Stellar ecosystem.
            </p>
          </div>

          {/* Search and filters */}
          <div className="mb-6 grid gap-3 rounded-2xl border border-white/10 bg-[#101827] p-4 md:grid-cols-[1fr_230px_auto]">
            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search projects, tags, descriptions or locations..."
              className="min-w-0 rounded-xl border border-white/10 bg-[#080d19] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500"
            />

            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                setPage(1);
              }}
              className="rounded-xl border border-white/10 bg-[#080d19] px-4 py-3 text-sm text-slate-200 outline-none focus:border-blue-500"
            >
              <option>All categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <button
              onClick={() => {
                setFundedOnly(!fundedOnly);
                setPage(1);
              }}
              className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${
                fundedOnly
                  ? "border-blue-400 bg-blue-500/15 text-blue-300"
                  : "border-white/10 text-slate-300 hover:bg-white/5"
              }`}
            >
              {fundedOnly ? "✓ SCF-funded only" : "Show SCF-funded"}
            </button>
          </div>

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-400">
              Showing{" "}
              <span className="font-semibold text-white">
                {formatNumber(filteredProjects.length)}
              </span>{" "}
              projects
            </p>

            {(search || category !== "All categories" || fundedOnly) && (
              <button
                onClick={resetFilters}
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                Clear filters
              </button>
            )}
          </div>

          {/* Project cards */}
          {visibleProjects.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {visibleProjects.map((project) => (
                <article
                  key={project.slug}
                  className="relative flex flex-col rounded-2xl border border-white/10 bg-[#101827] p-5 transition hover:-translate-y-1 hover:border-blue-500/40"
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    aria-label={`View ${project.title} project profile`}
                    className="absolute inset-0 z-0 rounded-2xl"
                  />

                  <div className="pointer-events-none relative z-10 flex flex-1 flex-col">
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-lg font-bold text-blue-300">
                        {project.title.charAt(0).toUpperCase()}
                      </div>

                      {project.scf.funded && (
                        <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                          SCF funded
                        </span>
                      )}
                    </div>

                    <h4 className="text-lg font-semibold">
                      {project.title}
                    </h4>

                    <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-slate-400">
                      {project.description || "No project description available."}
                    </p>

                    <div className="mt-4">
                      <span className="rounded-lg bg-blue-500/10 px-2.5 py-1.5 text-xs text-blue-300">
                        {project.category}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {(project.tags ?? []).slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-white/5 px-2 py-1 text-xs text-slate-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto border-t border-white/10 pt-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                        <span>{project.basedIn || "Location unavailable"}</span>

                        {project.scf.funded &&
                          project.scf.awardedTotal != null && (
                            <span>
                              Recorded awards:{" "}
                              {formatNumber(project.scf.awardedTotal)}
                            </span>
                          )}
                      </div>

                      <div className="pointer-events-auto relative z-20 mt-4 flex gap-4 text-sm font-medium">
                        {project.website && (
                          <a
                            href={externalUrl(project.website) ?? "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-400 hover:text-blue-300"
                          >
                            Website ↗
                          </a>
                        )}

                        {project.github && (
                          <a
                            href={externalUrl(project.github) ?? "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-300 hover:text-white"
                          >
                            GitHub ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/15 px-6 py-16 text-center">
              <h4 className="text-lg font-semibold">No projects found</h4>
              <p className="mt-2 text-sm text-slate-400">
                Try another search term or clear your filters.
              </p>
              <button
                onClick={resetFilters}
                className="mt-5 rounded-xl bg-blue-500 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-400"
              >
                Reset filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {filteredProjects.length > PAGE_SIZE && (
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-slate-500">
                Page {currentPage} of {totalPages}
              </p>

              <div className="flex gap-2">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setPage(currentPage - 1)}
                  className="rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Previous
                </button>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setPage(currentPage + 1)}
                  className="rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Attribution */}
        <footer className="mt-16 border-t border-white/10 py-7 text-xs leading-6 text-slate-500">
          <p>
            StellarScope is an independent ecosystem discovery project. Its
            project directory uses data from{" "}
            <a
              href="https://github.com/lumenloop/stellar-ecosystem-db"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:underline"
            >
              lumenloop/stellar-ecosystem-db
            </a>
            , licensed under CC BY 4.0. Project information may change and
            should be checked against the original project sources.
          </p>
          <p className="mt-2">
            StellarScope · Independent project · Data snapshot: December 4,
            2026
          </p>
        </footer>
      </div>
    </main>
  );
}
