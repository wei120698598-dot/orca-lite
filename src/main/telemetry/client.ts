import type { EventName, EventProps } from '../../shared/telemetry/telemetry-event-classification'
import type { GlobalSettings } from '../../shared/settings/global-settings-types'

// oxlint-disable-next-line typescript/no-explicit-any -- Keep no-op stub compatible with all upstream telemetry callers.
export type InitTelemetryOptions = any

// Keep shared feature callers independent of analytics. All functions are no-ops in orca-lite.
export const isTelemetryInitialized = (): boolean => true
export const isTelemetryEnabled = (): boolean => false
export const isRoutineCleanupFilteringActive = (): boolean => false
export const telemetrySettings = (): GlobalSettings['telemetry'] | undefined => undefined
export const onTelemetryAvailable = (_listener: (fn: () => void) => void) => () => {}
export const initTelemetry = async (
  _store?: unknown,
  _schedule?: (start: () => void) => void,
  _opts?: InitTelemetryOptions
): Promise<void> => {}
export const setOptIn = async (_optIn?: unknown, _s?: unknown): Promise<void> => {}
export const setMainTelemetryForwarder = (
  _forwarder?: ((name: string, props: Record<string, unknown>) => void) | null
): void => {}
export const _setStoreForTests = (..._args: unknown[]): void => {}
export const trackAppOpenedOnce = (..._args: unknown[]): boolean => false
export const trackAndConfirm = async (..._args: unknown[]): Promise<boolean> => false
export const appOpenedEventIdForLaunch = (..._args: unknown[]): string | null => null
export const startOwnedSidebarChoices = (..._args: unknown[]): void => {}
export const trackAgentStarted = (
  ..._args: unknown[]
): 'tracked' | 'daily_suppressed' | 'skipped' => 'skipped'
export const persistBannerAcknowledgeWithoutEmitting = (..._args: unknown[]): void => {}
export const trackLegacyJournalRetirement = (
  ..._args: unknown[]
): 'tracked' | 'routine_skipped' | 'skipped' => 'skipped'
export const recordDailyFeatureInteraction = (..._args: unknown[]): void => {}
export function track<N extends EventName>(_name: N, _props: EventProps<N>): boolean {
  return false
}
export async function shutdownTelemetry(): Promise<void> {}
