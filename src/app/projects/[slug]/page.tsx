
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import dataset from "@/data/projects.json";

type Project = (typeof dataset.projects)[number];

function externalUrl(value: string | null | undefined) {
  if (!value) return null;
  return value.startsWith("http") ? value : `https://${value}`;
}

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US").format(value);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = dataset.projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.description || `Explore the ${project.title} project in the Stellar ecosystem.`,
  };
}

export function generateStaticParams() {
  return dataset.projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = (dataset.projects as Project[]).find(
    (item) => item.slug === slug
  );

  if (!project) notFound();

  const links = [
    { label: "Website", value: project.website },
    { label: "GitHub", value: project.github },
    { label: "X", value: project.x },
    { label: "LinkedIn", value: project.linkedin },
  ].filter((item) => item.value);

  return (
    <main className="min-h-screen bg-[#080d19] text-slate-100">
      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8">

        <Link
          href="/"
          className="text-sm text-blue-400 hover:text-blue-300"
        >
          ← Back to StellarScope
        </Link>

        <section className="mt-10 rounded-3xl border border-white/10 bg-[#101827] p-7 sm:p-10">

          <div className="flex flex-wrap items-start justify-between gap-5">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/15 text-3xl font-bold text-blue-300">
                {project.title.charAt(0).toUpperCase()}
              </div>

              <div>
                <h1 className="text-3xl font-bold">{project.title}</h1>
                <p className="mt-2 text-sm text-slate-400">
                  {project.category}
                </p>
              </div>
            </div>

            {project.scf.funded && (
              <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-300">
                SCF funded
              </span>
            )}
          </div>

          <div className="mt-9">
            <h2 className="text-lg font-semibold">About this project</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-400">
              {project.description || "No project description available."}
            </p>
          </div>

          <div className="mt-9 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-white/10 bg-[#080d19] p-5">
              <p className="text-xs text-slate-500">Based in</p>
              <p className="mt-2 font-semibold">
                {project.basedIn || "Not available"}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#080d19] p-5">
              <p className="text-xs text-slate-500">Recorded SCF awards</p>
              <p className="mt-2 font-semibold">
                {project.scf.awardedTotal != null
                  ? formatNumber(project.scf.awardedTotal)
                  : "No recorded amount"}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#080d19] p-5">
              <p className="text-xs text-slate-500">Audit records</p>
              <p className="mt-2 font-semibold">{project.auditsCount}</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#080d19] p-5">
              <p className="text-xs text-slate-500">Token records</p>
              <p className="mt-2 font-semibold">{project.tokensCount}</p>
            </div>
          </div>

          <div className="mt-9">
            <h2 className="text-lg font-semibold">Project tags</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.length > 0 ? (
                project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-blue-500/10 px-3 py-2 text-xs text-blue-300"
                  >
                    {tag}
                  </span>
                ))
              ) : (
                <p className="text-sm text-slate-500">No tags available.</p>
              )}
            </div>
          </div>

          <div className="mt-9">
            <h2 className="text-lg font-semibold">Operating regions</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.operatingRegions.length > 0 ? (
                project.operatingRegions.map((region) => (
                  <span
                    key={region}
                    className="rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300"
                  >
                    {region}
                  </span>
                ))
              ) : (
                <p className="text-sm text-slate-500">
                  No operating regions listed.
                </p>
              )}
            </div>
          </div>

          <div className="mt-9">
            <h2 className="text-lg font-semibold">Project links</h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {links.length > 0 ? (
                links.map((link) => (
                  <a
                    key={link.label}
                    href={externalUrl(link.value) ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-white/10 px-4 py-3 text-sm text-blue-400 transition hover:border-blue-400/50 hover:bg-blue-500/10"
                  >
                    {link.label} ↗
                  </a>
                ))
              ) : (
                <p className="text-sm text-slate-500">
                  No external links available.
                </p>
              )}
            </div>
          </div>

          {project.scf.awardedRounds.length > 0 && (
            <div className="mt-9">
              <h2 className="text-lg font-semibold">SCF award rounds</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.scf.awardedRounds.map((round) => (
                  <span
                    key={round}
                    className="rounded-lg bg-emerald-500/10 px-3 py-2 text-xs text-emerald-300"
                  >
                    Round {round}
                  </span>
                ))}
              </div>
            </div>
          )}
        </section>

        <footer className="mt-8 text-center text-xs text-slate-500">
          StellarScope · Independent Stellar ecosystem explorer
        </footer>
      </div>
    </main>
  );
}
