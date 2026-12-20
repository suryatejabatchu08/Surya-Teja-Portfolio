import React from 'react';
import { Braces, Database, Network, Server } from 'lucide-react';

const skills = [
  [Braces, 'Languages', 'Python, C++, JavaScript, SQL'],
  [Server, 'Web & real-time', 'FastAPI, Flask, React, WebRTC, WebSockets, SSE'],
  [Network, 'AI & search', 'PyTorch, LangGraph, LangChain, CrewAI'],
  [Database, 'Data & cloud', 'PostgreSQL, Redis, SQLite, Supabase, Docker, Azure, GCP']
];

export default function Skills() {
  return (
    <div id="skills" className="ink-panel">
      <h3>Inside my workshop</h3>
      <dl>{skills.map(([Icon, group, items]) =>
        <div key={group}><dt><Icon aria-hidden="true"/>{group}</dt><dd>{items}</dd></div>
      )}</dl>
    </div>
  );
}
