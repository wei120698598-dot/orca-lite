import { BOT_MCP_APPS, type BotMcpApp } from '../bots/connectors/bot-mcp-apps'

export type McpServerCatalogCategory = 'coding' | 'chat' | 'monitoring' | 'docs' | 'more'

export const MCP_SERVER_CATALOG_CATEGORIES: readonly McpServerCatalogCategory[] = [
  'coding',
  'chat',
  'monitoring',
  'docs',
  'more'
]

/** With `headers`, the server takes a token: Add opens Custom server prefilled instead of adding it. */
export type McpServerCatalogEntry = Omit<BotMcpApp, 'category' | 'composio'> & {
  category: McpServerCatalogCategory
  headers?: readonly { key: string; value: string }[]
}

// The bots' finer categories past the four named here (mail, sales, design) read as More.
const categoryOf = (category: BotMcpApp['category']): McpServerCatalogCategory =>
  MCP_SERVER_CATALOG_CATEGORIES.find((named) => named === category) ?? 'more'

function catalogEntry({ category, composio: _composio, ...app }: BotMcpApp): McpServerCatalogEntry {
  return { ...app, category: categoryOf(category) }
}

export const MCP_SERVER_CATALOG: readonly McpServerCatalogEntry[] = BOT_MCP_APPS.map(catalogEntry)
