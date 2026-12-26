import { Button } from '@/components/ui/button'
import { useTranslate } from '@/i18n/use-translate'

/** Retries a host that gave no answer, in the card's action slot. */
export function RecheckButton({
  onClick
}: {
  /** Null when a retry cannot reach anything, such as a server that is no longer saved. */
  onClick: (() => void) | null
}): React.JSX.Element | null {
  const t = useTranslate()
  if (!onClick) {
    return null
  }
  return (
    <Button variant="outline" size="sm" onClick={onClick}>
      {t('auto.components.settings.cli.source.control.integration.cards.d5b3be8ecd', 'Re-check')}
    </Button>
  )
}
