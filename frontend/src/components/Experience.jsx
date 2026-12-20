import React from 'react';

export default function Experience() {
  return (
    <section id="experience" className="chapter">
      <h2>Experience</h2>
      <div className="job">
        <img src="/agents.svg" alt="" width="120" height="108" />
        <div>
          <h3>CultureVo</h3>
          <p className="job-role">Data Scientist</p>
          <p className="job-dates">May to Aug 2025 · Remote</p>
        </div>
        <div>
          <p>I cut API latency by <strong>about 25%</strong> by changing how the service handled requests to language models.</p>
          <p>I also built CrewAI agents that resolved roughly 95% of queries within seconds.</p>
        </div>
      </div>
      <div className="job">
        <img src="/digits.svg" alt="" width="120" height="108" />
        <div>
          <h3>Infosys Springboard</h3>
          <p className="job-role">AI Intern</p>
          <p className="job-dates">May to Jul 2024 · Remote</p>
        </div>
        <div>
          <p>I led <strong>a team of five interns</strong> building an app that reads handwritten digits.</p>
          <p>We trained LeNet-5 in PyTorch, served predictions through Flask and deployed the app on Azure with Docker.</p>
        </div>
      </div>
    </section>
  );
}
