import type { Repo } from '../../../../shared/repository/repo-types'
import type { GitHubRepositoryIdentity } from '../../../../shared/github/repositories/repository-identity'
import type { HostedReviewExecutionOptions } from '../../../source-control/hosted-review-git-options'

export type RepoIdentityReadOptions = { wakeWslDistro?: boolean }

export function readRuntimeRepoIdentity(
  _kind: 'slug' | 'upstream',
  _repo: Repo,
  _deps: { getExecutionOptions: (repo: Repo) => HostedReviewExecutionOptions | undefined },
  _options: RepoIdentityReadOptions = {}
): Promise<GitHubRepositoryIdentity | null> {
  return Promise.resolve(null)
}
