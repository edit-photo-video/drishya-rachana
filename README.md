# Drishya Rachana

A local-first desktop application for turning selected photos and video clips into an editable, reference-guided short video. Media processing is intended to run on the user's computer.

## Status

The desktop workspace supports selecting local photos and videos, reordering them, removing them from the current edit, and setting in/out points for video clips. Selections and trim points are session-only; project persistence, transitions, analysis, enhancement, and export are not implemented yet.

## Tech stack

- Tauri 2 desktop shell
- React, TypeScript, and Vite frontend
- Rust local application backend
- Python media-analysis worker
- SQLite project metadata
- FFmpeg media processing

## Prerequisites

- macOS, Windows, or Linux (initial development currently targets macOS)
- Node.js 22 and npm
- Rust stable toolchain and platform-specific Tauri prerequisites
- Python 3.12+

See the [contribution guide](CONTRIBUTING.md) for setup and checks.

## Privacy direction

The application is designed for local processing. Do not add media uploads, analytics, or telemetry without an explicit product and privacy review. Never commit user media, credentials, signing keys, or model weights.

## Project documentation

- [Architecture](docs/architecture.md)
- [Development plan](docs/roadmap.md)
- [Security policy](SECURITY.md)

## License

Repository licensing has not been selected yet. Review `LICENSE` and third-party dependency/model licenses before redistributing this project or packaged binaries.
