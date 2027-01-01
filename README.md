# Honggua Downloader

**Honggua Drama Downloader** is a cross-platform desktop application for discovering, managing, playing, and downloading drama episodes from supported sources.

- **Author:** Ton Samith
- **Website:** https://tonsamith.com
- **Version:** 0.0.1
- **Languages:** English and Khmer
- **Initial platforms:** Windows and macOS
- **Planned platform:** Online web application

> This repository is the clean project foundation. The upstream applications are being evaluated for compatible components; this initial commit does not yet contain their downloader implementations.

## Project direction

Honggua Downloader will combine compatible capabilities from:

- [zhenyong97/hongguo-downloader](https://github.com/zhenyong97/hongguo-downloader)
- [jackotom/hongguo-drama](https://github.com/jackotom/hongguo-drama)

The goal is to preserve useful source browsing, search, drama details, episode selection, batch downloads, download queue management, playback, resume progress, media merging, storage management, and configuration options while consolidating them behind a consistent interface.

## Planned application areas

1. Home / Dashboard
2. Browse categories and genres
3. Search dramas
4. Drama details and episode selection
5. Download queue and task manager
6. Built-in video player and playback history
7. Episode management and media merging
8. Storage manager
9. Settings
10. English / Khmer localization
11. About, licenses, and update information

## Settings to support

- Download directory and filename templates
- Concurrent download limit
- Proxy configuration and connection testing
- Playback compatibility options
- Cache and temporary-file management
- Resume and playback-history behavior
- Language and theme
- Update preferences

## Technical approach

The first milestone targets Windows and macOS using a shared UI and a reusable downloader core. Platform-specific file access, process management, and FFmpeg integration will be isolated behind an adapter layer.

The online edition is planned as a separate deployment profile. Because browsers cannot safely perform unrestricted local filesystem operations, online downloads and media processing will require a server-side job service, storage policy, authentication, and resource limits. Desktop and online builds will share UI and domain logic where practical.

## Development status

**v0.0.1 — Desktop shell in progress**

- Electron + Vite + React desktop foundation
- Responsive navigation for Overview, Discover, Downloads, Library, and Settings
- English / Khmer interface toggle
- Local preference persistence for language, theme, download-folder text, and concurrency preference
- Secure Electron defaults: context isolation enabled, Node integration disabled, sandboxed renderer, and minimal preload bridge
- Windows and macOS packaging targets configured with electron-builder

The Discover, Downloads, and Library screens are intentionally marked as not connected until reviewed provider adapters and the download engine are implemented. No real drama catalog or media download is claimed in this milestone.

## Legal and source-use notice

This project is intended for lawful personal use and for content that users are authorized to access and download. Users are responsible for complying with applicable laws, copyright restrictions, and each content provider's terms. The project does not grant rights to any third-party content or service.

Upstream code and dependencies must retain their original copyright notices, license terms, and required attribution. See [NOTICE.md](NOTICE.md) and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md). Do not assume every component is covered by this repository's license; verify each dependency and upstream file before redistribution.

## License

This project is distributed under the GNU General Public License v3.0. See [LICENSE](LICENSE).
