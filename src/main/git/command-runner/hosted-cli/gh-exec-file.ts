import type { GitExecOptions } from '../git-exec-options'
import type { GhCaptureLifetimeHooks } from './gh-capture-lifetime'
export type GhExecOptions = Omit<GitExecOptions, 'cwd' | 'stdin'> & {
  stdin?: string | Uint8Array
  cwd?: string
  wslDistro?: string
  idempotent?: boolean
  // Pin API/repo shorthand to its host, including GHES, and scope rate-limit state there.
  host?: string
  /** Per-project account binding; the runner resolves and injects a child-only token. */
  ghAccount?: { host: string; user: string }
}

export async function ghExecFileAsync(
  _args: string[],
  _options: GhExecOptions = {},
  _lifetimeHooks?: GhCaptureLifetimeHooks
): Promise<{ stdout: string; stderr: string }> {
  const { stdout, stderr } = await ghExecFileWithScopeAsync(_args, _options, _lifetimeHooks)
  return { stdout, stderr }
}

/** Includes the successful runtime's breaker scope after any host/WSL fallback. */
export async function ghExecFileWithScopeAsync(
  _args: string[],
  _options: GhExecOptions = {},
  _lifetimeHooks?: GhCaptureLifetimeHooks
): Promise<{ stdout: string; stderr: string; rateLimitScope: string }> {
  throw new Error('Unsupported review provider')
}
