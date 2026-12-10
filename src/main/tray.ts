import { Menu, Tray, nativeImage, type BrowserWindow } from 'electron'
import trayIcon from '../../resources/trayTemplate.png?asset'

export interface TrayControls {
  /** Text shown next to the icon in the menu bar. Empty string clears it. */
  setTitle: (text: string) => void
}

export function createTray(win: BrowserWindow, quit: () => void): TrayControls {
  const image = nativeImage.createFromPath(trayIcon)
  image.setTemplateImage(true)

  const tray = new Tray(image)
  tray.setToolTip('Pomodoro')

  const show = (): void => {
    win.show()
    win.focus()
  }

  tray.on('click', () => {
    if (win.isVisible() && win.isFocused()) win.hide()
    else show()
  })
  tray.setContextMenu(
    Menu.buildFromTemplate([
      { label: 'Open Pomodoro', click: show },
      { type: 'separator' },
      { label: 'Quit', accelerator: 'Cmd+Q', click: quit }
    ])
  )

  return {
    setTitle: (text) => tray.setTitle(text, { fontType: 'monospacedDigit' })
  }
}
