# Pomodoro

A neobrutalist Pomodoro timer for macOS, with Pom the chibi. Built with Electron, React and TypeScript (electron-vite).

## Develop

```bash
npm install
npm run dev        # run the app with hot reload
npm run typecheck
npm test
npm run lint
npm run build      # typecheck and bundle
npm run build:mac  # package a .dmg (run this on a Mac)
```

## Layout

- `src/main`: Electron main process: windows, menu bar tray and popover, the timer (`timer.ts`, based on an end timestamp so it never drifts), saved sessions and settings. The timer lives here so it keeps counting when the window is hidden.
- `src/shared`: types shared by the main process, preload and UI.
- `src/preload`: the bridge between main and renderer.
- `src/renderer`: the React UI (timer, settings, session-over screen, menu bar popover and Pom). Design tokens are in `src/renderer/src/assets/tokens.css`.
- `tests`: unit tests for the timer, sessions and settings (`npm test`).
- `resources`: app and tray icons.

## Notes

- Closing the window hides it; the app keeps running in the menu bar. Quit from the tray menu or with Cmd+Q.
- Gabarito is bundled through `@fontsource/gabarito`, so the app works offline.
- Finished focus sessions are saved to `sessions.json` and settings to `settings.json` in the app's user data folder, so streaks can be added later from the history.
- Left-click the menu bar icon for the popover, right-click for the menu.
