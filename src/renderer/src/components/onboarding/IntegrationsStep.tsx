import { useState } from 'react'
import { LinearIcon } from '@/components/icons/LinearIcon'
import { Button } from '@/components/ui/button'
import { LinearApiKeyDialog } from '@/components/integrations/task-trackers/linear-api-key-dialog'
import { useAppStoreKey } from '@/store/use-app-store-keys'
import { IntegrationStatusPill } from '@/components/integrations/presentation/integration-status-pill'
import { cn } from '@/lib/class-names'
import { useTranslate } from '@/i18n/use-translate'
import { appStoreActions } from '@/store/actions'

export function LinearRow(props: { compact?: boolean } = {}): React.JSX.Element {
  const t = useTranslate()
  const { compact = false } = props
  const linearStatus = useAppStoreKey('linearStatus')
  const checkLinearConnection = appStoreActions.checkLinearConnection

  const [dialogOpen, setDialogOpen] = useState(false)

  const workspaceCount = linearStatus.workspaces?.length ?? (linearStatus.connected ? 1 : 0)

  return (
    <>
      <div className="rounded-xl border border-border bg-muted/20">
        <div className={cn(compact ? 'flex flex-col gap-3 p-4' : 'flex items-start gap-4 p-5')}>
          <div className={cn('flex items-start gap-3', compact ? '' : 'gap-4 flex-1 min-w-0')}>
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border bg-background text-foreground">
              <LinearIcon className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-[15px] font-semibold leading-tight text-foreground">
                  {t('auto.components.onboarding.IntegrationsStep.27743304b1', 'Linear')}
                </h3>
                {linearStatus.connected ? (
                  <IntegrationStatusPill tone="connected">
                    {t('auto.components.onboarding.IntegrationsStep.c91a5782f1', 'Connected')}
                  </IntegrationStatusPill>
                ) : null}
              </div>
              <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">
                {linearStatus.connected
                  ? workspaceCount === 1
                    ? t(
                        'auto.components.onboarding.IntegrationsStep.linearWorkspacesLinkedSingular',
                        '{{count}} workspace linked. Add another workspace or replace a restricted key any time.',
                        { count: workspaceCount }
                      )
                    : t(
                        'auto.components.onboarding.IntegrationsStep.linearWorkspacesLinkedPlural',
                        '{{count}} workspaces linked. Add another workspace or replace a restricted key any time.',
                        { count: workspaceCount }
                      )
                  : t(
                      'auto.components.onboarding.IntegrationsStep.4983ae7433',
                      'Add Linear access with a Personal API key. Full-access keys can show every team the key owner can access.'
                    )}
              </p>
            </div>
          </div>
          <div className={cn('flex items-center gap-2', compact ? 'flex-wrap' : 'shrink-0')}>
            {linearStatus.connected ? (
              <Button variant="outline" size="sm" onClick={() => setDialogOpen(true)}>
                {t(
                  'auto.components.onboarding.IntegrationsStep.dd9c186a8b',
                  'Add workspace access'
                )}
              </Button>
            ) : (
              <Button size="sm" onClick={() => setDialogOpen(true)}>
                {t('auto.components.onboarding.IntegrationsStep.04ef416712', 'Add Linear access')}
              </Button>
            )}
            {!linearStatus.connected ? (
              <Button variant="ghost" size="sm" onClick={() => void checkLinearConnection(true)}>
                {t('auto.components.onboarding.IntegrationsStep.80e3ce0bc9', 'Re-check')}
              </Button>
            ) : null}
          </div>
        </div>
      </div>

      <LinearApiKeyDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        overlayClassName="z-[110]"
        contentClassName="z-[120]"
        connectLabel={t(
          'auto.components.onboarding.IntegrationsStep.04ef416712',
          'Add Linear access'
        )}
      />
    </>
  )
}

export function IntegrationsStep(): React.JSX.Element {
  const t = useTranslate()

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="mt-4 rounded-xl border border-border bg-muted/10 px-5 py-4">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-[14px] font-medium text-foreground/70">
              {t('auto.components.onboarding.IntegrationsStep.3a3e360289', 'More task sources')}
            </span>
            <span className="text-[13px] leading-relaxed text-muted-foreground">
              {t(
                'auto.components.onboarding.IntegrationsStep.277f30eb34',
                'Bitbucket, Azure DevOps, Gitea, and Jira live in Settings > Integrations.'
              )}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
