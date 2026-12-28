// Landing page words (DSN-037 2nd draft · DSN-R91, PG-009 ②): the draft's `C`
// object as written, English only. The landing is the same page under /ko/ and
// /en/; only the top bar and the docs links follow the locale.
export const C = {
  "nav": [
    "Docs",
    "Releases",
    "Terms"
  ],
  "navdl": "Download",
  "title": [
    "The query tool",
    "for DBAs."
  ],
  "lede": "Connect to MySQL, PostgreSQL, Oracle and DocumentDB. Check plans, sessions and deadlocks without leaving your results.",
  "dl": "Download for macOS",
  "dlw": "Download for Windows",
  "docs": "Read the docs",
  "heronote": "Free · macOS and Windows",
  "say": [
    "Results come back ",
    "exactly as the database returned them",
    ". Production connections keep one color in the tree, the tab and the toolbar, and a transaction left open ",
    "gets flagged",
    "."
  ],
  "idle": [
    "Transaction open for 7 min",
    "orders-fix.sql · order-main · 3 statements",
    "Roll back",
    "Commit",
    "Leave open"
  ],
  "tbl_h": [
    "Engine",
    "Tested",
    "Editor"
  ],
  "tbl": [
    [
      "my",
      "MySQL",
      "8.0",
      "SQL"
    ],
    [
      "pg",
      "PostgreSQL",
      "16",
      "SQL"
    ],
    [
      "ora",
      "Oracle",
      "19c, 23 Free",
      "SQL, PL/SQL"
    ],
    [
      "doc",
      "DocumentDB",
      "5.0",
      "mongosh syntax"
    ]
  ],
  "ch": [
    {
      "t": "Same editor for every engine",
      "d": "MySQL, PostgreSQL and Oracle take SQL. DocumentDB takes mongosh syntax, the way you’d type it in the shell. The result grid and object tree work the same way across all four.",
      "pts": [
        "Large .sql and DocumentDB .js files run streamed, without loading into the editor",
        "Object tree and detail tabs for each engine"
      ]
    },
    {
      "t": "Raw values",
      "d": "No thousands separators, no reformatted timestamps. The grid shows what’s stored.",
      "pts": [
        "If a commit or rollback can’t be sent, the app tells you",
        "CSV imports keep the rows that didn’t fit, with the reason",
        "Fetch 1,000 more rows, or all of them"
      ]
    },
    {
      "t": "See what’s still open",
      "d": "ArgusQuery doesn’t block writes. It shows you which transactions are still open and which connections point at production.",
      "steps": [
        [
          "Session per tab",
          "Each tab gets its own session, even on the same connection."
        ],
        [
          "Uncommitted statements",
          "Writes waiting on a commit, listed in one place."
        ],
        [
          "Idle transaction alerts",
          "You get a heads-up when a transaction sits open with nothing running."
        ],
        [
          "Environment labels",
          "Production has one color, wherever it shows up."
        ]
      ]
    },
    {
      "t": "Plans, sessions, deadlocks",
      "d": "Open them from the toolbar while your results stay on screen. The drawer works the same on all four engines.",
      "pts": [
        "Raw plan output next to a cost breakdown",
        "Cancel a query or kill a session from the session list",
        "Deadlocks split by transaction and lock"
      ]
    },
    {
      "t": "Shortcuts",
      "d": "Each one calls a command the app already has.",
      "mods": [
        [
          "Command palette",
          "⌘K opens any menu item, connection or setting by name."
        ],
        [
          "Rows to SQL",
          "Select result rows and get INSERT, UPDATE or DELETE statements. Running them is up to you."
        ],
        [
          "Startup SQL",
          "Statements like SET time_zone that run whenever a session opens."
        ],
        [
          "Report a problem",
          "Collects the app version and recent errors with secrets masked, ready to paste."
        ]
      ]
    },
    {
      "t": "Tables to packages",
      "d": "Click an object once to preview it. Double-click to keep the tab.",
      "pts": [
        "Columns, indexes, constraints and DDL on one tab",
        "Source for views, functions, procedures and triggers",
        "Oracle package spec and body"
      ]
    },
    {
      "t": "Lock it and step away",
      "d": "Saved passwords are encrypted with a master password. Connections and settings are stored on this computer.",
      "pts": [
        "Locks itself after the idle time you set",
        "Running work stays visible on the lock screen",
        "Choose the storage folder in Settings"
      ]
    },
    {
      "t": "Getting started",
      "d": "",
      "cols": [
        [
          "No installer",
          "Unzip it and run."
        ],
        [
          "Platforms",
          "macOS on Apple silicon and Intel. Windows x64 with WebView2."
        ],
        [
          "Price",
          "Free to use. Not open source."
        ]
      ]
    }
  ],
  "pal": [
    "sess",
    "Open sessions tab",
    "SESSION · Sessions",
    "Settings › Session refresh"
  ],
  "gen": "-- from 2 selected rows",
  "slot": [
    "New screenshot",
    "Report dialog"
  ],
  "end_t": "Download ArgusQuery",
  "end_d": "One zip, nothing to install.",
  "news_t": "Get notified about releases",
  "news_d": "Watch the GitHub repo and pick Releases only, or subscribe to the release feed.",
  "news_a": "Watch on GitHub",
  "news_b": "RSS feed",
  "links": [
    "Docs",
    "Releases",
    "Terms",
    "Third-party notices",
    "Report a bug"
  ],
  "fine": "Screenshots use sample data. ©&nbsp;2026 sizzlei. Free to use, not open source."
} as const;
