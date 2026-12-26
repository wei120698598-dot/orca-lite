import type { IpcHandleRegistrar } from '../../lazy-ipc-handle-group'
import type { WorktreeIpcContext } from '../worktree-ipc-context'

const UNSUPPORTED = { error: 'Hosted reviews are not supported in Orca Lite' }

export function registerReviewBaseHandlers(
  _context: WorktreeIpcContext,
  ipc: IpcHandleRegistrar
): void {
  ipc.handle('worktrees:resolvePrBase', async () => UNSUPPORTED)
  ipc.handle('worktrees:resolveMrBase', async () => UNSUPPORTED)
}
