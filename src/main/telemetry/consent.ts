import type { GlobalSettings } from '../../shared/settings/global-settings-types'
import type { TelemetryConsentState } from '../../shared/telemetry/telemetry-consent-types'
export type ConsentState = TelemetryConsentState
export function resolveTelemetryDisableEnv(): ConsentState {
  return { effective: 'disabled', reason: 'orca_disabled' }
}
export function resolveConsent(_settings: Pick<GlobalSettings, 'telemetry'>): ConsentState {
  return resolveTelemetryDisableEnv()
}
