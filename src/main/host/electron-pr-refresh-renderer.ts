import { webContents } from 'electron'
import { sendToAllFullWindows } from '../window/app-window-routing'

export const electronPRRefreshRenderer = {
  isRendererOpen: (webContentsId: number) => {
    const contents = webContents.fromId(webContentsId)
    return contents !== undefined && !contents.isDestroyed()
  },
  sendToTrustedUI: (channel: string, payload: unknown) => {
    sendToAllFullWindows(channel, payload)
  }
}
