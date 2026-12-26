export type TaskProvider = 'github' | 'gitlab' | 'linear' | 'jira'

export const TASK_PROVIDERS: readonly TaskProvider[] = []

const TASK_PROVIDER_SET = new Set<TaskProvider>(TASK_PROVIDERS)

export function isTaskProvider(value: unknown): value is TaskProvider {
  return TASK_PROVIDER_SET.has(value as TaskProvider)
}

export function normalizeTaskProviderSettings(value: {
  visibleTaskProviders: unknown
  defaultTaskSource: unknown
}): { visibleTaskProviders: TaskProvider[]; defaultTaskSource: TaskProvider } {
  return {
    visibleTaskProviders: [],
    defaultTaskSource: value.defaultTaskSource === 'gitlab' ? 'gitlab' : 'github'
  }
}

export function normalizeVisibleTaskProviders(_value: unknown): TaskProvider[] {
  return []
}

export type TaskProviderAvailability = {
  gitlabInstalled: boolean
  linearConnected: boolean
}

export function filterAvailableTaskProviders(
  _visibleProviders: readonly TaskProvider[],
  _availability: TaskProviderAvailability
): TaskProvider[] {
  return []
}

export function restoreAvailableDefaultTaskProvider(
  _visibleProviders: readonly TaskProvider[],
  _availability: TaskProviderAvailability,
  _preferredProvider: unknown
): TaskProvider[] {
  return []
}

export function resolveVisibleTaskProvider(
  preferred: TaskProvider | null | undefined,
  visibleProviders: readonly TaskProvider[]
): TaskProvider {
  return preferred ?? visibleProviders[0] ?? 'github'
}
