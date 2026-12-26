import type { AgentTokenUsageDaily } from '../../shared/telemetry/schemas/telemetry-agent-token-usage-schema'
export function captureAgentTokenUsageDaily(_row: AgentTokenUsageDaily): boolean {
  return false
}
