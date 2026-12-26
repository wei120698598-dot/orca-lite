import { useEffect } from 'react'
import type { ExecutionHostId } from '../../../../../shared/execution-host/execution-host'
import { getMrStateFilters, getSmartWorkspaceNameModes } from './smart-workspace-localized-options'
import {
  SEARCH_DEBOUNCE_MS,
  type NormalizedWorkItemSourceSearchProps
} from '@/lib/workspace/creation/smart-workspace-name-field-model'
import type { useJiraSourceConnection } from './use-jira-source-connection'
import type { useWorkItemSourceState } from './use-work-item-source-state'
import { useTranslate } from '../../../i18n/use-translate'

type FieldState = ReturnType<typeof useWorkItemSourceState>

export function useSmartWorkspaceFieldAvailability({
  props,
  state
}: {
  props: NormalizedWorkItemSourceSearchProps
  state: FieldState
  repoBackedSearchTargets: {
    gitlabSourceContext: { hostId?: ExecutionHostId | null } | null
  }[]
  preflightStatus: { glab?: { installed?: boolean } } | null
  preflightStatusChecked: boolean
  preflightStatusContextKey: string | null
  expectedPreflightContextKey: string
  refreshPreflightStatus: () => Promise<void>
  linearStatus: { connected?: boolean }
  linearStatusChecked: boolean
  /** The searched host's Linear status is still loading. */
  linearStatusPending: boolean
  checkLinearConnection: () => Promise<void>
  jiraConnection: ReturnType<typeof useJiraSourceConnection>
}) {
  const t = useTranslate()
  const { textOnly, repoBackedSourcesDisabled, branchesEnabled, value } = props
  const { mode: storedMode, setMode, setDebouncedQuery } = state
  const availableModes = getSmartWorkspaceNameModes(t).filter((item) => {
    if (textOnly) {
      return item.id === 'text'
    }
    if (item.id === 'branches') {
      return branchesEnabled && !repoBackedSourcesDisabled
    }
    return item.id !== 'text' || props.typedTextEnabled === true
  })
  const mode = availableModes.some((item) => item.id === storedMode)
    ? storedMode
    : (availableModes[0]?.id ?? 'text')
  useEffect(() => {
    if (storedMode !== mode) {
      setMode(mode)
    }
  }, [storedMode, setMode, mode])
  const mrStateFilters = getMrStateFilters(t)

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(value), SEARCH_DEBOUNCE_MS)
    return () => window.clearTimeout(timer)
  }, [setDebouncedQuery, value])

  return {
    mode,
    gitlabSourceAvailable: false,
    linearAvailable: false,
    availableModes,
    mrStateFilters
  }
}
