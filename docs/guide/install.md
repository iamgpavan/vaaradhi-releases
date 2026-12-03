# Install

## Requirements

- macOS 12 Monterey or later. The build is universal, so it runs on Apple Silicon and Intel.

## With Homebrew

```bash
brew tap iamgpavan/vaaradhi    # once
brew trust iamgpavan/vaaradhi  # once: Homebrew asks you to trust third-party taps
brew install vaaradhi
brew upgrade vaaradhi          # later, for updates
```

## By hand

1. Download `Vaaradhi_<version>_universal.dmg` from the
   [latest release](https://github.com/iamgpavan/vaaradhi-releases/releases).
2. Open the `.dmg` and drag **Vaaradhi** to **Applications**.
3. Launch it from Applications.

## Verify the download

Download `SHA256SUMS` from the same release, then:

```bash
cd ~/Downloads && shasum -a 256 -c SHA256SUMS --ignore-missing
```

Only install builds from [iamgpavan/vaaradhi-releases](https://github.com/iamgpavan/vaaradhi-releases).

## First launch of a beta build

Beta builds aren't notarised with an Apple Developer ID yet, so macOS Gatekeeper blocks
the first launch ("Vaaradhi can't be opened because Apple cannot check it…").

Homebrew clears this for you. For a manual download, after verifying the checksum:

- **System Settings:** try to open Vaaradhi once, then go to **Privacy & Security** → **Open Anyway**.
  (macOS 15 removed the right-click → Open shortcut.)
- **Or Terminal:** `xattr -dr com.apple.quarantine /Applications/Vaaradhi.app`
