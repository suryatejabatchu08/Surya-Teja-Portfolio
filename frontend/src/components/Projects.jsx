import React from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { github, projects } from './portfolio';
import Diagram, { ArrowDefinition } from './Diagram';

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-title">
        <h2>Selected projects</h2>
        <a href={github} target="_blank" rel="noopener noreferrer">More on GitHub <ArrowUpRight/></a>
      </div>
      <ArrowDefinition />
      {projects.map(({ workflow, title, audience, problem, summary, stack, detail, repo, demo }, index) =>
        <article id={'project-' + index} key={title}>
          <Diagram workflow={workflow} />
          <div className="project-copy">
            <h3 id={repo === 'BondBox' ? 'bondbox' : undefined}>{title}</h3>
            <p className="description">{summary}</p>
            <dl>
              <div><dt>Who it’s for</dt><dd>{audience}</dd></div>
              <div><dt>What it solves</dt><dd>{problem}</dd></div>
            </dl>
            <details>
              <summary>Under the hood <Plus/></summary>
              <p>{detail}</p>
              <p className="stack">{stack}</p>
            </details>
            {repo && <div className="links">
              <a href={github + '/' + repo} target="_blank" rel="noopener noreferrer">View code <ArrowUpRight/></a>
              {demo && <a href={demo} target="_blank" rel="noopener noreferrer">Live demo <ArrowUpRight/></a>}
            </div>}
          </div>
        </article>
      )}
    </section>
  );
}
