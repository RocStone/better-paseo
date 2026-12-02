import type { PaseoApi } from "@getpaseo/client";

/**
 * The board's routed API (`routedPaseo` in `./hosts`) sends `agents.ref(id)`
 * to the agent's own host, but a call that names no agent, such as
 * `agents.list`, still reaches the board's own host. A caller that lists an
 * agent's neighbours (its subtasks) asks this for the agent's host API first.
 */
export const AGENT_HOST = Symbol("tasks.agentHost");

interface AgentHostSource {
  [AGENT_HOST]?: (agentId: string) => PaseoApi | null;
}

/** The API of the host `agentId` belongs to: the routed one's, or `api` itself. */
export function agentHostApi(api: PaseoApi, agentId: string): PaseoApi {
  return (api as PaseoApi & AgentHostSource)[AGENT_HOST]?.(agentId) ?? api;
}
