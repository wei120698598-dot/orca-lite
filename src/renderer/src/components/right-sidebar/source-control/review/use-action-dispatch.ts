import type React from 'react'
import { useCallback } from 'react'
import type { DropdownActionKind } from '../../../../../../shared/source-control/dropdown/source-control-dropdown-item-types'
import type { SourceControlCommitAction } from '../commit/use-commit-action'
import { handleSourceControlCommitShortcut } from '../commit/commit-shortcut'
import type { SourceControlFileListing } from '../listing/use-file-listing'
import type { SourceControlConflictAbort } from '../sync/use-conflict-abort'
import type { SourceControlRebaseContinue } from '../sync/use-rebase-continue'
import type { SourceControlCommitFlows } from '../commit/use-commit-flows'
import type { SourceControlActionModel } from './use-action-model'

/** Share the in-flight guard across primary/dropdown/header actions and the commit shortcut. */
export function useSourceControlActionDispatch({
  handleAbortMerge,
  handleAbortRebase,
  handleCommit,
  handleContinueRebase,
  handleStageAllPrimary,
  isCreatePrIntentInFlight,
  isCreatingPr,
  primaryAction,
  prGenerating,
  runCompoundCommitAction,
  runRemoteAction
}: {
  handleAbortMerge: SourceControlConflictAbort['handleAbortMerge']
  handleAbortRebase: SourceControlConflictAbort['handleAbortRebase']
  handleContinueRebase: SourceControlRebaseContinue['handleContinueRebase']
  handleCommit: SourceControlCommitAction['handleCommit']
  handleStageAllPrimary: SourceControlFileListing['handleStageAllPrimary']
  isCreatePrIntentInFlight: boolean
  isCreatingPr: boolean
  primaryAction: SourceControlActionModel['primaryAction']
  prGenerating: boolean
  runCompoundCommitAction: SourceControlCommitFlows['runCompoundCommitAction']
  runRemoteAction: SourceControlCommitFlows['runRemoteAction']
}) {
  const handleActionInvoke = useCallback(
    (kind: DropdownActionKind): void => {
      if (prGenerating || isCreatingPr || isCreatePrIntentInFlight) {
        return
      }
      switch (kind) {
        case 'commit':
          void handleCommit()
          return
        case 'commit_push':
          void runCompoundCommitAction('push')
          return
        case 'commit_sync':
          void runCompoundCommitAction('sync')
          return
        case 'abort_merge':
          void handleAbortMerge()
          return
        case 'abort_rebase':
          void handleAbortRebase()
          return
        case 'continue_rebase':
          void handleContinueRebase()
          return
        case 'push':
        case 'force_push':
        case 'pull':
        case 'fast_forward':
        case 'sync':
        case 'fetch':
        case 'publish':
        case 'rebase_base':
          void runRemoteAction(kind === 'rebase_base' ? 'rebase' : kind)
      }
    },
    [
      handleCommit,
      handleAbortMerge,
      handleAbortRebase,
      handleContinueRebase,
      isCreatingPr,
      isCreatePrIntentInFlight,
      prGenerating,
      runCompoundCommitAction,
      runRemoteAction
    ]
  )

  // Stage is primary-only; the dropdown dispatcher accepts compound commit kinds instead.
  const handlePrimaryClick = useCallback((): void => {
    switch (primaryAction.kind) {
      case 'stage':
        void handleStageAllPrimary()
        return
      case 'push':
        // Force Push retains kind push in the primary model; dispatch the explicit force path.
        handleActionInvoke(primaryAction.requiresForceWithLease ? 'force_push' : 'push')
        return
      case 'commit':
      case 'pull':
      case 'sync':
      case 'publish':
        handleActionInvoke(primaryAction.kind)
    }
  }, [
    handleActionInvoke,
    handleStageAllPrimary,
    primaryAction.kind,
    primaryAction.requiresForceWithLease
  ])

  const handleSourceControlKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>): void => {
      handleSourceControlCommitShortcut(event, primaryAction, handlePrimaryClick)
    },
    [handlePrimaryClick, primaryAction]
  )

  return {
    handleActionInvoke,
    handlePrimaryClick,
    handleSourceControlKeyDown
  }
}
