import type { SettingsHostScope } from '@/runtime/hosts/selection/settings-host-scope'
import type { RuntimeClientTarget } from '../../../../../../shared/remote-runtime/host-catalog/runtime-client-target'

export function ConnectIntegrationsList(
  _props: {
    /** Provided by Settings > Setup guide so the list follows the page header's Host menu. */
    hostScope?: SettingsHostScope
    /** Seeds the Getting started Host menu when no page scope is passed. */
    defaultHost?: RuntimeClientTarget
  } = {}
): React.JSX.Element {
  return <div className="space-y-2.5" />
}
