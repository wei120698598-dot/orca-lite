import {
  BACKEND_CORE_IPC_INVOKE_CHANNELS,
  type BackendCoreIpcHostSendChannel
} from '../../shared/backend/backend-runtime-contract'
import type { IpcHandleRegistrar } from '../ipc/lazy-ipc-handle-group'
import type { Store } from '../persistence/loading-store/store'
import type { OrcaRuntimeService } from '../runtime/orca-runtime'
import { registerLazyBackendIpcGroup } from './backend-core-ipc-host'
import type { BackendExposedCoreServices } from './core-runtime'

const channelsByPrefix = (prefix: string) =>
  BACKEND_CORE_IPC_INVOKE_CHANNELS.filter((c) => c.startsWith(prefix))

export type RegisterBackendIntegrationIpcOptions = {
  registrar: IpcHandleRegistrar
  runtime: OrcaRuntimeService
  store: Store
  services: BackendExposedCoreServices
  hasLiveDesktopRenderer: () => boolean
  hasLiveSender: (senderId: number) => boolean
  hostSend: (
    senderId: number | null,
    channel: BackendCoreIpcHostSendChannel,
    args: unknown[]
  ) => void
}

export function registerBackendIntegrationIpcHandlers(
  opts: RegisterBackendIntegrationIpcOptions
): void {
  const { registrar, store, services } = opts

  // Populated boots poll PR status; its own group keeps it off the heavy lazy-workspace chunk.
  registerLazyBackendIpcGroup(registrar, ['hostedReview:forBranch'], async (ipc) => {
    const { registerHostedReviewForBranchHandler } =
      await import('../ipc/source-control/hosted-review-for-branch')
    registerHostedReviewForBranchHandler(store, services.stats, ipc)
  })
  const hostedReviewChannels = channelsByPrefix('hostedReview:').filter(
    (channel) => channel !== 'hostedReview:forBranch'
  )
  registerLazyBackendIpcGroup(registrar, hostedReviewChannels, async (ipc) => {
    const { registerHostedReviewHandlers } = await import('../ipc/source-control/hosted-review')
    registerHostedReviewHandlers(store, services.stats, ipc)
  })
  registerLazyBackendIpcGroup(registrar, channelsByPrefix('linkPreview:'), async (ipc) => {
    const { registerLinkPreviewHandlers } = await import('../ipc/link-preview')
    registerLinkPreviewHandlers(ipc)
  })
  registerLazyBackendIpcGroup(registrar, channelsByPrefix('bitbucket:'), async (ipc) => {
    const { registerBitbucketHandlers } = await import('../ipc/source-control/bitbucket')
    registerBitbucketHandlers(ipc)
  })
}
