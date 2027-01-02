import { isWebClientLocation } from '@/app-shell/platform/web-client-location'
import { useTranslate } from '@/i18n/use-translate'
import type { SettingsHostScope } from '@/runtime/hosts/selection/settings-host-scope'
import { SettingsHostBadge, settingsHostSentenceName } from '../host-scope/SettingsHostBadge'
import { useScopeServerName } from '../../provider-accounts/use-provider-host-scope'

/** Names the picked server beside the Integrations page heading. */
export function IntegrationsHostBadge({
  hostScope
}: {
  hostScope: SettingsHostScope
}): React.JSX.Element | null {
  const t = useTranslate()
  const hostName = useScopeServerName(hostScope.target)
  if (hostScope.target.kind !== 'environment') {
    return null
  }
  return (
    <SettingsHostBadge
      hostName={hostName}
      lines={[
        t(
          'components.settings.integrations.hostBadgeShowing',
          'Showing integrations from {{value0}}.',
          { value0: settingsHostSentenceName(hostName, t) }
        ),
        // A web client has no sign-ins of its own to keep.
        ...(isWebClientLocation()
          ? []
          : [
              t(
                'components.settings.integrations.hostBadgeLocalUnchanged',
                'Sign-ins on this computer are unchanged.'
              )
            ])
      ]}
    />
  )
}

export function IntegrationsPane(_props: {
  /** The host the Settings Host menu names; the cards that follow it read and change that host. */
  hostScope: SettingsHostScope
}): React.JSX.Element {
  return <div className="space-y-10" />
}
