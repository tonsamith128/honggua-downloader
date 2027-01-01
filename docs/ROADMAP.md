# Roadmap

## Milestone 0 — Foundation (v0.0.1)

- [x] Establish project identity and repository structure
- [x] Document planned capabilities and platform strategy
- [x] Establish GPL-3.0-only project licensing baseline
- [ ] Complete upstream file-by-file license and dependency audit

## Milestone 1 — Desktop baseline

- [ ] Inspect and select compatible UI and downloader components from both upstream projects
- [ ] Build the shared React application shell
- [ ] Add English and Khmer localization
- [ ] Implement source adapters and drama search/browse
- [ ] Implement episode selection and download queue
- [ ] Integrate playback and playback progress
- [ ] Add FFmpeg adapter and media merge workflow
- [ ] Add settings, proxy, storage, and cache management

## Milestone 2 — Platform packaging

- [ ] Windows installer, portable build, and ZIP
- [ ] macOS Apple Silicon and Intel builds
- [ ] Automated build and release workflows
- [ ] Smoke tests on clean Windows and macOS environments

## Milestone 3 — Online edition

- [ ] Define authenticated server API
- [ ] Implement server-side download and media-processing workers
- [ ] Add storage quotas, job limits, and cleanup policies
- [ ] Deploy web UI and API
- [ ] Add operational monitoring and security review

## Acceptance criteria

- Existing supported drama sources are retained only where access is lawful and technically compatible.
- Core workflows behave consistently across supported desktop platforms.
- Settings persist and are validated.
- English and Khmer are available throughout the UI.
- Third-party notices and source attribution are complete.
