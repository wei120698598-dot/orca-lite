/* oxlint-disable typescript/no-explicit-any */
/* Neutral compatibility surface for removed GitHub/GitLab renderer APIs. */
type Any = any // eslint-disable-line @typescript-eslint/no-explicit-any

const noop = (..._args: Any[]): Promise<Any> => Promise.resolve(null)
const unsubscribe =
  (..._args: Any[]): (() => void) =>
  () => {}

export const githubCompatApi: Any = new Proxy(
  {},
  {
    get(_target, property) {
      if (typeof property !== 'string') {
        return undefined
      }
      if (property.startsWith('on') || property.startsWith('subscribe')) {
        return unsubscribe
      }
      return noop
    }
  }
)
export const gitHubSlugApiForTarget = (..._args: Any[]): Any => ({
  listWorkItems: async () => ({ items: [] }),
  workItemByPath: async () => null,
  listLabels: async () => [],
  listAssignableUsers: async () => []
})
export const resolveRepositoryUpstreamLive = async (..._args: Any[]): Promise<Any> => null
export const withGitHubCheckDetailsTimeout = async (work: Any): Promise<Any> =>
  typeof work === 'function' ? work(undefined) : work
