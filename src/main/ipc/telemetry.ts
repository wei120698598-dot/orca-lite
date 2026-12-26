import { ipcMain } from 'electron'
import type { BrowserExtensionsBannerAssignmentReply } from '../../shared/browser/extensions/browser-extensions-banner'
import { isTrustedBrowserRenderer } from './browser/browser-renderer-trust'
import type { Store } from '../persistence/loading-store/store'
let storeRef: Store | null = null
let bannerInitializedStore: Store | null = null
export function registerTelemetryHandlers(store: Store): void {
  storeRef = store
  bannerInitializedStore = null
  ipcMain.handle(
    'telemetry:assignBrowserExtensionsBanner',
    async (event): Promise<BrowserExtensionsBannerAssignmentReply> => {
      if (!isTrustedBrowserRenderer(event.sender) || !storeRef) {
        return { status: 'not_ready' }
      }
      const { assignBrowserExtensionsBanner, initBrowserExtensionsBanner } =
        await import('../telemetry/browser-extensions-banner')
      if (bannerInitializedStore !== storeRef) {
        bannerInitializedStore = storeRef
        initBrowserExtensionsBanner(storeRef)
      }
      return assignBrowserExtensionsBanner()
    }
  )

  ipcMain.handle('telemetry:track', () => false)
  ipcMain.handle('telemetry:countOpen', () => {})
  ipcMain.handle('telemetry:setOptIn', () => {})
  ipcMain.handle('telemetry:getConsentState', () => ({
    effective: 'disabled',
    reason: 'orca_disabled'
  }))
  ipcMain.handle('telemetry:acknowledgeBanner', () => {})
}
