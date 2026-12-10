import { Menu, Tray, nativeImage, type BrowserWindow } from 'electron'
import trayIcon from '../../resources/trayTemplate.png?asset'

let tray: Tray | null = null

export function createTray(win: BrowserWindow, quit: () => void): Tray {
  const image = nativeImage.createFromPath(trayIcon)
  image.setTemplateImage(true)

  tray = new Tray(image)
  tray.setToolTip('Pomodoro')

  const toggle = (): void => {
    if (win.isVisible() && win.isFocused()) win.hide()
    else {
      win.show()
      win.focus()
    }
  }

  tray.on('click', toggle)
  tray.setContextMenu(
    Menu.buildFromTemplate([
      { label: 'Open Pomodoro', click: () => (win.show(), win.focus()) },
      { type: 'separator' },
      { label: 'Quit', accelerator: 'Cmd+Q', click: quit }
    ])
  )
  return tray
}
