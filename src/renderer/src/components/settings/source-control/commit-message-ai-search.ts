import { translate } from '@/i18n/i18n'
import { createLocalizedCatalog } from '@/i18n/localized-catalog'
import type { SettingsSearchEntry } from '../search/settings-search'
import { searchKeywords } from '../search/settings-search-keywords'

export const getShowSourceControlAiActionsSearchEntry = createLocalizedCatalog(
  (): SettingsSearchEntry => ({
    title: translate(
      'auto.components.settings.commit.message.ai.search.24dbdfca78',
      'Show Source Control AI actions'
    ),
    description: translate(
      'auto.components.settings.commit.message.ai.search.0b946b2abe',
      'Adds action recipes for Source Control commit, pull request, branch-name, and fix actions.'
    ),
    keywords: searchKeywords([
      ['auto.components.settings.commit.message.ai.search.c33cb1b982', 'ai'],
      ['auto.components.settings.commit.message.ai.search.127d512e75', 'commit'],
      ['auto.components.settings.commit.message.ai.search.93e5210da8', 'message'],
      ['auto.components.settings.commit.message.ai.search.8e9cc598d7', 'generate'],
      ['auto.components.settings.commit.message.ai.search.3766941527', 'agent'],
      ['auto.components.settings.commit.message.ai.search.f121bec167', 'claude'],
      ['auto.components.settings.commit.message.ai.search.542e1a00a7', 'codex'],
      ['auto.components.settings.commit.message.ai.search.82109d627d', 'source control'],
      ['auto.components.settings.commit.message.ai.search.ee14a9e9f7', 'enabled']
    ])
  })
)

export const getActionRecipesSearchEntry = createLocalizedCatalog((): SettingsSearchEntry => ({
  title: translate(
    'auto.components.settings.commit.message.ai.search.3c4e5e5938',
    'Action recipes'
  ),
  description: translate(
    'auto.components.settings.commit.message.ai.search.18b6d38835',
    'Agent, CLI arguments, and command template used by each Source Control AI button.'
  ),
  keywords: searchKeywords([
    ['auto.components.settings.commit.message.ai.search.3766941527', 'agent'],
    ['auto.components.settings.commit.message.ai.search.0f29331fed', 'arguments'],
    ['auto.components.settings.commit.message.ai.search.61117e57f3', 'args'],
    ['auto.components.settings.commit.message.ai.search.57c851a68c', 'cli'],
    ['auto.components.settings.commit.message.ai.search.f4731b22bf', 'command'],
    ['auto.components.settings.commit.message.ai.search.8e0bcc5d99', 'model'],
    ['auto.components.settings.commit.message.ai.search.b7d50da4d8', 'template'],
    ['auto.components.settings.commit.message.ai.search.402f101af8', 'prompt'],
    ['auto.components.settings.commit.message.ai.search.37c65bbb44', 'fix'],
    ['auto.components.settings.commit.message.ai.search.c46e665f7e', 'checks'],
    ['auto.components.settings.commit.message.ai.search.53e8504fb2', 'ci'],
    ['auto.components.settings.commit.message.ai.search.d22a6459e4', 'conflicts'],
    ['auto.components.settings.commit.message.ai.search.127d512e75', 'commit'],
    ['auto.components.settings.commit.message.ai.search.110be48b81', 'pull request'],
    ['auto.components.settings.commit.message.ai.search.d32936bb2a', 'branch']
  ])
}))

export const getCommitMessageAiPaneSearchEntries = createLocalizedCatalog(
  (): SettingsSearchEntry[] => [
    getShowSourceControlAiActionsSearchEntry(),
    getActionRecipesSearchEntry()
  ]
)
