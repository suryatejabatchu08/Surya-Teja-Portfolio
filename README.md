# Surya Teja Batchu | Software & AI Engineering

My portfolio showcases the AI systems, search tools and real-time applications I’ve built. Each project includes a workflow diagram and an expandable **Under the hood** section explaining the engineering decisions.

## Featured projects

- [AI Startup Co-Founder Agent](https://github.com/suryatejabatchu08/CoFounder-Agent) coordinates 16 agents to research a business idea and build a startup plan.
- [SchemeFinder](https://github.com/suryatejabatchu08/CivInsight) combines keyword and semantic search to answer questions about Indian government schemes in 13+ languages.
- [BondBox](https://github.com/suryatejabatchu08/BondBox) brings video calls, screen sharing and a focus timer into a [shared study room](https://bond-box.vercel.app/).
- **LIAOVS** is a research prototype for shortening surveillance footage while preserving interactions between people.

## Run locally

The portfolio is a static React site. It runs without a backend, database or API keys.

With Node.js and npm installed, run these commands from the repository root.

```sh
npm ci --prefix frontend
npm start --prefix frontend
```

Open [localhost:3000](http://localhost:3000) or the address printed by the development server.

## Edit the portfolio

- [Project data and contact links](frontend/src/components/portfolio.js)
- [Page sections](frontend/src/components/) and [section order](frontend/src/App.js)
- [Global styles](frontend/src/index.css) and [responsive layout](frontend/src/App.css)
- [Public assets](frontend/public/), including SVG artwork, fonts and audio

## Build and deploy

```sh
npm run build --prefix frontend
```

The production files are written to `frontend/build/`. To deploy on Vercel, keep the repository root as the project root. [vercel.json](vercel.json) specifies the install command, build command and output directory.
