# Privacy

Download Shutdown Guard does not include advertising, analytics, or maintainer-operated telemetry.

## Data stored locally

The application monitors local download folders, selected processes, Steam manifests, installer activity, and user-configured qBittorrent or Transmission endpoints. Settings, watched items, logs, theme preferences, and optional endpoint credentials are stored locally in Electron's application-data directory.

Endpoint credentials are application settings on the user's computer. Users should prefer loopback or trusted-LAN endpoints and protect access to their Windows account.

## Network connections

- User-configured qBittorrent and Transmission endpoints are queried to determine download status.
- The public GitHub Releases API for `SyroxXploits/Download-Shutdown-Guard` is used for update checks and release downloads.
- Project links may be opened in the user's default browser.

The maintainer does not receive download names, local paths, process lists, endpoint credentials, or shutdown history unless the user deliberately includes them in a report.

## User control

Monitoring sources can be disabled in Settings. Users can remove stored settings by deleting the application's local data directory. Third-party services are governed by their own privacy policies.
