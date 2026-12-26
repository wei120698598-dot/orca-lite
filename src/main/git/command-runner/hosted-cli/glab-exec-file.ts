import type { GitExecOptions } from '../git-exec-options'
export type GlabExecOptions = Omit<GitExecOptions, 'cwd'> & {
  cwd?: string
  wslDistro?: string
  idempotent?: boolean
  allowDefaultWslFallback?: boolean
}

export async function glabExecFileAsync(
  _args: string[],
  _options: GlabExecOptions = {}
): Promise<{ stdout: string; stderr: string; stdoutTruncated?: boolean }> {
  throw new Error('Unsupported review provider')
}
