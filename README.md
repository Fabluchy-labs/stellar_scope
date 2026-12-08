# StellarScope

### Explore. Analyse. Understand the Stellar Ecosystem.

StellarScope is an open-source discovery and analytics platform for exploring projects in the Stellar ecosystem. It brings structured ecosystem records into one searchable directory, with individual project profiles and snapshot-based analytics.

**Live application:** https://stellar-scope-ashy.vercel.app/  
**Analytics:** https://stellar-scope-ashy.vercel.app/analytics

## What is available

- **Project explorer** — search the catalogue and browse by category or recorded Stellar Community Fund (SCF) status.
- **Project profiles** — view project descriptions, categories, locations and available external resources.
- **Ecosystem analytics** — explore category distribution, recorded funding information, geographic coverage and metadata completeness.
- **Source attribution** — identify the upstream dataset and its licence.

The current catalogue contains **841 project records** in a snapshot dated **4 December 2026**. These are source records, not a live feed of Stellar network activity.

## Data source and limitations

The initial catalogue is derived from the [Stellar Ecosystem Database](https://github.com/lumenloop/stellar-ecosystem-db).

- **Upstream data licence:** Creative Commons Attribution 4.0 International (CC BY 4.0).
- **Snapshot date:** 4 December 2026.
- **Snapshot size:** 841 project records.

Project metadata may be incomplete, outdated or changed since the snapshot was produced. StellarScope does not independently verify every project claim. Counts and analytics describe the imported dataset and should not be interpreted as real-time blockchain metrics, current project activity or unique entities unless explicitly stated.

The upstream dataset retains its original licence and attribution requirements. The MIT licence for StellarScope's original source code does not replace or override the dataset licence.

## Technology

- Next.js and React
- TypeScript
- Tailwind CSS
- Node.js
- YAML-based source data processing

## Run locally

### Requirements

- Node.js
- npm
- Git

```bash
git clone https://github.com/Fabluchy-labs/stellar_scope.git
cd stellar_scope
npm install
npm run dev
```

Open http://localhost:3000.

To create a production build:

```bash
npm run build
```

## Roadmap

Development priorities and contributor opportunities are tracked in [GitHub Issues](https://github.com/Fabluchy-labs/stellar_scope/issues). Current areas of work include:

- Automated upstream dataset refreshes.
- Schema validation and importer tests.
- Dataset snapshot comparisons.
- More flexible project discovery and filtering.
- Clearer project-level data provenance.
- Expanded analytics with transparent metric definitions.

## Contributing

Contributions are welcome. Please review the open [issues](https://github.com/Fabluchy-labs/stellar_scope/issues) before starting substantial work, and discuss larger changes in an issue first. Submit changes through a pull request with a clear description and relevant tests.

## Maintainer

**Fabluchy-labs** — Founder and Lead Maintainer: Fab the Analyst.

## Licence

StellarScope's original source code is released under the MIT Licence. See [LICENSE](LICENSE). External datasets and third-party resources remain subject to their respective licences.
