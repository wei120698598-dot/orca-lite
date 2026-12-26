import type { TeammateHomeBots } from '../records/agent-session-record-home-names'

export type PRWatchRuntimeDeps = {
  stateDirectory: string
  legacySessionTabIds: readonly string[]
  teammateHomeBots: TeammateHomeBots
  hostId: string
  logger: unknown
  resolveWorkspace: (workspaceId: string) => Promise<unknown>
}

export function startPRWatchRuntime(_deps: PRWatchRuntimeDeps): void {}
export function withPRWatchRecovery<T extends object>(
  location: T
): T & { onMaintenanceTick: () => void } {
  return { ...location, onMaintenanceTick: resumePRWatchRuntime }
}
export function resumePRWatchRuntime(): void {}
export function stopPRWatchRuntime(): void {}
export function observePRWatchCommittedRows(_rows: unknown): void {}
