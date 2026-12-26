import type { Repo } from '../../../../shared/repository/repo-types'
import type { DeviceScope } from '../../../../shared/remote-runtime/session-graph/runtime-session-contracts'
import type {
  CreateHostedReviewInput,
  CreateHostedReviewResult,
  CreateStackedHostedReviewInput,
  CreateStackedHostedReviewResult,
  HostedReviewCreationEligibility,
  HostedReviewCreationEligibilityArgs,
  HostedReviewForBranchReply,
  HostedReviewProvider
} from '../../../../shared/source-control/hosted-review/hosted-review-contracts'
import type { GitAdmissionTier } from '../../../../shared/rpc-contract/source-control/git-admission-tier-params'
import type { GitHubRepositoryIdentity as GitHubOwnerRepo } from '../../../../shared/github/repositories/repository-identity'
import type {
  GitHubPRRefreshReason,
  PRSnapshotReply
} from '../../../../shared/github/pull-requests/refresh/pull-request-refresh-types'
import type { HostedReviewExecutionOptions } from '../../../source-control/hosted-review-git-options'
import { UNSUPPORTED_HOSTED_REVIEW_PROVIDER } from '../../../source-control/hosted-review-creation'
import type { RuntimeHostedReviewForBranchArgs } from './runtime-hosted-review-for-branch'
import type { RepoIdentityReadOptions } from './runtime-repo-identity-reads'

type HostedReviewTargetArgs = { repoSelector: string; worktreeSelector?: string }

type RuntimeHostedReviewCommandsDeps = {
  resolveRepo: (selector: string) => Promise<Repo>
  resolveTarget: (args: HostedReviewTargetArgs) => Promise<{ repo: Repo; repoPath: string }>
  getExecutionOptions: (
    repo: Repo,
    admissionTier?: GitAdmissionTier
  ) => HostedReviewExecutionOptions | undefined
  recordCreated: (repoId: string, number: number, url: string) => void
  recordPROutcome?: (
    repo: Repo,
    branch: string,
    outcome: PRSnapshotReply,
    options?: { linkedPRNumber?: number | null; currentHeadOid?: string | null }
  ) => void
}

export class RuntimeHostedReviewCommands {
  constructor(_deps: RuntimeHostedReviewCommandsDeps) {}

  async getRepoSlug(
    _repoSelector: string,
    _readOptions?: RepoIdentityReadOptions
  ): Promise<GitHubOwnerRepo | null> {
    return null
  }

  async getRepoUpstream(
    _repoSelector: string,
    _readOptions?: RepoIdentityReadOptions
  ): Promise<GitHubOwnerRepo | null> {
    return null
  }

  async getRepoPRForBranch(
    _repoSelector: string,
    _branch: string,
    _linkedPRNumber?: number | null,
    _fallbackPRNumber?: number | null,
    _acceptMergedFallbackPR?: boolean,
    _currentHeadOid?: string | null,
    _reason?: GitHubPRRefreshReason,
    _userRefresh?: boolean,
    _clientKind?: DeviceScope,
    _signal?: AbortSignal,
    _acceptRevalidationOnly?: boolean,
    _selected?: boolean,
    _linkedPRUrl?: string,
    _wakeWslDistro?: boolean
  ): Promise<PRSnapshotReply> {
    return { kind: 'no-pr', fetchedAt: Date.now() }
  }

  async detectHostedReviewProvider(_repoSelector: string): Promise<HostedReviewProvider> {
    return 'unsupported'
  }

  async getHostedReviewForBranch(
    _args: RuntimeHostedReviewForBranchArgs
  ): Promise<HostedReviewForBranchReply> {
    return null
  }

  async getHostedReviewCreationEligibility(
    _args: Omit<HostedReviewCreationEligibilityArgs, 'repoPath'> & HostedReviewTargetArgs
  ): Promise<HostedReviewCreationEligibility> {
    return {
      provider: 'unsupported',
      review: null,
      canCreate: false,
      blockedReason: 'unsupported_provider',
      nextAction: null,
      reviewLookupOutcome: 'unavailable'
    }
  }

  async createHostedReview(
    _args: CreateHostedReviewInput & HostedReviewTargetArgs
  ): Promise<CreateHostedReviewResult> {
    return UNSUPPORTED_HOSTED_REVIEW_PROVIDER
  }

  async createStackedHostedReview(
    _args: CreateStackedHostedReviewInput & HostedReviewTargetArgs
  ): Promise<CreateStackedHostedReviewResult> {
    return UNSUPPORTED_HOSTED_REVIEW_PROVIDER
  }
}
