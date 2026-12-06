# StellarScope

### Explore. Analyse. Understand the Stellar Ecosystem.

StellarScope is an open-source Stellar ecosystem intelligence platform designed to help developers, researchers and enthusiasts discover projects, explore ecosystem activity and understand developments across the Stellar network.

Our mission is to make information about the Stellar ecosystem more accessible through project discovery, data analytics and blockchain network insights.

## Project Vision

StellarScope aims to become a central platform for exploring and understanding the Stellar ecosystem through structured project information, interactive visualisations and blockchain network data.

## Current Features

- **Project Explorer:** Search and discover projects across the Stellar ecosystem.
- **Project Profiles:** Explore individual project descriptions, categories, locations and development resources.
- **Category Filtering:** Browse projects across ecosystem categories.
- **Funding Information:** Identify projects with recorded Stellar Community Fund awards.
- **External Resources:** Access project websites and GitHub repositories.
- **Project Statistics:** Explore ecosystem counts and available project metadata.

## Planned Features

- **Ecosystem Analytics:** Visualise project distribution, funding patterns and ecosystem statistics.
- **Network Monitor:** Explore live information from the Stellar network.
- **Developer Discovery:** Help developers identify projects and potential contribution opportunities.
- **Advanced Insights:** Explore ecosystem trends through interactive data visualisations.

## Technology Stack

- Next.js
- TypeScript
- React
- Tailwind CSS
- Node.js
- YAML for source dataset processing
- Stellar SDK (planned)
- Recharts (planned)

Technology choices may evolve as development progresses.

## Data Sources and Attribution

The initial project directory uses publicly available ecosystem information from:

[Stellar Ecosystem Database](https://github.com/lumenloop/stellar-ecosystem-db)

The imported dataset contains 841 project records in the current data snapshot.

**Data licence:** The upstream dataset is licensed under Creative Commons Attribution 4.0 International (CC BY 4.0).

StellarScope is an independent project. The upstream dataset retains its original licence and attribution requirements. The MIT licence covering StellarScope's original source code does not replace or override the dataset licence.

Project information may change and should be verified against original project sources.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Fabluchy-labs/stellar_scope.git
```

Navigate into the project:

```bash
cd stellar_scope
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to explore StellarScope.

### Production Build

```bash
npm run build
```

## Project Structure

```text
stellar_scope/
├── public/
├── scripts/
├── src/
│   ├── app/
│   │   ├── projects/
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   └── page.tsx
│   └── data/
│       └── projects.json
├── LICENSE
├── README.md
└── package.json
```

## Project Status

🚧 Under active development.

The initial development phase focuses on project discovery, individual project profiles, ecosystem analytics and Stellar network integration.

## Contributing

Contributions are welcome!

Developers interested in improving StellarScope can contribute through issues and pull requests.

Contribution guidelines will be published as the project develops.

## Maintainer

**Fabluchy-labs**

Founder and Lead Maintainer: Fab the Analyst.

## Licence

The original StellarScope source code is released under the MIT Licence.

See the [LICENSE](LICENSE) file for details.

External datasets and third-party resources retain their respective licences.