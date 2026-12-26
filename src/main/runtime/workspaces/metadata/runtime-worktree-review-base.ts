import type { Repo } from '../../../../shared/repository/repo-types'
import type { RuntimeStore } from '../../construction/runtime-store-contract'

export type RuntimeWorktreeReviewBaseHost = {
  getStore(): RuntimeStore | null
  resolveRepoSelector(selector: string): Promise<Repo>
}

export class RuntimeWorktreeReviewBase {
  constructor(_host: RuntimeWorktreeReviewBaseHost) {}

  resolveForPullRequest(_args: unknown): Promise<{ error: string }> {
    return Promise.resolve({ error: 'GitHub is not supported in Orca Lite' })
  }
}
