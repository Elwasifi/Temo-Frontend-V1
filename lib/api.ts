export type Tone = 'cyan' | 'amber' | 'emerald' | 'pink' | 'violet' | 'teal' | 'indigo'

/**
 * Agent levels mirror the backend `agent_registry.level` column.
 * NOTE: this file is intentionally self-contained mock data. The field
 * names below are shaped to match the real backend tables so a future
 * integration can be wired in without touching the UI:
 *   agent_registry(id, name, display_name, role, level, department_id, parent_id, is_active)
 */
export type AgentLevel = 'chief' | 'manager' | 'worker'
export type AgentStatus = 'online' | 'busy' | 'idle'

/** A worker / specialist node (agent_registry rows with level = 'worker'). */
export type SubAgent = {
  id: string
  /** internal key (agent_registry.name) */
  name: string
  /** editable shown name (agent_registry.display_name) */
  display_name: string
  /** FIXED job title (agent_registry.role) — never editable from the UI */
  role: string
  level: 'worker'
  status: AgentStatus
  image: string
  department_id: string
  parent_id: string
  is_active: boolean
}

/** A chief / manager node (agent_registry rows with level = 'chief' | 'manager'). */
export type Agent = {
  id: string
  /** internal key (agent_registry.name) */
  name: string
  /** editable shown name (agent_registry.display_name), e.g. "NOVA" */
  display_name: string
  /** FIXED job title (agent_registry.role), e.g. "Engineering Manager" */
  role: string
  level: AgentLevel
  department_id: string
  parent_id: string | null
  is_active: boolean
  tone: Tone
  status: AgentStatus
  activity: string
  image: string
  children: SubAgent[]
}

export type Mission = { id: string; title: string; owner: string; progress: number; phase: string; updated: string }
export type DashboardSnapshot = { agents: Agent[]; missions: Mission[]; metrics: { activeAgents: number; missions: number; completion: number; uptime: string } }

/* Neon aura per tone — shared by dashboard + org chart */
export const TONE_COLORS: Record<Tone, string> = {
  cyan: '#22d3ee',
  amber: '#f59e0b',
  emerald: '#34d399',
  pink: '#f472b6',
  violet: '#a78bfa',
  teal: '#2dd4bf',
  indigo: '#818cf8',
}

/** Tones available when creating a new agent from the Settings UI. */
export const TONE_OPTIONS: Tone[] = ['cyan', 'amber', 'emerald', 'pink', 'violet', 'teal', 'indigo']

/** Portrait pool reused for newly created agents (agent_registry.image). */
export const AGENT_IMAGE_POOL = [
  '/agents/sub-01.png',
  '/agents/sub-02.png',
  '/agents/sub-03.png',
  '/agents/sub-04.png',
  '/agents/sub-05.png',
  '/agents/sub-06.png',
  '/agents/sub-07.png',
  '/agents/sub-08.png',
]

/* Distinct holographic specialist portraits reused across departments */
const HOLO = {
  frontend: '/agents/sub-01.png',
  backend: '/agents/sub-02.png',
  data: '/agents/sub-03.png',
  design: '/agents/sub-04.png',
  content: '/agents/sub-05.png',
  social: '/agents/sub-06.png',
  trading: '/agents/sub-07.png',
  qa: '/agents/sub-08.png',
}

/* Chief AI Executive — agent_registry row with level = 'chief' */
export const TEMO: Agent = {
  id: 'temo',
  name: 'temo',
  display_name: 'TEMO',
  role: 'Chief AI Executive / CEO',
  level: 'chief',
  department_id: 'exec',
  parent_id: null,
  is_active: true,
  tone: 'cyan',
  status: 'online',
  activity: 'Coordinating the autonomous department network',
  image: '/agents/temo.jpeg',
  children: [],
}

function sub(
  parentId: string,
  departmentId: string,
  role: string,
  image: string,
  status: AgentStatus = 'online',
): SubAgent {
  const key = role.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return {
    id: `${parentId}-${key}`,
    name: `${parentId}_${key}`,
    display_name: role,
    role,
    level: 'worker',
    status,
    image,
    department_id: departmentId,
    parent_id: parentId,
    is_active: true,
  }
}

const agents: Agent[] = [
  {
    id: 'nova',
    name: 'nova',
    display_name: 'NOVA',
    role: 'Engineering Manager',
    level: 'manager',
    department_id: 'engineering',
    parent_id: 'temo',
    is_active: true,
    tone: 'cyan',
    status: 'online',
    activity: 'Optimizing deployment pipelines',
    image: '/agents/nova.jpeg',
    children: [
      sub('nova', 'engineering', 'Frontend Engineer', HOLO.frontend),
      sub('nova', 'engineering', 'Backend Engineer', HOLO.backend, 'busy'),
      sub('nova', 'engineering', 'QA Engineer', HOLO.qa),
    ],
  },
  {
    id: 'flow',
    name: 'flow',
    display_name: 'FLOW',
    role: 'Automation Manager',
    level: 'manager',
    department_id: 'automation',
    parent_id: 'temo',
    is_active: true,
    tone: 'amber',
    status: 'busy',
    activity: 'Orchestrating 18 workflow nodes',
    image: '/agents/flow.jpeg',
    children: [
      sub('flow', 'automation', 'Workflow Engineer', HOLO.data, 'busy'),
      sub('flow', 'automation', 'Integration Engineer', HOLO.frontend),
      sub('flow', 'automation', 'Automation QA Engineer', HOLO.qa),
    ],
  },
  {
    id: 'atlas',
    name: 'atlas',
    display_name: 'ATLAS',
    role: 'Research Manager',
    level: 'manager',
    department_id: 'research',
    parent_id: 'temo',
    is_active: true,
    tone: 'emerald',
    status: 'online',
    activity: 'Synthesizing market signals',
    image: '/agents/atlas.jpeg',
    children: [
      sub('atlas', 'research', 'Research Analyst', HOLO.data),
      sub('atlas', 'research', 'Data Analyst', HOLO.backend, 'busy'),
      sub('atlas', 'research', 'Intelligence Analyst', HOLO.trading),
    ],
  },
  {
    id: 'luna',
    name: 'luna',
    display_name: 'LUNA',
    role: 'Design Manager',
    level: 'manager',
    department_id: 'design',
    parent_id: 'temo',
    is_active: true,
    tone: 'pink',
    status: 'online',
    activity: 'Refining the visual system',
    image: '/agents/luna.jpeg',
    children: [
      sub('luna', 'design', 'UI Designer', HOLO.design),
      sub('luna', 'design', 'UX Designer', HOLO.social),
      sub('luna', 'design', 'Visual Designer', HOLO.content, 'idle'),
    ],
  },
  {
    id: 'echo',
    name: 'echo',
    display_name: 'ECHO',
    role: 'Marketing Manager',
    level: 'manager',
    department_id: 'marketing',
    parent_id: 'temo',
    is_active: true,
    tone: 'violet',
    status: 'idle',
    activity: 'Preparing campaign narrative',
    image: '/agents/echo.jpeg',
    children: [
      sub('echo', 'marketing', 'Content Strategist', HOLO.content),
      sub('echo', 'marketing', 'Content Writer', HOLO.data, 'busy'),
      sub('echo', 'marketing', 'SEO Specialist', HOLO.frontend),
      sub('echo', 'marketing', 'Marketing Analyst', HOLO.trading),
    ],
  },
  {
    id: 'social',
    name: 'social',
    display_name: 'SOCIAL',
    role: 'Social Media Manager',
    level: 'manager',
    department_id: 'social',
    parent_id: 'temo',
    is_active: true,
    tone: 'teal',
    status: 'online',
    activity: 'Scheduling multi-channel drops',
    image: '/agents/social.jpeg',
    children: [
      sub('social', 'social', 'Social Strategist', HOLO.social),
      sub('social', 'social', 'Content Specialist', HOLO.content, 'busy'),
      sub('social', 'social', 'Social Designer', HOLO.design),
      sub('social', 'social', 'Social Analyst', HOLO.backend),
    ],
  },
  {
    id: 'orion',
    name: 'orion',
    display_name: 'ORION',
    role: 'Trading Manager',
    level: 'manager',
    department_id: 'trading',
    parent_id: 'temo',
    is_active: true,
    tone: 'indigo',
    status: 'busy',
    activity: 'Running live risk simulations',
    image: '/agents/orion.jpeg',
    children: [
      sub('orion', 'trading', 'Market Analyst', HOLO.trading, 'busy'),
      sub('orion', 'trading', 'Strategy Analyst', HOLO.data),
      sub('orion', 'trading', 'Risk Manager', HOLO.backend),
      sub('orion', 'trading', 'Trade Execution Specialist', HOLO.frontend, 'busy'),
      sub('orion', 'trading', 'Portfolio Analyst', HOLO.trading),
    ],
  },
]

let missions: Mission[] = [
  { id: 'm-1', title: 'AI Market Research & Strategy Report', owner: 'ATLAS', progress: 76, phase: 'Validating', updated: '2m ago' },
  { id: 'm-2', title: 'Q3 Automation Blueprint', owner: 'FLOW', progress: 48, phase: 'Executing', updated: '8m ago' },
  { id: 'm-3', title: 'Launch Narrative System', owner: 'LUNA', progress: 22, phase: 'Planning', updated: '14m ago' },
]

export async function getDashboardSnapshot(): Promise<DashboardSnapshot> {
  return { agents, missions, metrics: { activeAgents: 247, missions: 12, completion: 98.7, uptime: '99.98%' } }
}
export async function createMission(title = 'Untitled Mission'): Promise<Mission> {
  const mission = { id: `m-${Date.now()}`, title, owner: 'TEMO', progress: 4, phase: 'Planning', updated: 'now' }
  missions = [mission, ...missions]
  return mission
}
export async function sendTemoMessage(message: string): Promise<string> {
  return `Command received: ${message}. I have routed this through the Temo intelligence network.`
}
export function subscribeToTelemetry(callback: (metrics: DashboardSnapshot['metrics']) => void) {
  const timer = setInterval(
    () =>
      callback({
        activeAgents: 240 + Math.floor(Math.random() * 12),
        missions: 12 + Math.floor(Math.random() * 3),
        completion: 98 + Math.random() * 1.8,
        uptime: '99.98%',
      }),
    5000,
  )
  return () => clearInterval(timer)
}

export { agents }
export type { DashboardSnapshot as DashboardData }
export default getDashboardSnapshot
