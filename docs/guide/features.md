# Features

## Connections and navigation

- PostgreSQL, MySQL / MariaDB, SQLite, Redis and MongoDB.
- Built-in SSH tunnels, one shared tunnel per server.
- Unlimited connections and tabs, any connection × any database.
- Home screen with groups and favourites; ⌘K jumps to a database.
- Lost connections reconnect automatically; running queries can be cancelled.

## SQL databases

- **Tables:** a virtualised grid with server-side sort and pagination, a filter bar, a
  Structure view and a row inspector.
- **Queries:** an editor with syntax highlighting and schema autocomplete. Run the current
  statement or all of them, explain, view several results, plus history and saved queries.
- **Editing:** edit cells, set NULL, add, duplicate and delete rows. Changes are staged and
  saved in one transaction after you review the SQL.
- **Export:** copy or export grid data as TSV, CSV, JSON or Markdown.
- **Schema diagram:** an ER diagram with focus mode and SVG / PNG export.

## Redis

- Namespace tree, TTL, INFO and slow log, streams.
- Edit strings, hashes, lists, sets, sorted sets and streams from the key view.
- Live views: stream tail, Pub/Sub, and key watch.

## MongoDB

- Table, JSON and tree views, an aggregation builder, schema sampling and indexes.
- Edit documents in place or in a JSON / mongosh editor.
- Schema diagram with inferred relationships.

## Overview

An overview tab per connection: version, uptime, size, connections, largest tables or
memory, and slow or long-running queries. It also lists indexes with hints about unused
and duplicate ones. It's a snapshot on demand, not a monitor.
