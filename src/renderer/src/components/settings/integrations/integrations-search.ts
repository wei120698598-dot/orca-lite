import { createLocalizedCatalog } from '@/i18n/localized-catalog'

// Provider rows carry these ids so search results can scroll to and highlight them.
export const INTEGRATION_SETTING_TARGET_IDS = {
  github: 'integrations-github',
  gitlab: 'integrations-gitlab',
  bitbucket: 'integrations-bitbucket',
  azuredevops: 'integrations-azure-devops',
  gitea: 'integrations-gitea',
  jira: 'integrations-jira',
  linear: 'integrations-linear'
} as const

export const getIntegrationsPaneSearchEntries = createLocalizedCatalog(() => [])
