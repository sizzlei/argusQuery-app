---
layout: landing
title: ArgusQuery · Four databases, one window
titleTemplate: false
description: A desktop query tool for DBAs. Connect to MySQL, PostgreSQL, Oracle and DocumentDB, run statements, and read plans, sessions and deadlocks right beside the results. macOS and Windows.
sidebar: false
aside: false
footer: false
# Landing page (DESIGN 5.16 · DSN-R45 2nd draft, S46 · S47), drawn by Landing.vue from these values.
# No em dashes · at most one middle dot per line · the button names say where they go (Download for macOS / Windows, or Download) · Read the docs; top bar and footer say Releases (PG-R16 ③).
landing:
  eyebrow: A desktop query tool for DBAs
  title:
    - Four databases,
    - one window.
  lede: Connect to MySQL, PostgreSQL, Oracle and DocumentDB, run statements, and read plans, sessions and deadlocks right beside the results.
  download: Download
  downloadMac: Download for macOS
  downloadWin: Download for Windows
  docs: Read the docs
  heroAlt: "The ArgusQuery main window: connection tree, SQL editor and result grid"
  engines:
    - { key: mysql, name: MySQL, ver: "8.0" }
    - { key: postgres, name: PostgreSQL, ver: "16" }
    - { key: oracle, name: Oracle, ver: "19c, 23 Free" }
    - { key: docdb, name: DocumentDB, ver: "5.0" }
  sections:
    - layout: split
      title: Write it, run it, see it as returned
      lede: Results are exactly what the database sent back. No commas added to numbers, no dates reformatted.
      items:
        - Fetch the next 1,000 rows, or fetch all
        - Export as CSV or INSERT statements
        - Run large SQL files by streaming them, without opening them in the editor
      shot: results
      alt: The result grid with a type beside each column name, and Fetch next 1,000 and Fetch all below.
    - layout: pair
      title: Slow queries and locks, in the same window
      lede: Plans show the raw EXPLAIN next to a cost breakdown, and deadlocks are laid out by transaction and lock. Cancel a query or kill a session straight from the session list.
      shots:
        - { k: plan, caption: Execution plan }
        - { k: deadlock, caption: Deadlocks }
    - layout: flip
      title: From tables to packages
      lede: In the object tree, one click opens a preview and a double click keeps the tab.
      items:
        - Columns, indexes, constraints and DDL in one tab
        - View, function, procedure and trigger definitions
        - Oracle package specs, bodies and members
      shot: objects
      alt: The orders table opened from the object tree, with Columns, Indexes, Constraints and DDL tabs.
    - layout: stack
      title: DocumentDB in the same editor
      lede: Run mongosh shell commands and command documents (JSON) as they are, and read the results as a grid with cell details.
      shot: documentdb
      alt: Results of db.orders.find in a DocumentDB tab.
    - layout: bento
      title: One more look before production
      cards:
        - { k: labels, title: Environment labels, text: "Connections, tabs and the toolbar carry the same color.", alt: "Environment labels in Settings: local, dev, stg and prod, with prod treated as production." }
        - { k: transactions, title: Uncommitted statements, text: "With AutoCommit off, the statements waiting for a commit are listed together.", alt: "The Uncommitted button on the toolbar and the list of three statements not yet committed." }
        - { k: unlock, title: Tool lock, text: "Saved passwords stay locked behind a master password.", alt: "The Open ArgusQuery screen with a master password field and an Open button." }
  before:
    title: Before you start
    cols:
      - { t: No installer, d: "Unzip it and run. Connection definitions and settings stay on this computer." }
      - { t: Operating systems, d: "macOS (Apple silicon, Intel), Windows (x64, WebView2)" }
      - { t: Tested versions, d: "MySQL 8.0, PostgreSQL 16, Oracle 19c and 23 Free, DocumentDB 5.0" }
    note: Installing, connecting, running and committing statements, diagnostics and troubleshooting are all in the docs.
  end:
    title: Download it and connect.
    lede: One zip, no installer.
  links: { label: Footer links, docs: Docs, releases: Releases, terms: Terms of use, notices: Third-party notices, issues: Questions and bug reports }
  fine: "The screens on this page were taken with mock data. © 2026 sizzlei. Free to use, but not open source."
---
