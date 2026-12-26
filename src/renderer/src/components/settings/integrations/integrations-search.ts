import { translate } from '@/i18n/i18n'
import { searchKeywords } from '../search/settings-search-keywords'
import { createLocalizedCatalog } from '@/i18n/localized-catalog'
import {
  JIRA_INTEGRATION_SECTION_ID,
  LINEAR_INTEGRATION_SECTION_ID
} from '../../integrations/task-trackers/task-provider-integration-section-ids'

// Provider rows carry these ids so search results can scroll to and highlight them.
export const INTEGRATION_SETTING_TARGET_IDS = {
  github: 'integrations-github',
  gitlab: 'integrations-gitlab',
  bitbucket: 'integrations-bitbucket',
  azuredevops: 'integrations-azure-devops',
  gitea: 'integrations-gitea',
  jira: JIRA_INTEGRATION_SECTION_ID,
  linear: LINEAR_INTEGRATION_SECTION_ID
} as const

export const getIntegrationsPaneSearchEntries = createLocalizedCatalog(() => [
  {
    targetSectionId: INTEGRATION_SETTING_TARGET_IDS.bitbucket,
    title: translate(
      'auto.components.settings.integrations.search.9e238582e8',
      'Bitbucket integration'
    ),
    description: translate(
      'auto.components.settings.integrations.search.760e2446e0',
      'Bitbucket Cloud authentication with a saved API token or environment variables.'
    ),
    keywords: searchKeywords([
      ['auto.components.settings.integrations.search.50d20817f7', 'bitbucket'],
      ['auto.components.settings.integrations.search.c450244ad7', 'integration'],
      ['auto.components.settings.integrations.search.8c568d761c', 'pull request'],
      ['auto.components.settings.integrations.search.2ec2bd328c', 'api token'],
      ['auto.components.settings.integrations.search.3c3d3d8ffa', 'connect'],
      ['auto.components.settings.integrations.search.a626990bd2', 'disconnect'],
      ['auto.components.settings.integrations.search.20540996ef', 'credentials'],
      ['auto.components.settings.integrations.search.af5ae87847', 'access token']
    ])
  },
  {
    targetSectionId: INTEGRATION_SETTING_TARGET_IDS.azuredevops,
    title: translate(
      'auto.components.settings.integrations.search.b3efe7ab71',
      'Azure DevOps integration'
    ),
    description: translate(
      'auto.components.settings.integrations.search.7b1f3984bb',
      'Azure DevOps Repos authentication via token environment variables.'
    ),
    keywords: searchKeywords([
      ['auto.components.settings.integrations.search.b38b5d27f1', 'azure devops'],
      ['auto.components.settings.integrations.search.ed63380247', 'azure repos'],
      ['auto.components.settings.integrations.search.03a7b275be', 'ado'],
      ['auto.components.settings.integrations.search.c450244ad7', 'integration'],
      ['auto.components.settings.integrations.search.8c568d761c', 'pull request'],
      ['auto.components.settings.integrations.search.2ec2bd328c', 'api token']
    ])
  },
  {
    targetSectionId: INTEGRATION_SETTING_TARGET_IDS.gitea,
    title: translate(
      'auto.components.settings.integrations.search.86a08aa60c',
      'Gitea integration'
    ),
    description: translate(
      'auto.components.settings.integrations.search.d0d019dc29',
      'Gitea authentication via API token environment variables.'
    ),
    keywords: searchKeywords([
      ['auto.components.settings.integrations.search.129fc59aa8', 'gitea'],
      ['auto.components.settings.integrations.search.33180e8c10', 'self-hosted'],
      ['auto.components.settings.integrations.search.c450244ad7', 'integration'],
      ['auto.components.settings.integrations.search.8c568d761c', 'pull request'],
      ['auto.components.settings.integrations.search.2ec2bd328c', 'api token']
    ])
  }
])
