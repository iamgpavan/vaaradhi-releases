---
layout: home

hero:
  name: Vaaradhi
  text: వారధి — a bridge to your databases
  tagline: A minimal, security-first desktop client for PostgreSQL, MySQL / MariaDB, SQLite, Redis and MongoDB, with built-in SSH tunnels.
  image:
    src: /logo.png
    alt: Vaaradhi
  actions:
    - theme: brand
      text: Install
      link: /guide/install
    - theme: alt
      text: Features
      link: /guide/features

features:
  - title: Credentials stay in the Keychain
    details: Passwords and SSH passphrases live only in the macOS Keychain, never on disk in plain text.
  - title: Production is read-only
    details: Connections tagged prod are forced read-only and close after 15 minutes idle. Destructive statements need explicit confirmation.
  - title: No telemetry
    details: The app never phones home. It makes no network calls except the connections you configure.
  - title: Many engines, one UI
    details: PostgreSQL, MySQL / MariaDB, SQLite, Redis and MongoDB, with unlimited connections and tabs.
---

::: warning Beta
Vaaradhi is in beta (v0.1). It runs on macOS 12 or later, Apple Silicon or Intel.
:::
