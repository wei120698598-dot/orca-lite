import type { EventName, EventProps } from '../../shared/telemetry/telemetry-event-classification'
import type { GlobalSettings } from '../../shared/settings/global-settings-types'

// Keep shared feature callers independent of analytics.
export const isTelemetryInitialized = (): boolean => true
export const isTelemetryEnabled = (): boolean => false
export const telemetrySettings = (): GlobalSettings['telemetry'] | undefined => undefined
export const onTelemetryAvailable = (_listener: () => void) => () => {}
export function track<N extends EventName>(_name: N, _props: EventProps<N>): boolean {
  return false
}
export async function shutdownTelemetry(): Promise<void> {}
