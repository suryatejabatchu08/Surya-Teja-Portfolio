export const email = 'suryatejabatchu08@gmail.com';
export const github = 'https://github.com/suryatejabatchu08';
export const linkedin = 'https://www.linkedin.com/in/surya-teja-batchu';

export const projects = [
  {
    workflow: 'pricing',
    title: 'AI Startup Co‑Founder Agent',
    summary: 'A planning tool that turns a business idea into a market analysis, a financial forecast and a pitch deck.',
    audience: 'First-time founders and small startup teams.',
    problem: 'Founders often have to piece together competitor research and cost estimates by hand. The tool brings the research together and lets founders approve pricing before it calculates revenue.',
    repo: 'CoFounder-Agent',
    stack: 'LangGraph, FastAPI, PostgreSQL, React',
    detail: 'I coordinated 16 AI agents with LangGraph. They work in parallel when their tasks are independent. The workflow checks their output, retries failed steps and pauses for the founder to approve pricing before forecasting revenue. I used server-sent events to show progress and PostgreSQL checkpoints to save each run.'
  },
  {
    workflow: 'search',
    title: 'SchemeFinder',
    summary: 'A search tool that answers questions about 3,397 Indian government schemes in 13+ languages.',
    audience: 'People in India looking for government benefits for themselves or their families.',
    problem: 'Eligibility rules are scattered across websites. People can describe their situation in their own language, find relevant schemes and read the cited passages before applying.',
    repo: 'CivInsight',
    stack: 'Python, Qdrant, SQLite, FastAPI',
    detail: 'I combined keyword and semantic search using reciprocal rank fusion. The system checks citations against the retrieved passages so readers can trace eligibility requirements back to a source. Content hashes let me reindex only the documents that changed.'
  },
  {
    workflow: 'room',
    title: 'BondBox',
    summary: 'A virtual study room where classmates can talk, share screens and run a focus timer together.',
    audience: 'Students who study remotely with friends or classmates.',
    problem: 'Studying alone can feel isolating, and switching between video calls, chat and timers breaks concentration. BondBox keeps the group and its study tools in one room.',
    repo: 'BondBox',
    demo: 'https://bond-box.vercel.app/',
    stack: 'React, WebRTC, WebSockets, Redis',
    detail: 'I worked on the real-time features. WebSockets carry chat messages, track who is online and coordinate the initial connection. Once connected, students exchange video, audio and screen shares directly over WebRTC.'
  },
  {
    workflow: 'video',
    title: 'LIAOVS (Video Synopsis)',
    summary: 'A research prototype that condenses long surveillance recordings into shorter videos while trying to preserve interactions between people.',
    audience: 'Security teams reviewing footage and researchers studying video summarization.',
    problem: 'Reviewers can spend hours watching uneventful footage. Simple edits can separate two people who met. LIAOVS groups their movements so the meeting stays visible in the shorter video.',
    stack: 'Python, YOLOv8n, BoT-SORT, OpenCV',
    detail: 'Instead of waiting for a complete recording, I process short, overlapping windows. I group tracks by proximity and direction using Union-Find, then schedule those groups together. I evaluated the pipeline on six SynoClip videos.'
  }
];
