import type { CmdJTaskSearchResult } from '../../cmd-j/task-search-results'

export type WorktreeJumpPaletteTaskSearch = {
  taskItems: { id: string; type: 'task'; result: CmdJTaskSearchResult }[]
  taskSearchLoading: boolean
  taskSearchPending: boolean
  taskSearchFailures: string[]
  taskSearchWslRefusals: string[]
  retryTaskSearch: () => void
}

const empty: WorktreeJumpPaletteTaskSearch = {
  taskItems: [],
  taskSearchLoading: false,
  taskSearchPending: false,
  taskSearchFailures: [],
  taskSearchWslRefusals: [],
  retryTaskSearch: () => {}
}

export function useWorktreeJumpPaletteTaskSearch(): WorktreeJumpPaletteTaskSearch {
  return empty
}
