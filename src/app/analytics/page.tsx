
import Link from "next/link";
import type { Metadata } from "next";
import dataset from "@/data/projects.json";

export const metadata: Metadata = {
  title: "Ecosystem Analytics",
  description:
    "Explore snapshot-based insights into Stellar ecosystem projects, funding records, categories and geographic coverage.",
};

const projects = dataset.projects;

const totalProjects = projects.length;
const fundedProjects = projects.filter((p) => p.scf.funded);
const auditedProjects = projects.filter((p) => p.auditsCount > 0);

const totalFunding = projects.reduce(
  (sum, p) => sum + Number(p.scf.awardedTotal ?? 0),
  0
);

const websiteCount = projects.filter((p) => p.website).length;
const githubCount = projects.filter((p) => p.github).length;
const descriptionCount = projects.filter((p) => p.description).length;

const categories = Object.entries(dataset.summary.categories).sort(
  (a, b) => b[1] - a[1]
);

const countries: Record<string, number> = {};
const regions: Record<string, number> = {};

projects.forEach((project) => {
  if (project.basedIn) {
    countries[project.basedIn] = (countries[project.basedIn] ?? 0) + 1;
  }

  project.operatingRegions?.forEach((region) => {
    regions[region] = (regions[region] ?? 0) + 1;
  });
});

const topCountries = Object.entries(countries)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 8);

const topRegions = Object.entries(regions)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 8);

const numberFormat = new Intl.NumberFormat("en-US");

function percentage(value: number) {
  return totalProjects
    ? ((value / totalProjects) * 100).toFixed(1)
    : "0";
}

function MetricCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#111c30] p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-3 text-3xl font-bold text-white">{value}</p>
      <p className="mt-2 text-xs text-slate-500">{detail}</p>
    </div>
  );
}

function DistributionBar({
  label,
  value,
  total,
}: {
  label: string;
  value: number;
  total: number;
}) {
  const width = total ? (value / total) * 100 : 0;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3 text-sm">
        <span className="text-slate-300">{label}</span>
        <span className="text-slate-400">
          {numberFormat.format(value)} ({width.toFixed(1)}%)
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-blue-500"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export default function AnalyticsPage() {
  return (
    <main className="min-h-screen bg-[#080d19] text-slate-100">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <header className="mb-10 flex flex-col justify-between gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-center">
          <div>
            <Link href="/" className="text-sm text-blue-400 hover:text-blue-300">
              ← Back to Project Explorer
            </Link>
            <h1 className="mt-4 text-3xl font-bold">
              Ecosystem <span className="text-blue-400">Analytics</span>
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Insights into the Stellar ecosystem project landscape.
            </p>
          </div>

          <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs text-emerald-400">
            Dataset snapshot
          </span>
        </header>

        <section className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            label="Total Projects"
            value={numberFormat.format(totalProjects)}
            detail="Projects in the dataset"
          />
          <MetricCard
            label="SCF Funded"
            value={numberFormat.format(fundedProjects.length)}
            detail={`${percentage(fundedProjects.length)}% of listed projects`}
          />
          <MetricCard
            label="Audited Projects"
            value={numberFormat.format(auditedProjects.length)}
            detail="Projects with recorded audits"
          />
          <MetricCard
            label="Recorded Awards"
            value={numberFormat.format(totalFunding)}
            detail="Sum of recorded award amounts; source units"
          />
        </section>

        <section className="mb-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#111c30] p-6">
            <h2 className="mb-6 text-xl font-semibold">Category Distribution</h2>
            <div className="space-y-5">
              {categories.map(([name, count]) => (
                <DistributionBar
                  key={name}
                  label={name}
                  value={count}
                  total={totalProjects}
                />
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111c30] p-6">
            <h2 className="mb-6 text-xl font-semibold">Funding Insights</h2>

            <div className="mb-6 rounded-xl bg-blue-500/10 p-5">
              <p className="text-sm text-slate-400">Funded projects</p>
              <p className="mt-2 text-3xl font-bold text-blue-400">
                {numberFormat.format(fundedProjects.length)}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                {percentage(fundedProjects.length)}% of the dataset
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between border-b border-white/10 pb-3">
                <span className="text-sm text-slate-400">Non-funded projects</span>
                <span className="font-medium">
                  {numberFormat.format(totalProjects - fundedProjects.length)}
                </span>
              </div>
              <div className="flex justify-between border-b border-white/10 pb-3">
                <span className="text-sm text-slate-400">Recorded award total</span>
                <span className="font-medium">
                  {numberFormat.format(totalFunding)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-slate-400">Audited projects</span>
                <span className="font-medium">
                  {numberFormat.format(auditedProjects.length)}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="mb-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-[#111c30] p-6">
            <h2 className="mb-6 text-xl font-semibold">Geographic Coverage</h2>
            <h3 className="mb-4 text-sm font-medium text-slate-400">
              Top countries by project base
            </h3>
            <div className="space-y-4">
              {topCountries.map(([name, count]) => (
                <DistributionBar
                  key={name}
                  label={name}
                  value={count}
                  total={totalProjects}
                />
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111c30] p-6">
            <h2 className="mb-6 text-xl font-semibold">Operating Regions</h2>
            <div className="space-y-4">
              {topRegions.map(([name, count]) => (
                <DistributionBar
                  key={name}
                  label={name}
                  value={count}
                  total={Object.values(regions).reduce((a, b) => a + b, 0)}
                />
              ))}
            </div>
            <p className="mt-5 text-xs text-slate-500">
              Region totals count project-region entries, not unique projects.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-white/10 bg-[#111c30] p-6">
          <h2 className="mb-6 text-xl font-semibold">Ecosystem Data Coverage</h2>

          <div className="grid gap-6 sm:grid-cols-2">
            <DistributionBar
              label="Projects with websites"
              value={websiteCount}
              total={totalProjects}
            />
            <DistributionBar
              label="Projects with GitHub links"
              value={githubCount}
              total={totalProjects}
            />
            <DistributionBar
              label="Projects with descriptions"
              value={descriptionCount}
              total={totalProjects}
            />
            <DistributionBar
              label="Projects with audit records"
              value={auditedProjects.length}
              total={totalProjects}
            />
          </div>
        </section>

        <footer className="mt-10 border-t border-white/10 pt-6 text-xs leading-6 text-slate-500">
          <p>
            StellarScope analytics are based on a dataset snapshot from
            lumenloop/stellar-ecosystem-db.
          </p>
          <p>
            The dataset is not live blockchain data. Funding amounts are
            presented as recorded in the source and no currency is assumed.
          </p>
          <p>
            Source dataset licence: CC BY 4.0. Data coverage and completeness
            depend on the upstream source.
          </p>
          <p className="mt-3">
            <Link href="/" className="text-blue-400 hover:text-blue-300">
              Return to StellarScope Explorer →
            </Link>
          </p>
        </footer>
      </div>
    </main>
  );
}
