import { shouldForcePushWithLeaseForUpstream } from '../../git/remotes/git-upstream-status'
import { resolveSourceControlPrimaryActionDuringRemoteOp } from './source-control-primary-action-in-flight'
import type {
  SourceControlCommitAreaPrimaryActionDecision,
  SourceControlPrimaryActionDecision,
  SourceControlPrimaryActionDecisionInputs
} from './source-control-primary-action-decision-types'
import { resolveUnpublishedSourceControlPrimaryAction } from './source-control-primary-unpublished-action'

export function resolveSourceControlPrimaryActionDecision(
  inputs: SourceControlPrimaryActionDecisionInputs
): SourceControlPrimaryActionDecision {
  const {
    stagedCount,
    hasUnstagedChanges,
    hasStageableChanges,
    hasMessage,
    hasUnresolvedConflicts,
    isCommitting,
    isRemoteOperationActive,
    upstreamStatus,
    prState,
    isPRStateLoading,
    branchCommitsAhead,
    hasCurrentBranch = true,
    canPushLinkedReviewWithoutUpstream = false
  } = inputs

  if (isCommitting) {
    return {
      kind: 'commit',
      labelIntent: 'commit',
      titleIntent: 'commit_in_progress',
      disabled: true
    }
  }

  if (isRemoteOperationActive) {
    return resolveSourceControlPrimaryActionDuringRemoteOp(
      inputs,
      resolveSourceControlPrimaryActionDecision
    )
  }

  if (hasUnresolvedConflicts) {
    return {
      kind: 'commit',
      labelIntent: 'commit',
      titleIntent: 'resolve_conflicts_before_commit',
      disabled: true
    }
  }

  const hasStaged = stagedCount > 0
  const hasOpenHostedReview = prState === 'open' || prState === 'draft'

  if (hasStaged && hasMessage) {
    return {
      kind: 'commit',
      labelIntent: 'commit',
      titleIntent: 'commit_staged_changes',
      disabled: false
    }
  }

  if (hasStaged && !hasMessage) {
    return {
      kind: 'commit',
      labelIntent: 'commit',
      titleIntent: 'enter_commit_message',
      disabled: true
    }
  }

  if (!hasStaged && hasStageableChanges) {
    return {
      kind: 'stage',
      labelIntent: 'stage',
      titleIntent: 'stage_all_changes',
      disabled: false
    }
  }

  if (!upstreamStatus) {
    return {
      kind: 'commit',
      labelIntent: 'commit',
      titleIntent: 'stage_file_to_commit',
      disabled: true
    }
  }

  if (!upstreamStatus.hasUpstream) {
    const unpublishedAction = resolveUnpublishedSourceControlPrimaryAction({
      hasCurrentBranch,
      isPRStateLoading,
      prState
    })

    if (unpublishedAction.kind === 'publish') {
      const linkedReviewAction = resolveLinkedReviewSourceControlPrimaryAction({
        hasOpenHostedReview,
        canPushLinkedReviewWithoutUpstream
      })
      if (linkedReviewAction) {
        return linkedReviewAction
      }
    }

    return unpublishedAction
  }

  // After an Orca rebase the remote holds old copies; Sync or Pull would merge them back.
  const pullSuppressed = inputs.suppressPullAfterRebase === true
  if (upstreamStatus.ahead > 0 && upstreamStatus.behind > 0) {
    if (shouldForcePushWithLeaseForUpstream(upstreamStatus)) {
      return {
        kind: 'push',
        labelIntent: 'force_push',
        titleIntent: 'force_push_with_lease',
        disabled: false,
        count: branchCommitsAhead,
        upstreamName: upstreamStatus.upstreamName,
        requiresForceWithLease: true
      }
    }
    // Sync stops on whitespace twins: Pull merges both; Force Push only after Orca's own rebase.
    if (inputs.divergedTwinsNextStep === 'force_push') {
      return {
        kind: 'push',
        labelIntent: 'force_push',
        titleIntent: 'force_push_replaces',
        disabled: false,
        ahead: upstreamStatus.ahead,
        behind: upstreamStatus.behind,
        upstreamName: upstreamStatus.upstreamName,
        requiresForceWithLease: true
      }
    }
    if (inputs.divergedTwinsNextStep === 'pull') {
      const count = upstreamStatus.behind
      return {
        kind: 'pull',
        labelIntent: 'pull',
        titleIntent: 'pull_count',
        disabled: false,
        count
      }
    }
    if (!pullSuppressed) {
      return {
        kind: 'sync',
        labelIntent: 'sync',
        titleIntent: 'sync_counts',
        disabled: false,
        ahead: upstreamStatus.ahead,
        behind: upstreamStatus.behind
      }
    }
  } else if (upstreamStatus.behind > 0) {
    if (!pullSuppressed) {
      return {
        kind: 'pull',
        labelIntent: 'pull',
        titleIntent: 'pull_count',
        disabled: false,
        count: upstreamStatus.behind
      }
    }
  } else if (upstreamStatus.ahead > 0) {
    return {
      kind: 'push',
      labelIntent: 'push',
      titleIntent: 'push_count',
      disabled: false,
      count: upstreamStatus.ahead
    }
  }

  return {
    kind: 'commit',
    labelIntent: 'commit',
    titleIntent: hasUnstagedChanges
      ? 'stage_file_to_commit'
      : pullSuppressed
        ? 'nothing_to_commit'
        : 'nothing_to_commit_up_to_date',
    disabled: true
  }
}

export function resolveSourceControlCommitAreaPrimaryActionDecision(
  inputs: SourceControlPrimaryActionDecisionInputs
): SourceControlCommitAreaPrimaryActionDecision {
  // Review chrome must not replace the existing commit/mobile local or remote action.
  return resolveSourceControlPrimaryActionDecision({
    ...inputs,
    hostedReviewCreation: null,
    isPrIntentInFlight: false
  }) as SourceControlCommitAreaPrimaryActionDecision
}

export function resolveSourceControlDesktopCommitAreaPrimaryActionDecision(
  inputs: SourceControlPrimaryActionDecisionInputs
): SourceControlPrimaryActionDecision {
  const decision = resolveSourceControlCommitAreaPrimaryActionDecision(inputs)
  return decision
}

function resolveLinkedReviewSourceControlPrimaryAction(args: {
  hasOpenHostedReview: boolean
  canPushLinkedReviewWithoutUpstream: boolean
}): SourceControlPrimaryActionDecision | null {
  if (!args.hasOpenHostedReview) {
    return null
  }
  if (args.canPushLinkedReviewWithoutUpstream) {
    return {
      kind: 'push',
      labelIntent: 'push',
      titleIntent: 'push_linked_review',
      disabled: false
    }
  }
  return {
    kind: 'commit',
    labelIntent: 'commit',
    titleIntent: 'linked_review_target_unavailable',
    disabled: true
  }
}
