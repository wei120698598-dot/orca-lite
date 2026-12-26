import type { ExecutionHostId } from '../../shared/execution-host/execution-host'
import type {
  CreateHostedReviewInput,
  CreateHostedReviewResult,
  HostedReviewInfo,
  HostedReviewProvider
} from '../../shared/source-control/hosted-review/hosted-review-contracts'
import { mapAzureDevOpsReview, mapBitbucketReview, mapGiteaReview } from './forge-review-mappers'
import { hostedReviewSshConnectionId } from './hosted-review-execution-host'
import {
  hasHostedReviewLocalGitOptions,
  getHostedReviewLocalGitOptions,
  type HostedReviewExecutionOptions
} from './hosted-review-git-options'

export type ForgeProviderId = Exclude<HostedReviewProvider, 'unsupported'>

export type ForgeProviderRepositoryContext = HostedReviewExecutionOptions & {
  repoPath: string
  /** Resolved, never null: `local` and "unresolved" are no longer the same value. */
  executionHostId: ExecutionHostId
}

type ForgeReviewForBranchInput = ForgeProviderRepositoryContext & {
  branch: string
  creationBaseBranch?: string
  linkedReviewNumber?: number | null
  fallbackReviewNumber?: number | null
  // The inspected checkout HEAD scopes implicit merged-review visibility.
  currentHeadOid?: string | null
  userRefresh?: boolean
}

type ForgeReviewByNumberInput = ForgeProviderRepositoryContext & {
  number: number
}

export type ForgeProvider = {
  id: ForgeProviderId
  supportsReviewCreation: boolean
  resolveRepository(context: ForgeProviderRepositoryContext): Promise<unknown>
  getReviewForBranch(input: ForgeReviewForBranchInput): Promise<HostedReviewInfo | null>
  getReviewByNumber(input: ForgeReviewByNumberInput): Promise<HostedReviewInfo | null>
  createReview?(
    repoPath: string,
    input: CreateHostedReviewInput,
    executionHostId: ExecutionHostId,
    options?: HostedReviewExecutionOptions
  ): Promise<CreateHostedReviewResult>
}

/** Forge CLIs/API clients run here; only their Git reads route to SSH. */
function forgeConnectionId(context: ForgeProviderRepositoryContext): string | null {
  return hostedReviewSshConnectionId(context.executionHostId)
}

function hostedReviewExecutionArgs(
  options: HostedReviewExecutionOptions
): [] | [HostedReviewExecutionOptions] {
  return hasHostedReviewLocalGitOptions(options)
    ? [{ localGitExecOptions: getHostedReviewLocalGitOptions(options) }]
    : []
}

const bitbucketForgeProvider = {
  id: 'bitbucket',
  supportsReviewCreation: true,
  resolveRepository: async (context) =>
    (await import('../bitbucket/client')).getBitbucketRepoSlug(
      context.repoPath,
      forgeConnectionId(context),
      ...hostedReviewExecutionArgs(context)
    ),
  async getReviewForBranch(input) {
    // Lookup failure is unavailable, never proof no review exists.
    const { getBitbucketPullRequestForBranchOrThrow } = await import('../bitbucket/client')
    const pr = await getBitbucketPullRequestForBranchOrThrow(
      input.repoPath,
      input.branch,
      input.linkedReviewNumber ?? null,
      forgeConnectionId(input),
      ...hostedReviewExecutionArgs(input)
    )
    return pr ? mapBitbucketReview(pr) : null
  },
  async getReviewByNumber(input) {
    const { getBitbucketPullRequest } = await import('../bitbucket/client')
    const pr = await getBitbucketPullRequest(
      input.repoPath,
      input.number,
      forgeConnectionId(input),
      ...hostedReviewExecutionArgs(input)
    )
    return pr ? mapBitbucketReview(pr) : null
  },
  createReview: async (...args) =>
    (await import('../bitbucket/pull-request-creation')).createBitbucketPullRequest(...args)
} satisfies ForgeProvider

const azureDevOpsForgeProvider = {
  id: 'azure-devops',
  supportsReviewCreation: true,
  resolveRepository: async (context) =>
    (await import('../azure-devops/client')).getAzureDevOpsRepoSlug(
      context.repoPath,
      forgeConnectionId(context),
      ...hostedReviewExecutionArgs(context)
    ),
  async getReviewForBranch(input) {
    // Lookup failure is unavailable, never proof no review exists.
    const { getAzureDevOpsPullRequestForBranchOrThrow } = await import('../azure-devops/client')
    const pr = await getAzureDevOpsPullRequestForBranchOrThrow(
      input.repoPath,
      input.branch,
      input.linkedReviewNumber ?? null,
      forgeConnectionId(input),
      input
    )
    return pr ? mapAzureDevOpsReview(pr) : null
  },
  async getReviewByNumber(input) {
    const { getAzureDevOpsPullRequest } = await import('../azure-devops/client')
    const pr = await getAzureDevOpsPullRequest(
      input.repoPath,
      input.number,
      forgeConnectionId(input),
      ...hostedReviewExecutionArgs(input)
    )
    return pr ? mapAzureDevOpsReview(pr) : null
  },
  createReview: async (...args) =>
    (await import('../azure-devops/pull-request-creation')).createAzureDevOpsPullRequest(...args)
} satisfies ForgeProvider

const giteaForgeProvider = {
  id: 'gitea',
  supportsReviewCreation: true,
  resolveRepository: async (context) =>
    (await import('../gitea/client')).getGiteaRepoSlug(
      context.repoPath,
      forgeConnectionId(context),
      ...hostedReviewExecutionArgs(context)
    ),
  async getReviewForBranch(input) {
    // Lookup failure is unavailable, never proof no review exists.
    const { getGiteaPullRequestForBranchOrThrow } = await import('../gitea/client')
    await (await import('../gitea/first-credentials')).noteGiteaReviewRead(input)
    const pr = await getGiteaPullRequestForBranchOrThrow(
      input.repoPath,
      input.branch,
      input.linkedReviewNumber ?? null,
      forgeConnectionId(input),
      { ...hostedReviewExecutionArgs(input)[0], creationBaseBranch: input.creationBaseBranch }
    )
    return pr ? mapGiteaReview(pr) : null
  },
  async getReviewByNumber(input) {
    const { getGiteaPullRequest } = await import('../gitea/client')
    const pr = await getGiteaPullRequest(
      input.repoPath,
      input.number,
      forgeConnectionId(input),
      ...hostedReviewExecutionArgs(input)
    )
    return pr ? mapGiteaReview(pr) : null
  },
  createReview: async (...args) =>
    (await import('../gitea/pull-request-creation')).createGiteaPullRequest(...args)
} satisfies ForgeProvider

// Preserve precedence when multiple providers can interpret a remote.
export const FORGE_PROVIDERS: readonly ForgeProvider[] = [
  bitbucketForgeProvider,
  azureDevOpsForgeProvider,
  giteaForgeProvider
] as const satisfies readonly ForgeProvider[]
