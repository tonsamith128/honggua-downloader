# Upstream audit — initial findings

Audit date: 2027-01-01

## Repositories reviewed

| Project | Observed version | License | Role |
|---|---:|---|---|
| [zhenyong97/hongguo-downloader](https://github.com/zhenyong97/hongguo-downloader) | 1.1.0 | GPL-3.0 | Smaller Electron + React baseline; Windows packaging |
| [jackotom/hongguo-drama](https://github.com/jackotom/hongguo-drama) | 10.7.6 | GPL-3.0 | Expanded continuation with Windows, macOS, Linux and Docker workflows |

Both projects use Electron, React, Vite and a Node.js native layer. The second project identifies the first project as an upstream base and records additional upstream components in its NOTICE and third-party notices. The second project is therefore not an independent clean-room implementation.

## Reusable product capabilities identified

The first project contains UI modules for browsing, drama search/download, playback, download management and settings. Its README and component structure indicate category/genre browsing, episode selection, batch downloads, queue concurrency, playback, resume state, FFmpeg merging, storage cleanup and proxy configuration.

The second project expands the product with multi-platform packaging, additional discovery and source modules, player/history features, language support, diagnostics, Docker/server components and extensive automated tests.

## Important compatibility differences

- Electron versions differ materially: 28.x in the first project and 44.x in the second.
- The second project has a substantially larger dependency and native-module surface.
- The second project's package scripts and build configuration already describe Windows x64, macOS arm64/x64 and Linux x64 targets.
- The second project's NOTICE documents further upstream origins for selected modules. Those notices must be retained if corresponding files are reused.
- FFmpeg builds have separate license and notice materials. They must not be replaced with a generic FFmpeg notice.

## Integration decision

Use the first project's comparatively compact React page organization as a UI reference, and use the second project's newer cross-platform packaging and test practices as architectural references. Do not blindly merge entire repositories or overwrite one project's files with the other's.

Before importing a source file, record:
1. its exact origin repository and revision;
2. its file-level copyright/license notices;
3. any additional upstream origin named by its NOTICE;
4. runtime and dependency requirements;
5. whether it can be separated from account/session, signing, protected-media or other restricted workflows.

## Exclusions and safety boundaries

The first repository contains a separate directory named `红果视频刷访问量` with device automation and traffic-manipulation scripts. It is not part of the downloader UI or normal download workflow and is excluded from this project.

Honggua Downloader will not implement fake views, traffic inflation, ad/reward manipulation, unauthorized account/session impersonation, signature bypass, or circumvention of access controls/DRM. It will use documented or publicly accessible source interfaces and media URLs only where the user is authorized and provider terms permit the operation. Locked, paid, unavailable or protected episodes must remain unavailable rather than being unlocked or bypassed.

## Next audit tasks

- [ ] Capture exact upstream commit SHAs and source snapshots before importing code.
- [ ] Review the complete NOTICE and THIRD-PARTY-NOTICES files for both repositories.
- [ ] Build a per-file import manifest for UI, native services and tests.
- [ ] Inventory dependencies and identify platform-specific native modules.
- [ ] Review all media-source adapters for access-control, account and licensing boundaries.
- [ ] Select a minimal, testable subset for the first desktop milestone.
