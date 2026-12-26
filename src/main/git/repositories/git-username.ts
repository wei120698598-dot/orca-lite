import { gitExecFileAsync } from '../command-runner/git-exec-file'
import type { GitExecOptions } from '../command-runner/git-exec-options'
import { WslGitSkippedError } from '../command-runner/host-routing/local-git-runtime-route'
import type { OptionalStorePartsPick } from '../../persistence/loading-store/store-parts'
import type { Repo } from '../../../shared/repository/repo-types'
import { getBranchPrefixIssue } from '../../../shared/git/branches/branch-prefix'
import { createGitConfigSnapshotRunner } from '../../../shared/git/commands/git-config-snapshot-runner'

type GitUsernameRunner = ReturnType<typeof createGitConfigSnapshotRunner>

const EXPLICIT_USERNAME_CONFIG_KEYS = ['user.username'] as const

const LOCAL_GIT_READ_TIMEOUT_MS = 5000

export function normalizeGitUsername(value: string): string {
  const trimmed = value.trim()
  if (!trimmed) {
    return ''
  }

  const localPart = trimmed.includes('@') ? trimmed.split('@')[0] : trimmed
  return localPart.replace(/^\d+\+/, '')
}

/** Reject failed API JSON/multiline output before it can become a branch prefix. */
export function isPlausibleHostedLogin(value: string): boolean {
  // Preserve GitHub's length/separator limits while allowing the EMU _shortcode suffix.
  return (
    /^[A-Za-z0-9]$/.test(value) ||
    (/^[A-Za-z0-9][A-Za-z0-9_-]{0,37}[A-Za-z0-9]$/.test(value) && !value.includes('--'))
  )
}

// A login occupies one loose-ref filename; ASCII length equals the 255-byte filesystem limit.
const MAX_BRANCH_SAFE_LOGIN_LENGTH = 255

/** Configured logins accept provider-specific characters and lengths beyond GitHub's rules. */
export function isBranchSafeHostedLogin(value: string): boolean {
  if (value.length > MAX_BRANCH_SAFE_LOGIN_LENGTH) {
    return false
  }
  if (!/^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(value)) {
    return false
  }
  return getBranchPrefixIssue(value, process.platform) === null
}

function normalizeConfiguredLogin(value: string): string {
  const normalized = normalizeGitUsername(value)
  return normalized && isBranchSafeHostedLogin(normalized) ? normalized : ''
}

/** Unknown empty logins preserve persisted values; authoritative empty logins clear them. */
export type ResolvedGitUsername = {
  username: string
  authoritative: boolean
  /** A WSL Git call was refused (stopped or missing distro), so nothing was learned. */
  wslSkipped?: true
}

async function readGitStdout(runGit: GitUsernameRunner, args: string[]): Promise<string> {
  try {
    const { stdout } = await runGit(args)
    return stdout.trim()
  } catch {
    return ''
  }
}

export async function resolveLocalGitUsernameDetailed(
  repoPath: string,
  gitOptions: Pick<GitExecOptions, 'wslDistro' | 'admissionTier'> = {}
): Promise<ResolvedGitUsername> {
  let wslSkipped = false
  const runGit = createGitConfigSnapshotRunner((args) =>
    gitExecFileAsync(args, {
      ...gitOptions,
      cwd: repoPath,
      timeout: LOCAL_GIT_READ_TIMEOUT_MS
    }).catch((error: unknown) => {
      wslSkipped ||= error instanceof WslGitSkippedError
      throw error
    })
  )
  const resolved = await resolveGitUsernameWith(runGit)
  // Its reads swallow errors, so a refused call would otherwise pass as an authoritative empty.
  return wslSkipped ? { username: '', authoritative: false, wslSkipped: true } : resolved
}

async function resolveGitUsernameWith(runGit: GitUsernameRunner): Promise<ResolvedGitUsername> {
  for (const key of EXPLICIT_USERNAME_CONFIG_KEYS) {
    try {
      const { stdout } = await runGit(['config', '--get', key])
      const username = normalizeConfiguredLogin(stdout)
      if (username) {
        return { username, authoritative: true }
      }
    } catch {}
  }
  const authorName = (await readGitStdout(runGit, ['config', '--get', 'user.name'])).trim()
  if (isBranchSafeHostedLogin(authorName)) {
    return { username: authorName, authoritative: true }
  }
  return { username: '', authoritative: true }
}

/** An unknown login keeps the last saved one, so a slow gh does not drop the branch prefix. */
export async function resolveLocalGitUsername(
  repo: Pick<Repo, 'id' | 'path' | 'connectionId' | 'executionHostId' | 'gitUsername'>,
  store?: OptionalStorePartsPick<{ projects: 'setResolvedRepoGitUsername' }>
): Promise<string> {
  const { username, authoritative } = await resolveLocalGitUsernameDetailed(repo.path)
  if (authoritative && username) {
    store?.parts?.projects?.setResolvedRepoGitUsername?.(repo, username)
  }
  return username || (authoritative ? '' : (repo.gitUsername ?? ''))
}
