# Vaaradhi downloads

Vaaradhi is a macOS database client for Postgres, MySQL, MongoDB and Redis.
This repository only holds release builds; see [Releases](../../releases).

## Install

```bash
brew tap iamgpavan/vaaradhi    # once
brew trust iamgpavan/vaaradhi  # once: Homebrew asks you to trust third-party taps
brew install vaaradhi
```

Or download `Vaaradhi_<version>_universal.dmg` from the latest release and drag
Vaaradhi to Applications. macOS 12 or later, Apple Silicon or Intel.

## Beta builds are not notarised yet

macOS blocks the first launch of a build that isn't notarised. Homebrew clears this
for you. For a manual download, first check the file against `SHA256SUMS` from the
same release:

```bash
cd ~/Downloads && shasum -a 256 -c SHA256SUMS --ignore-missing
```

then open **System Settings → Privacy & Security → Open Anyway**, or run
`xattr -dr com.apple.quarantine /Applications/Vaaradhi.app`.

Only install builds from this repository.
