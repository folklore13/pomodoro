# Pomodoro

A neobrutalist Pomodoro timer for macOS, with Pom the chibi. Built with Electron, React and TypeScript (electron-vite).

## Develop

```bash
npm install
npm run dev        # run the app with hot reload
npm run typecheck
npm run lint
npm run build      # typecheck and bundle
npm run build:mac  # package a .dmg (run this on a Mac)
```

## Layout

- `src/main`: Electron main process (window, menu bar tray). The timer will live here so it keeps counting when the window is hidden.
- `src/preload`: the bridge between main and renderer.
- `src/renderer`: the React UI. Design tokens are in `src/renderer/src/assets/tokens.css`.
- `resources`: app and tray icons.

## Notes

- Closing the window hides it; the app keeps running in the menu bar. Quit from the tray menu or with Cmd+Q.
- Gabarito is bundled through `@fontsource/gabarito`, so the app works offline.
