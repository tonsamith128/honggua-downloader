# Architecture plan

## Goals

- Keep one React UI and shared domain model across desktop and online deployments.
- Isolate platform-specific operations behind capability-based adapters.
- Support English and Khmer from the first user-facing release.
- Keep source adapters independent so unsupported providers can be disabled without breaking the application.
- Preserve attribution and reproducible dependency/license inventories.

## Proposed workspace

```text
apps/
  desktop/             Electron main/preload and desktop packaging
  web/                 Browser application
  server/              Online job API and worker
packages/
  ui/                  Shared React components and design tokens
  domain/              Drama, episode, task and settings types
  sources/             Approved public/provider source adapters
  download-engine/     Queue, retries, progress and cancellation
  media/               FFmpeg adapter and media metadata
  i18n/                English and Khmer dictionaries
docs/
  UPSTREAM_AUDIT.md
  ARCHITECTURE.md
```

## Runtime boundaries

### Shared domain

- Drama and episode metadata
- Search and browse result models
- Download task state machine
- Filename-template validation
- Settings schema and migrations
- Localization keys

### Desktop adapter

- User-selected download directories
- Native filesystem operations
- Desktop notifications
- FFmpeg process management
- Persistent task and playback state

### Online adapter

- Authenticated API requests
- Server-side job queue and workers
- Object storage and expiring download links
- Per-user quotas, concurrency limits and cleanup
- No direct access to a user's local filesystem

## Source adapter contract

Each provider adapter should expose only supported operations such as search, browse, drama details, episode metadata and authorized media URL resolution. Adapters must enforce URL allowlists, redirect limits, timeouts, cancellation and response-size limits. They must not expose credentials or signed media URLs to renderer logs or telemetry.

A provider response that indicates locked, paid, protected or unavailable content must be represented as unavailable. Do not add bypasses for authentication, signatures, DRM or provider restrictions.

## Download task lifecycle

```text
queued -> resolving -> downloading -> verifying -> completed
   |          |             |             |
   +----------+-------------+-------------+-> failed
   +------------------------------------------> cancelled
```

Every transition is persisted. Retries must be bounded, cancellation must propagate to network and child-process operations, and final files should be written atomically after validation.

## Settings baseline

- Download directory (desktop only)
- Filename template
- Maximum concurrent tasks
- Proxy mode and endpoint
- Language (English / Khmer)
- Theme (system / light / dark)
- Media merge and compatibility preferences
- Cache limits and cleanup behavior
- Playback resume preference
- Online account and storage quota (web only)

Secrets such as proxy passwords or provider credentials must use platform-appropriate secure storage and must never be committed to the repository.

## Delivery sequence

1. Complete source/license audit and dependency inventory.
2. Establish desktop shell, navigation, localization and persistent settings.
3. Add provider adapters one at a time with fixtures and contract tests.
4. Add queue, safe downloads and file verification.
5. Add player, playback resume and FFmpeg merge adapter.
6. Package Windows and macOS; run CI on each target.
7. Add online API, worker and storage after desktop domain contracts stabilize.
