
import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";

const SOURCE = "/tmp/stellar-ecosystem-db/projects";
const OUTPUT = "src/data/projects.json";

const files = fs.readdirSync(SOURCE)
  .filter(file => /\.(yaml|yml)$/i.test(file))
  .sort();

const projects = [];
const errors = [];

for (const file of files) {
  try {
    const raw = fs.readFileSync(path.join(SOURCE, file), "utf8");
    const data = parse(raw);

    if (!data || typeof data !== "object" || !data.title) {
      errors.push({ file, reason: "Missing project title" });
      continue;
    }

    const links = data.links ?? {};
    const attributes = data.attributes ?? {};
    const scf = data.scf ?? {};
    const mainnet = data.mainnet ?? {};

    const getFirst = value =>
      Array.isArray(value) ? value[0] ?? null : value ?? null;

    const audits = Array.isArray(mainnet.audits)
      ? mainnet.audits
      : [];

    const project = {
      slug: path.basename(file).replace(/\.(yaml|yml)$/i, ""),
      title: String(data.title).trim(),
      description: data.description ?? "",
      category: attributes.category ?? "Uncategorised",
      tags: Array.isArray(attributes.tags) ? attributes.tags : [],
      operatingRegions: Array.isArray(attributes.operating_region)
        ? attributes.operating_region
        : [],
      basedIn: attributes.based_in ?? null,

      website: getFirst(links.website),
      github: getFirst(links.github),
      x: getFirst(links.x),
      linkedin: getFirst(links.linkedin),

      image: data.images?.icon ?? null,

      scf: {
        funded: scf.awarded_total != null,
        awardedTotal: scf.awarded_total ?? null,
        awardedRounds: Array.isArray(scf.awarded_round)
          ? scf.awarded_round
          : [],
        submissionUrls: Array.isArray(scf.submission_urls)
          ? scf.submission_urls
          : []
      },

      auditsCount: audits.length,
      tokensCount: Array.isArray(mainnet.tokens)
        ? mainnet.tokens.length
        : 0
    };

    projects.push(project);

  } catch (error) {
    errors.push({
      file,
      reason: error.message
    });
  }
}

const categories = {};

for (const project of projects) {
  categories[project.category] =
    (categories[project.category] ?? 0) + 1;
}

const summary = {
  totalFiles: files.length,
  validProjects: projects.length,
  invalidRecords: errors.length,
  scfFundedProjects: projects.filter(p => p.scf.funded).length,
  auditedProjects: projects.filter(p => p.auditsCount > 0).length,
  categories
};

fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });

fs.writeFileSync(
  OUTPUT,
  JSON.stringify({
    source: "lumenloop/stellar-ecosystem-db",
    sourceLicence: "CC BY 4.0",
    reportDate: "2026-12-04",
    generatedAt: new Date().toISOString(),
    summary,
    projects
  }, null, 2)
);

console.log("\nSTELLARSCOPE DATA IMPORT");
console.log("-----------------------");
console.log("Files found:", summary.totalFiles);
console.log("Valid projects:", summary.validProjects);
console.log("Invalid records:", summary.invalidRecords);
console.log("SCF-funded:", summary.scfFundedProjects);
console.log("Audited:", summary.auditedProjects);
console.log("Categories:", Object.keys(categories).length);
console.log("Output:", OUTPUT);

if (errors.length) {
  console.log("\nFirst validation errors:");
  console.log(errors.slice(0, 10));
}
