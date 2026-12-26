type OptionalPRCacheStore = object

export type HostPRCacheRepo = { id: string; path: string }
export type WorkspaceCleanupPRBackfillRuntime = {
  hostPRCache?: {
    backfill?: (options: unknown) => Promise<void>
    verifiedAt?: (repo: HostPRCacheRepo, branch: string, prNumber: number) => number | undefined
    backfillState?: (
      repo: HostPRCacheRepo,
      branch: string,
      prNumber: number
    ) => HostPRBackfillEntryState
  } | null
}

export type HostPRBackfillEntryState = { verifiedAt?: number; inFlight: boolean }

export async function backfillWorkspaceCleanupPRCache(_args: {
  store: OptionalPRCacheStore
  runtime?: WorkspaceCleanupPRBackfillRuntime | null
  worktreeId?: string
  worktreeIds?: readonly string[]
  includeClosedUnlinked?: boolean
  signal?: AbortSignal
}): Promise<void> {}

export function readWorkspaceCleanupPRVerifiedAt(_args: {
  store: OptionalPRCacheStore
  runtime?: WorkspaceCleanupPRBackfillRuntime | null
  repo: HostPRCacheRepo
  branch: string
  prNumber: number
}): number | undefined {
  return undefined
}

export function readWorkspaceCleanupPRBackfillState(args: {
  store: OptionalPRCacheStore
  runtime?: WorkspaceCleanupPRBackfillRuntime | null
  repo: HostPRCacheRepo
  branch: string
  prNumber: number
}): HostPRBackfillEntryState {
  return { verifiedAt: readWorkspaceCleanupPRVerifiedAt(args), inFlight: false }
}
