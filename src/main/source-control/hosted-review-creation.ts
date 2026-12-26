import type { ExecutionHostId } from '../../shared/execution-host/execution-host'
import type {
  CreateHostedReviewInput,
  CreateHostedReviewResult,
  HostedReviewCreationEligibility,
  HostedReviewCreationEligibilityArgs
} from '../../shared/source-control/hosted-review/hosted-review-contracts'
import type { HostedReviewExecutionOptions } from './hosted-review-git-options'
type HostedReviewCreationEligibilityInput = Omit<
  HostedReviewCreationEligibilityArgs,
  'connectionId'
> & {
  executionHostId: ExecutionHostId
  // Create enforces submitted base; renderer preview may correct a local-only parent.
  enforceBaseOnRemote?: boolean
} & HostedReviewExecutionOptions
export async function getHostedReviewCreationEligibility(
  _args: HostedReviewCreationEligibilityInput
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
export const UNSUPPORTED_HOSTED_REVIEW_PROVIDER = {
  ok: false as const,
  code: 'unsupported_provider' as const,
  error: 'Creating reviews for this provider is not supported yet.',
  reason: 'provider_not_supported' as const
}

export async function createHostedReview(
  _repoPath: string,
  _input: CreateHostedReviewInput,
  _executionHostId: ExecutionHostId,
  _options: HostedReviewExecutionOptions = {}
): Promise<CreateHostedReviewResult> {
  return UNSUPPORTED_HOSTED_REVIEW_PROVIDER
}
