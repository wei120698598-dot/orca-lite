import {
  botItemOpenWork,
  hasBotItemOpenWork,
  type BotItemOpenWork
} from '../../../shared/bots/items/bot-item-open-work'
import type { BotItemLinkView } from '../../../shared/bots/items/bot-items'
import { BotItemError } from './bot-item-error'
import type { BotItemRecord } from './bot-items-schema'

export type LivePrCheckResult = { state: string; url?: string | null }
export type LivePrRefresher = (ref: string) => Promise<LivePrCheckResult | null>
export type OptionalGitHubCacheStore = { getGitHubCache: () => unknown }

export function disposePrRefreshPool(): void {}

export async function fetchLiveBotItemPrState(
  _ref: string,
  _cacheStore?: OptionalGitHubCacheStore | null,
  _now: () => number = Date.now,
  _signal?: AbortSignal
): Promise<LivePrCheckResult | null> {
  return null
}

export async function inspectBotItemCloseGuard(
  viewLinks: readonly BotItemLinkView[],
  _refreshPr: LivePrRefresher,
  _now: () => number = Date.now,
  _signal?: AbortSignal
): Promise<{ freshLinks: BotItemLinkView[]; openWork: BotItemOpenWork }> {
  return { freshLinks: [...viewLinks], openWork: botItemOpenWork(viewLinks) }
}

export function assertBotItemCloseAllowed(
  item: Pick<BotItemRecord, 'number'>,
  to: 'done' | 'canceled',
  openWork: BotItemOpenWork
): void {
  if (!hasBotItemOpenWork(openWork)) {
    return
  }
  const blockers = [
    ...openWork.pullRequests.map((pr) => `- Open PR: ${pr.ref} (${pr.state}) ${pr.url}`),
    ...openWork.workers.map(
      (w) =>
        `- Live worker: dispatch:${w.latest ?? w.ref} (${w.title ? `${w.title} · ${w.state}` : w.state})`
    ),
    ...openWork.automations.map(
      (a) => `- Active wait: automation:${a.ref}${a.name ? ` (${a.name})` : ''}`
    )
  ]
  const guidance =
    to === 'done'
      ? "Wait for this work to finish, or pass `--force --reason '...'` if closing anyway is intentional (for example, a review-only audit on someone else's open PR)."
      : "Finish or stop this work first, or pass `--force` with `--reason '...'` if dropping it is intentional."
  throw new BotItemError(
    'item_has_open_work',
    [`Item ${item.number} still has open work attached:`, ...blockers, guidance].join('\n'),
    { openWork }
  )
}
