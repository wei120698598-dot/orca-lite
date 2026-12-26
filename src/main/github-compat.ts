/* oxlint-disable typescript/no-explicit-any */
/* Neutral compatibility stubs for removed GitHub/GitLab integrations. */
export type Any = any // eslint-disable-line @typescript-eslint/no-explicit-any

export async function fetchGitHubPublicApiJson(..._args: Any[]): Promise<Any> {
  throw new Error('GitHub integration is disabled in Orca Lite')
}
export const collectPRActionOutput = (..._args: Any[]): Any => null
export const parseAuthStatus = (..._args: Any[]): Any[] => []
export const notePRRefreshValidationDenial = (..._args: Any[]): 'validation-denied' =>
  'validation-denied'
export type PRRefreshValidationDenialReason = string
export const resolveGitHubProjectAccount = (..._args: Any[]): Any => null
export const fetchGitHubForkParent = async (..._args: Any[]): Promise<Any> => null
export const keepMainRecordedPREntries = (..._args: Any[]): Any => _args[0]
export type PRWatchRead = Any
export type PRWatchReadValues = Any
export const readPRWatchStorage = (..._args: Any[]): Any => ({})
export const ensurePRWatchTables = (..._args: Any[]): void => {}
export const verifiedPushEdges = (..._args: Any[]): Any[] => []
export const checkedPRActionOutput = (..._args: Any[]): Any => null
export const incompletePrEvidence = (..._args: Any[]): Any => null
export const capturePRPendingAction = (..._args: Any[]): void => {}
export const applyPRWatchStorage = (..._args: Any[]): void => {}
export type PRWatchEffect = Any
export type PRWatchEffectValues = Any
export type PRActionOutput = Any
export const prWatchStorage: Any = {}
export const invalidateGhAccountTokenCache = (..._args: Any[]): void => {}
export type HostPRCache = Any
export const probeRepoUpstream = async (..._args: Any[]): Promise<Any> => null
export type RepoUpstreamProbe = Any
export const holdPRRefreshForRemoteClient =
  (..._args: Any[]): (() => void) =>
  () => {}
export const getLocalGitHubPrForBranch = async (..._args: Any[]): Promise<Any> => null
export const getIssue = async (..._args: Any[]): Promise<Any> => null
export const getReviewBranchSource = (..._args: Any[]): Any => null
export const checkOrcaStarred = async (..._args: Any[]): Promise<boolean> => false
export const starOrca = async (..._args: Any[]): Promise<boolean> => false
export const wireGitHubIssueLinkTitleFill =
  (..._args: Any[]): (() => void) =>
  () => {}
export const rateLimitResetAtMs = (..._args: Any[]): number => 0
export const createHostPRCache = (..._args: Any[]): Any => ({ backfill: async () => {} })
export const HOST_PR_BACKFILL_TTL_MS = 0
export const HOST_PR_BACKFILL_MAX_PER_RUN = 0
export const cachedGitHubPRUrl = (..._args: Any[]): Any => null
export const eligibleHostPRBackfillTarget = (..._args: Any[]): Any => null
export const hostPRBackfillSortAt = (..._args: Any[]): number => 0
export const isHostPRBackfillEntryFreshOrFinal = (..._args: Any[]): boolean => false
export const linkedPRAttemptKey = (..._args: Any[]): Any => null
export const takeBoundedUnblockedBackfillTargets = (..._args: Any[]): Any[] => []
export type HostPRBackfillWorktree = Any
export const hostPRCacheKey = (..._args: Any[]): Any => null
export const pruneWorktreePRRefreshAliases = (..._args: Any[]): void => {}
export const prEventDelivery: Any = {}
export const buildBoundGhChildEnv = async (..._args: Any[]): Promise<Any> => ({})
export const createGhBoundAccountHostMismatchError = (..._args: Any[]): Any =>
  new Error('GitHub account host mismatch')
export const createGhBoundAccountUnavailableError = (..._args: Any[]): Any =>
  new Error('GitHub account unavailable')
export const resolveGhAccountToken = async (..._args: Any[]): Promise<Any> => null
export const deliverPendingPullRequestEvents = async (..._args: Any[]): Promise<void> => {}
export const installHostPRCache =
  (..._args: Any[]): (() => void) =>
  () => {}
