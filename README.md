# Download Shutdown Guard

A Windows desktop app that automatically shuts down, sleeps, hibernates, restarts, or signs out of your PC once the downloads and installations you choose to watch have finished.

Pick the tasks you care about, walk away, and let the machine power down on its own when the work is done.

<p align="center">
  <img src="resources/icon.png" alt="Download Shutdown Guard icon" width="96" height="96" />
</p>

<p align="center">
  <em>Built with Electron, React, TypeScript, and Tailwind CSS</em>
</p>

---

## Features

- **Manual watch list** — the app detects active downloads and installs, then waits only on the tasks you add. Nothing shuts down until you choose what to watch.
- **Multiple themes** — Dark, Black (OLED), White, Blue, and Dark Blue, switchable from Settings.
- **Bilingual UI** — English and French.
- **Smart cooldown** — waits a configurable number of seconds after watched tasks finish before the countdown starts, so a brief gap between files does not trigger an early shutdown.
- **Countdown popup** — cancel, snooze, or run the action immediately.
- **Anti-false-shutdown logic** — paused downloads and seeding-only torrents do not trigger a shutdown.
- **System tray** — runs in the background with a color-coded status icon. Tray Cancel and Snooze act on the current countdown.
- **Live dashboard** — progress, speeds, ETAs, and uptime.
- **Flexible actions** — Shut Down, Sign Out, Sleep, Hibernate, or Restart.
- **Auto-start with Windows**.
- **Update checker** — About compares the installed build with the latest GitHub release. Installed NSIS builds can download and apply updates in-app.

## Supported sources

| Source | Detection method |
|--------|------------------|
| Steam | Reads `.acf` manifests under each Steam library |
| qBittorrent | Web API (`/api/v2/torrents/info`), HTTP or HTTPS |
| µTorrent | Web UI (`/gui/`) |
| Transmission | RPC API (`/transmission/rpc`), HTTP or HTTPS |
| Chrome / Edge / Opera GX | Watches download folders for `.crdownload` files |
| Firefox | Watches download folders for `.part` files |
| Installers and updates | Running installers (`msiexec`, `setup.exe`, and similar), Windows Update activity, package managers (`winget`, `choco`, `pip`, `npm`), and EA / Ubisoft / Xbox / Microsoft Store launcher growth |
| Generic folders | Extra download folders from settings, scanned with the browser partial-file watcher |

## Requirements

- Windows 10 or 11
- Node.js 18 or newer
- npm 9 or newer

## Install

Download a Windows installer or portable build from the [GitHub releases](https://github.com/SyroxXploits/Download-Shutdown-Guard/releases) page, or run from source:

```bash
git clone https://github.com/SyroxXploits/Download-Shutdown-Guard.git
cd Download-Shutdown-Guard
npm install
```

## Run in development

```bash
npm run dev
```

## Type-check and build

```bash
npm run typecheck
npm run build
```

## Build a Windows release

```bash
npm run package:win
# Output lands in dist/
```

`build-release.bat` is the maintainer script that packages, tags, and publishes a GitHub release. It expects Git, Node.js, npm, and an authenticated GitHub CLI.

## Configuration

Settings live at `%AppData%\download-shutdown-guard\config.json` and can be edited from the in-app Settings screen.

### qBittorrent Web API

1. In qBittorrent, open **Tools > Options > Web UI**.
2. Enable the Web UI and note the port (usually `8080`).
3. Enter the URL and credentials in **Settings > Monitors**. HTTPS URLs are supported.

### µTorrent Web UI

Enable the Web UI in µTorrent, then enter the URL, username, and password in **Settings > Monitors**. The default URL is `http://localhost:8080`.

### Transmission RPC

RPC is enabled by default. If you changed the port or added authentication, update it under **Settings > Monitors**.

## Shutdown actions

| Action | Command |
|--------|---------|
| Shut Down | `shutdown /s /t 0` |
| Restart | `shutdown /r /t 0` |
| Sign Out | `shutdown /l` |
| Sleep | `rundll32.exe powrprof.dll,SetSuspendState 0,1,0` |
| Hibernate | `shutdown /h` |

## Project structure

```
src/
|-- main/                      # Electron main process
|   |-- index.ts               # App entry, window, and lifecycle
|   |-- monitors/              # Download detection engines
|   |   |-- index.ts           # Coordinator and phase state machine
|   |   |-- steam.ts           # Steam .acf parser
|   |   |-- qbittorrent.ts     # qBittorrent Web API client
|   |   |-- utorrent.ts        # µTorrent Web UI client
|   |   |-- transmission.ts    # Transmission RPC client
|   |   |-- browser.ts         # Partial-file watcher
|   |   |-- installer.ts       # Installer / Windows Update / launcher detection
|   |   `-- http.ts            # Shared HTTP(S) helper for torrent clients
|   |-- shutdown.ts            # Windows power commands
|   |-- tray.ts                # System tray icon
|   |-- ipc.ts                 # IPC handler registry
|   |-- store.ts               # Persistent settings (electron-store)
|   |-- autostart.ts           # Windows startup registration
|   |-- updater.ts             # electron-updater flow for installed builds
|   |-- updates.ts             # GitHub release checker
|   `-- logger.ts              # File-based logger with rotation
|-- preload/
|   `-- index.ts               # Secure contextBridge API surface
|-- renderer/
|   |-- index.html
|   `-- src/
|       |-- App.tsx
|       |-- components/
|       |   |-- Dashboard.tsx
|       |   |-- CountdownDialog.tsx
|       |   |-- Settings.tsx
|       |   |-- TitleBar.tsx
|       |   |-- UpdateDialog.tsx
|       |   |-- About.tsx
|       |   `-- Credits.tsx
|       |-- hooks/
|       `-- styles/globals.css
`-- shared/
    |-- types.ts
    `-- i18n.ts
```

## Themes

Themes are driven by CSS variables in `src/renderer/src/styles/globals.css` and exposed to Tailwind in `tailwind.config.js`. To add a theme, add a `[data-theme="..."]` block, then extend the `AppTheme` type and the Settings picker.

## Safety notes

- Save important work before enabling automatic shutdown.
- A watched download that becomes active again during cooldown or countdown cancels the pending action.
- Paused and seeding-only torrents never trigger a shutdown.
- Power commands are standard Windows commands.

## Credits

Created by [Syrox](https://github.com/SyroxXploits) — design, direction, and development.

Built in collaboration with [Claude](https://claude.com/claude-code) (Anthropic).

## License

Released under the [MIT License](LICENSE).
