import { Menu, Tray, nativeImage, type Rectangle } from 'electron'
import trayIcon from '../../resources/trayTemplate.png?asset'

export interface TrayControls {
  /** Text shown next to the icon in the menu bar. Empty string clears it. */
  setTitle: (text: string) => void
  getBounds: () => Rectangle
}

interface TrayActions {
  onClick: () => void
  onOpen: () => void
  onSettings: () => void
  onQuit: () => void
}

export function createTray(actions: TrayActions): TrayControls {
  const image = nativeImage.createFromPath(trayIcon)
  image.setTemplateImage(true)

  const tray = new Tray(image)
  tray.setToolTip('Pomodoro')

  const menu = Menu.buildFromTemplate([
    { label: 'Open Pomodoro', click: actions.onOpen },
    { label: 'Settings', accelerator: 'Cmd+,', click: actions.onSettings },
    { type: 'separator' },
    { label: 'Quit', accelerator: 'Cmd+Q', click: actions.onQuit }
  ])

  tray.on('click', actions.onClick)
  tray.on('right-click', () => tray.popUpContextMenu(menu))

  return {
    setTitle: (text) => tray.setTitle(text, { fontType: 'monospacedDigit' }),
    getBounds: () => tray.getBounds()
  }
}
