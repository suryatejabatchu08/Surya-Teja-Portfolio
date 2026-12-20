import React from 'react';

// Each figure follows one workflow, omitting unrelated services and branches.
function Step({ x = 172, y, width = 244, title, note, primary = false }) {
  return (
    <g transform={`translate(${x - width / 2} ${y})`}>
      <rect x="3" y="3" width={width} height="54" rx="5" fill="currentColor" />
      <rect width={width} height="54" rx="5" stroke="currentColor" strokeWidth="2"
        fill={primary ? 'var(--crimson)' : 'white'} />
      <g fill={primary ? 'white' : 'currentColor'} textAnchor="middle">
        <text x={width / 2} y="23" fontSize="16" fontWeight="750">{title}</text>
        <text x={width / 2} y="43" fontSize="15" fontWeight="500">{note}</text>
      </g>
    </g>
  );
}

function Arrow({ d, both = false }) {
  return (
    <path d={d} fill="none" stroke="currentColor" strokeWidth="2"
      markerStart={both ? 'url(#flow-arrow)' : undefined} markerEnd="url(#flow-arrow)" />
  );
}

function Pricing() {
  return <>
    <Step y={10} width={278} title="Market & competitor research" note="Agents work in parallel" />
    <Arrow d="M172 67V94" />
    <Step y={96} title="Business model & pricing" note="Agents draft a proposal" />
    <Arrow d="M172 153V180" />
    <Step y={182} title="Founder reviews pricing" note="Approve or request changes" primary />
    <Arrow d="M295 209H320V123H298" />
    <text x="166" y="-327" transform="rotate(90)" fontSize="15" textAnchor="middle">Revise</text>
    <Arrow d="M172 239V266" />
    <text x="184" y="257" fontSize="15">Approved</text>
    <Step y={268} title="Financial forecast" note="Feeds the deck and summary" />
  </>;
}

function Search() {
  return <>
    <Step y={10} title="Question" note="Processed by FastAPI" />
    <Arrow d="M172 67V81H88V98" />
    <Arrow d="M172 81H256V98" />
    <Step x={88} y={100} width={152} title="Meaning" note="BGE embeddings" />
    <Step x={256} y={100} width={152} title="Keywords" note="BM25 search" />
    <path d="M88 157V171H256V157" fill="none" stroke="currentColor" strokeWidth="2" />
    <Arrow d="M172 171V188" />
    <Step y={190} title="Qdrant combines results" note="Reciprocal rank fusion" primary />
    <Arrow d="M172 247V274" />
    <Step y={276} title="Answer from passages" note="Groq answer and citation checks" width={274} />
  </>;
}

function Room() {
  return <>
    <Step y={16} title="FastAPI room server" note="Signaling, chat and presence" primary />
    <Arrow d="M82 76V180" both />
    <Arrow d="M262 76V180" both />
    <text x="172" y="121" fontSize="16" fontWeight="700" textAnchor="middle">WebSockets</text>
    <text x="172" y="140" fontSize="15" textAnchor="middle">Setup and chat</text>
    <Step x={82} y={182} width={136} title="Student A" note="Browser" />
    <Step x={262} y={182} width={136} title="Student B" note="Browser" />
    <Arrow d="M82 242V271H262V242" both />
    <text x="172" y="298" fontSize="16" fontWeight="700" textAnchor="middle">WebRTC media</text>
    <text x="172" y="318" fontSize="14" textAnchor="middle">Audio, video and screen sharing</text>
  </>;
}

function Video() {
  return <>
    <Step y={10} title="Detect and track objects" note="YOLOv8n and BoT-SORT" />
    <Arrow d="M172 67V94" />
    <Step y={96} title="Analyze short windows" note="Check distance and direction" />
    <Arrow d="M172 153V180" />
    <Step y={182} title="Group interacting tracks" note="Union-Find" primary />
    <Arrow d="M172 239V266" />
    <Step y={268} title="Schedule and render" note="Render a shorter video" width={268} />
  </>;
}

const workflows = {
  pricing: [Pricing, 'Pricing workflow'],
  search: [Search, 'Question to answer'],
  room: [Room, 'Room connections'],
  video: [Video, 'Video processing']
};

export default function Diagram({ workflow }) {
  const [Flow, title] = workflows[workflow];
  return (
    <figure className="visual">
      <figcaption>{title}</figcaption>
      <svg className="drawing" viewBox="0 0 344 344" aria-label={title}>
        <Flow />
      </svg>
    </figure>
  );
}

export function ArrowDefinition() {
  return (
    <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
      <defs>
        <marker id="flow-arrow" markerWidth="5" markerHeight="6" refX="5" refY="3" orient="auto-start-reverse">
          <path d="M0 0L5 3L0 6Z" fill="var(--ink)" />
        </marker>
      </defs>
    </svg>
  );
}
