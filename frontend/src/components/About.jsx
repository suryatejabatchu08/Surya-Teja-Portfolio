import React from 'react';
import Skills from './Skills';

export default function About() {
  return (
    <section id="about" className="chapter">
      <h2>About me</h2>
      <div className="spread">
        <div className="story">
          <p className="lead">I’m drawn to the backend work that makes AI tools reliable.</p>
          <p>For SchemeFinder, I built a way to check whether the sources support each answer. For my Co-Founder Agent, I designed the workflow so one agent can retry a task without losing the work the others have finished.</p>
          <div className="education">
            <h3>SRM University AP</h3>
            <p>Final-year B.Tech student in Computer Science and Engineering AI ML</p>
            <p>2023 to 2027 <strong>9.44/10 CGPA</strong></p>
          </div>
        </div>
        <Skills/>
      </div>
    </section>
  );
}
