'use client'

import { create } from 'zustand'
import { agents as seedAgents, TEMO, AGENT_IMAGE_POOL, type Agent, type AgentStatus, type Tone } from '@/lib/api'

/**
 * Client-side agent registry (Zustand) — the single source of truth for the
 * G-Brain chart, the Command Deck and the Settings page.
 *
 * This is intentionally self-contained mock state. Field names mirror the
 * backend `agent_registry` table (name / display_name / role / level /
 * department_id / parent_id / is_active) so a real API can be wired in later
 * with no UI changes. There are NO network calls here on purpose.
 */

export type NewAgentInput = {
  display_name: string
  role: string
  level: Exclude<Agent['level'], 'chief'>
  tone: Tone
  department_id?: string
  status?: AgentStatus
  activity?: string
}

type AgentRegistryState = {
  chief: Agent
  agents: Agent[]
  /** Edit an agent's shown name (agent_registry.display_name). Role stays fixed. */
  renameAgent: (id: string, displayName: string) => void
  /** Add a brand new agent (agent_registry insert). */
  addAgent: (input: NewAgentInput) => void
  /** Remove an agent (agent_registry delete / is_active = false). */
  deleteAgent: (id: string) => void
}

const clone = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
}

export const useAgentRegistry = create<AgentRegistryState>((set) => ({
  chief: clone(TEMO),
  agents: clone(seedAgents),

  renameAgent: (id, displayName) =>
    set((state) => {
      const next = displayName.trim() || 'AGENT'
      if (state.chief.id === id) {
        return { chief: { ...state.chief, display_name: next } }
      }
      return {
        agents: state.agents.map((agent) => (agent.id === id ? { ...agent, display_name: next } : agent)),
      }
    }),

  addAgent: (input) =>
    set((state) => {
      const base = slugify(input.display_name) || `agent_${state.agents.length + 1}`
      let id = base
      let n = 1
      const taken = new Set([state.chief.id, ...state.agents.map((a) => a.id)])
      while (taken.has(id)) id = `${base}_${n++}`

      const image = AGENT_IMAGE_POOL[state.agents.length % AGENT_IMAGE_POOL.length]

      const agent: Agent = {
        id,
        name: id,
        display_name: input.display_name.trim() || id.toUpperCase(),
        role: input.role.trim(),
        level: input.level,
        department_id: input.department_id?.trim() || id,
        parent_id: state.chief.id,
        is_active: true,
        tone: input.tone,
        status: input.status ?? 'online',
        activity: input.activity?.trim() || 'Standing by for mission assignment',
        image,
        children: [],
      }
      return { agents: [...state.agents, agent] }
    }),

  deleteAgent: (id) =>
    set((state) => ({ agents: state.agents.filter((agent) => agent.id !== id) })),
}))
