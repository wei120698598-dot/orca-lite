import type { GitLabPagedResult, GitLabWorkItem } from '../../../../../shared/gitlab/gitlab-types'
import type { TaskSourceContext } from '../../../../../shared/work-items/task-source-context'

type GitLabSourceLookupArgs = {
  repoPath: string
  repoId: string
  sourceContext?: TaskSourceContext | null
}

type GitLabWorkItemByPathLookupArgs = GitLabSourceLookupArgs & {
  host: string
  path: string
  iid: number
  type: 'issue' | 'mr'
}

type GitLabWorkItemListLookupArgs = GitLabSourceLookupArgs & {
  wakeWslDistro?: boolean
  state?: 'opened' | 'merged' | 'closed' | 'all'
  page?: number
  perPage?: number
  query?: string
}

function withRendererRepoId(item: Omit<GitLabWorkItem, 'repoId'> | GitLabWorkItem, repoId: string) {
  return { ...item, repoId } as GitLabWorkItem
}

export async function lookupGitLabWorkItemByPathForSource(
  args: GitLabWorkItemByPathLookupArgs
): Promise<GitLabWorkItem | null> {
  const item = null
  return item ? withRendererRepoId(item, args.repoId) : null
}

export async function listGitLabWorkItemsForSource(
  args: GitLabWorkItemListLookupArgs
): Promise<GitLabPagedResult<GitLabWorkItem>> {
  const result: GitLabPagedResult<GitLabWorkItem> = {
    items: [],
    page: 1,
    perPage: 0,
    totalCount: 0,
    totalPages: 0
  }
  return {
    ...result,
    items: result.items.map((item) => withRendererRepoId(item, args.repoId))
  }
}
