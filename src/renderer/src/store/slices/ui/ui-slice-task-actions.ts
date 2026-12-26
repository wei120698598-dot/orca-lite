import type { UISlice } from './ui-slice-contract'
import { findPrevLiveNonTaskStackHistoryIndex } from './workspace-navigation-history'
import type { AppStoreGet, AppStoreSet } from '../../types'

export function createUiTaskActions(set: AppStoreSet, get: AppStoreGet): Partial<UISlice> {
  return {
    activeView: 'terminal',
    previousViewBeforeTasks: 'terminal',
    previousViewBeforeSettings: 'terminal',
    previousViewBeforeActivity: 'terminal',
    previousViewBeforeAutomations: 'terminal',
    previousViewBeforeSpace: 'terminal',
    previousViewBeforeSkills: 'terminal',
    pendingSkillShareId: null,
    pendingSkillsSharedView: false,
    previousViewBeforeMobile: 'terminal',
    previousViewBeforePlugins: 'terminal',
    previousViewBeforeArtifacts: 'terminal',
    setActiveView: (view) => set({ activeView: view === 'tasks' ? 'terminal' : view }),
    taskPageData: {},
    taskResumeState: undefined,
    taskListPosition: null,
    taskOpenAct: { nonce: 0, source: 'github' },
    consumedTaskOpenActNonce: 0,
    recordTaskOpenAct: () => {},
    consumeTaskOpenAct: () => null,
    taskRepoPickNonce: 0,
    recordTaskRepoPick: () => set((state) => ({ taskRepoPickNonce: state.taskRepoPickNonce + 1 })),
    githubTaskDrawerWorkItem: null,
    consumedGitHubOpenAct: 0,
    consumeGitHubOpenAct: (act) => {
      if (act <= get().consumedGitHubOpenAct) {
        return false
      }
      set({ consumedGitHubOpenAct: act })
      return true
    },
    newWorkspaceDraft: null,
    openTaskPage: () => {},
    setTaskResumeState: (updates) =>
      set((s) => {
        const next = { ...s.taskResumeState, ...updates }
        window.api.ui.set({ taskResumeState: next }).catch(console.error)
        return { taskResumeState: next }
      }),
    setTaskListPosition: (taskListPosition) => set({ taskListPosition }),
    setGithubTaskDrawerWorkItem: (item) => set({ githubTaskDrawerWorkItem: item }),
    closeTaskPage: () =>
      set((state) => {
        // Leaving Tasks must rewind its parked history entry or Back/Forward does nothing; retain index zero if alone.
        const currentEntry = state.worktreeNavHistory[state.worktreeNavHistoryIndex]
        let nextHistoryIndex = state.worktreeNavHistoryIndex
        if (
          currentEntry === 'tasks' ||
          (typeof currentEntry === 'object' && currentEntry.kind === 'task-detail')
        ) {
          const prev = findPrevLiveNonTaskStackHistoryIndex(state)
          if (prev !== null) {
            nextHistoryIndex = prev
          } else if (typeof currentEntry === 'object' && state.worktreeNavHistory[0] === 'tasks') {
            nextHistoryIndex = 0
          }
        }
        return {
          activeView: state.previousViewBeforeTasks,
          taskPageData: {},
          githubTaskDrawerWorkItem: null,
          worktreeNavHistoryIndex: nextHistoryIndex
        }
      })
  }
}
