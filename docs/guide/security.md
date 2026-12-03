# Security & privacy

Vaaradhi connects to databases that hold sensitive data, so security comes before features.

## Principles

1. **Secrets never touch disk in plain text.** Database passwords, SSH passwords and key
   passphrases are stored only in the macOS Keychain.
2. **Secrets are write-only from the UI.** Only the app's backend reads them, just before
   connecting.
3. **No telemetry.** The app makes no network calls except the connections you configure.
4. **Nothing sensitive is logged.** Queries, results, connection strings and secrets are
   never written to logs.
5. **Production is read-only.** Profiles tagged `prod` are forced read-only and close
   automatically after 15 minutes idle. On write-capable connections, destructive statements
   (`DROP`, `TRUNCATE`, `ALTER`, `GRANT` / `REVOKE`, `UPDATE` / `DELETE` without `WHERE`,
   Redis `FLUSHALL` / `FLUSHDB`) are refused until you confirm them.
6. **SSH host keys are verified.** Unknown or changed keys are rejected unless you trust them.
7. **Query history is encrypted at rest** (AES-256-GCM, key in the Keychain, 30-day
   retention). Production history is never written to disk.

## Where your data lives

| What | Where |
|---|---|
| Connection profiles (no secrets) | `~/Library/Application Support/com.vaaradhi.app/profiles.json` (0600) |
| Passwords, passphrases, history key | macOS Keychain, service `com.vaaradhi.app` |
| Query history and saved queries | `…/com.vaaradhi.app/history.enc`, `saved.enc` (AES-256-GCM) |
| Trusted SSH host keys | `…/com.vaaradhi.app/known_hosts.enc` (AES-256-GCM). `~/.ssh/known_hosts` is read, never written. |

## Reporting a vulnerability

Don't open a public issue. Report it privately through GitHub's **Report a vulnerability**
on the [Security tab](https://github.com/iamgpavan/vaaradhi-releases/security).
