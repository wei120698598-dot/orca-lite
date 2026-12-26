import { useEffect } from 'react'
import { useShallow } from '@/store/shallow'
import { getLocalPreflightContext } from '@/runtime/hosts/preflight/local-preflight-context'
import { localPreflightContextKey } from '@/runtime/hosts/preflight/local-preflight-context-key'
import {
  getEnvironmentRuntimeIdentityKey,
  useEnvironmentRuntimeContextKey
} from '@/runtime/hosts/observations/provider-runtime-context'
import type { SettingsHostScope } from '@/runtime/hosts/selection/settings-host-scope'
import { useAppStore } from '@/store/index'
import { useAppStoreKey } from '@/store/use-app-store-keys'
import { appStoreActions } from '@/store/actions'

export function useIntegrationProviderStatusRefresh(
  _hostScope?: SettingsHostScope,
  reviewHostScope?: SettingsHostScope
): boolean {
  const environmentId = useAppStoreKey(
    'settings',
    (settings) => settings?.activeRuntimeEnvironmentId?.trim() || null
  )
  const preflightStatusChecked = useAppStoreKey('preflightStatusChecked')
  const preflightStatusContextKey = useAppStoreKey('preflightStatusContextKey')
  const refreshPreflightStatus = appStoreActions.refreshPreflightStatus
  const { expectedPreflightContextKey, storePreflightRuntimeKey } = useAppStore(
    useShallow((s) => {
      const context = getLocalPreflightContext(s)
      return {
        expectedPreflightContextKey: localPreflightContextKey(context),
        storePreflightRuntimeKey: context?.runtimeContextKey
      }
    })
  )
  const reviewTarget = reviewHostScope?.target
  const storeOwnsReviewTarget =
    reviewTarget?.kind === 'environment'
      ? storePreflightRuntimeKey?.startsWith(
          `${getEnvironmentRuntimeIdentityKey(reviewTarget.environmentId)}#`
        )
      : storePreflightRuntimeKey === undefined
  const usesStorePreflight =
    !reviewHostScope || (reviewHostScope.available && storeOwnsReviewTarget === true)
  const providerRuntimeContextKey = useEnvironmentRuntimeContextKey(environmentId)
  const preflightStatusCurrent = preflightStatusContextKey === expectedPreflightContextKey

  useEffect(() => {
    // Reopening re-asks only while a CLI is not signed in or Gitea was read too early, so an outside sign-in shows up and a ready card never re-probes.
    const status = useAppStore.getState().preflightStatus
    if (usesStorePreflight && status && status.gitea?.loginShellPending) {
      void refreshPreflightStatus()
    }
  }, [expectedPreflightContextKey, refreshPreflightStatus, usesStorePreflight])

  useEffect(() => {
    if (usesStorePreflight && (!preflightStatusCurrent || !preflightStatusChecked)) {
      void refreshPreflightStatus()
    }
  }, [
    usesStorePreflight,
    expectedPreflightContextKey,
    preflightStatusChecked,
    preflightStatusContextKey,
    preflightStatusCurrent,
    providerRuntimeContextKey,
    refreshPreflightStatus
  ])
  return usesStorePreflight
}
