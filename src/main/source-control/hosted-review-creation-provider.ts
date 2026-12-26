import type { ExecutionHostId } from '../../shared/execution-host/execution-host'
import type { HostedReviewProvider } from '../../shared/source-control/hosted-review/hosted-review-contracts'
import type { HostedReviewCreationProvider } from '../../shared/source-control/hosted-review/hosted-review-creation-providers'
import type { HostedReviewExecutionOptions } from './hosted-review-git-options'

export function reviewCopy(provider: HostedReviewProvider): {
  shortLabel: 'PR' | 'MR'
  reviewLabel: 'pull request' | 'merge request'
  providerName: string
  authInstruction: string
} {
  if (provider === 'gitlab') {
    return {
      shortLabel: 'MR',
      reviewLabel: 'merge request',
      providerName: 'GitLab',
      authInstruction: 'Run glab auth login'
    }
  }
  if (provider === 'azure-devops') {
    return {
      shortLabel: 'PR',
      reviewLabel: 'pull request',
      providerName: 'Azure DevOps',
      authInstruction: 'Set ORCA_AZURE_DEVOPS_TOKEN'
    }
  }
  if (provider === 'gitea') {
    return {
      shortLabel: 'PR',
      reviewLabel: 'pull request',
      providerName: 'Gitea',
      authInstruction:
        'Enter your Gitea server URL in Settings > Integrations and set ORCA_GITEA_TOKEN'
    }
  }
  if (provider === 'bitbucket') {
    return {
      shortLabel: 'PR',
      reviewLabel: 'pull request',
      providerName: 'Bitbucket',
      authInstruction: 'Connect Bitbucket in Settings > Integrations'
    }
  }
  return {
    shortLabel: 'PR',
    reviewLabel: 'pull request',
    providerName: 'GitHub',
    authInstruction: 'Run gh auth login'
  }
}

export async function isProviderAuthenticated(
  provider: HostedReviewCreationProvider,
  _repoPath: string,
  _executionHostId: ExecutionHostId,
  _options: HostedReviewExecutionOptions = {}
): Promise<boolean> {
  if (provider === 'azure-devops') {
    return (
      await import('../azure-devops/pull-request-creation')
    ).isAzureDevOpsReviewCreationAuthenticated()
  }
  if (provider === 'gitea') {
    return (await import('../gitea/pull-request-creation')).isGiteaReviewCreationAuthenticated()
  }
  if (provider === 'bitbucket') {
    // Bitbucket authentication must not fall through to GitHub login requirements.
    return (
      await import('../bitbucket/pull-request-creation')
    ).isBitbucketReviewCreationAuthenticated()
  }
  return false
}
