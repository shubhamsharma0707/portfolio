export type Project = {
  id: string;
  name: string;
  lead: string;
  instruction: string;
  detail?: string;
  links?: { label: string; href: string }[];
  plain: [string, string];
  stack?: string;
};

export const projects: Project[] = [
  { id: 'rishi', name: 'RISHI', lead: 'A multi-agent AI system where different agents take different parts of a job.', instruction: 'Split your message.',
    plain: ['RISHI is a multi-agent AI system that divides a job between agents.', 'Its agents include Chanakya, Kavach and Engineer.'] },
  { id: 'vaya', name: 'VAYA', lead: 'A local agent controller for Mac that asks before it changes anything.', instruction: 'An agent wants to add an exclamation mark. Allow it?', detail: 'Own TCP protocol, asyncio server, eight connectors, Claude API tool use.',
    plain: ['VAYA is a local agent controller for Mac that asks before making changes.', 'It uses its own TCP protocol and an asyncio server.'], stack: 'Python asyncio, Claude API tool use, eight connectors' },
  { id: 'docsentry', name: 'DocSentry', lead: 'Your code changed. Did your docs?', instruction: 'Change a word in your message.', detail: 'Team project of four. Python, FastAPI, React, Ollama.',
    plain: ['DocSentry helps track changes between code and documentation.', 'A team of four built it.'], stack: 'Python, FastAPI, React, Ollama' },
  { id: 'office-hours', name: 'Office Hours', lead: 'Prof. Mug, an AI teacher. First place at Caffeine and Code with team Prayas.', instruction: 'Ask Prof. Mug about your message.',
    plain: ['Office Hours features Prof. Mug, an AI teacher.', 'It took first place at Caffeine and Code with team Prayas.'], links: [
    { label: 'Live site', href: 'https://office-hours-site.onrender.com' },
    { label: 'Code', href: 'https://github.com/yats0x7/caffeine-code-ai-agent' },
  ] },
  { id: 'delulu', name: 'Delulu', lead: 'A college connection platform with real-time chat.', instruction: 'Deliver it.', detail: 'Node.js, Express, Firestore, Supabase Postgres.',
    plain: ['Delulu is a college connection platform.', 'People on campus can connect through real-time chat.'], stack: 'Node.js, Express, Firestore, Supabase Postgres' },
  { id: 'dineo', name: 'Dineo Campus', lead: 'Order ahead from campus canteens and skip the queue. Built with a team.', instruction: 'Order your message.',
    plain: ['Dineo Campus lets people order ahead from campus canteens.', 'I built it with a team.'], links: [
    { label: 'Live site', href: 'https://app.dineo.co.in' },
  ] },
  { id: 'direct-dine', name: 'Direct Dine', lead: 'My web studio. Clients preview a site style for their industry before we build. I’m co-founder and lead developer.', instruction: 'Pick a style.',
    plain: ['Direct Dine is the web studio where I’m co-founder and lead developer.', 'Clients can preview a site style for their industry before we build.'], links: [
    { label: 'Live site', href: 'https://directdine-web.vercel.app/' },
  ] },
];

export const email = 'clashsharma0707@gmail.com';
