import type { LocalProjectGhExecOptions } from '../../workspaces/execution-host/project-runtime-git-options'
import type { StatsCollector } from '../../stats/collector'
import type { Repo } from '#shared/repository/repo-types'
import type { RuntimeStore } from '../construction/runtime-store-contract'
import type { RuntimeRepoSelector } from '../workspaces/catalog/runtime-repo-selector'
import { LazyRuntimeHostedReviewCommands } from './lazy-runtime-repository-review-commands'

type HostedReviewDependencies = ConstructorParameters<typeof LazyRuntimeHostedReviewCommands>[0]

export type RuntimeReviewCommandHost = {
  getStore: () => RuntimeStore | null
  resolveRepo: (selector: RuntimeRepoSelector) => Promise<Repo>
  getLocalGitArgs: (repo: Repo) => [] | [LocalProjectGhExecOptions]
  resolveTarget: HostedReviewDependencies['resolveTarget']
  getExecutionOptions: HostedReviewDependencies['getExecutionOptions']
  getStats: () => StatsCollector | null
}

/** The GitHub and GitLab commands this host serves: reviews, issues, projects and their comments. */
export class RuntimeReviewCommands {
  readonly hostedReviews: LazyRuntimeHostedReviewCommands

  constructor(host: RuntimeReviewCommandHost) {
    const { resolveTarget } = host
    this.hostedReviews = new LazyRuntimeHostedReviewCommands({
      resolveRepo: host.resolveRepo,
      resolveTarget,
      getExecutionOptions: host.getExecutionOptions,
      recordCreated: (repoId, number, url) => {
        const stats = host.getStats()
        if (!stats || stats.hasCountedPR(url)) {
          return
        }
        stats.record({
          type: 'pr_created',
          at: Date.now(),
          repoId,
          meta: { prNumber: number, prUrl: url }
        })
      }
    })
  }
}
