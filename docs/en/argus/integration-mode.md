---
title: Argus integration mode
version: 1.1.0
---

# Argus integration mode

> Applies to: 1.1.0 and later · Engine: all

In **Argus integration mode** you sign in to Argus and use the connection list and passwords it provides. The databases Argus gives you appear in the tree without adding connections yourself, and follow changes made in Argus. **Local mode**, which doesn't use Argus, is still there, and both modes can use [manual connections](../connections/manual-connection.md) too.

- Your Argus admin needs to have turned the ArgusQuery integration on, and your Argus account needs permission to use ArgusQuery.
- Which databases and environments you see is set in Argus.

## Start screen — choosing a mode

After you unlock with the master password, the **How do you want to start?** screen appears.

| Choose | What happens |
| --- | --- |
| **Argus integration mode** | Checks the server address and signs in with Argus (below) |
| **Local mode** | **Start in Local mode** — no sign-in; doesn't connect to Argus and uses only your own connections |

- Turn on **Start in this mode next time** to skip this screen from then on. To change mode, click the mode cell in the status bar and choose **Change mode…** (in Local mode, **Switch to integration mode…**).
- The mode you used last is marked **Last used**.

## Server address and sign-in

1. Enter the Argus address in **Server address** (for example `https://argus.example.com`) and click **Check**. You enter it once — to change it: account menu › **Change server address…**.
2. Once checked, **Integration on** and the Argus version appear. Click **Sign in with Argus**.
3. The Argus sign-in page opens in your browser (**Sign in to Argus in your browser**). When you finish, you come back to the app and the list loads. If you closed the browser window, use **Open the browser again**.

| What you may see | Meaning |
| --- | --- |
| Can't reach the server | Check the address and VPN |
| That isn't an answer from an Argus server | Check the address |
| Your Argus admin hasn't turned the integration on yet | Use Local mode until it's on |
| This app can't connect | Argus needs a newer version — **Check for updates**, then **Check again**. Local mode still works |
| You don't have permission to use ArgusQuery | Ask your Argus admin for permission, then **Check again** |
| Your Argus account is locked | Unlock it on the Argus web |
| Sign-in didn't finish | It timed out, was refused or the code expired — **Sign in again** |

- Your sign-in is kept in the OS keychain, so the next time you open the app you don't sign in again.
- Passwords and tokens are never kept on screen, in files, in history or in logs.

## The ARGUS section — the list you receive

The **ARGUS** section at the top of the tree lists the databases Argus gives you. **One database is one row**; you choose the account and writer or reader when you connect ([Using Argus connections](./argus-connections.md)).

- Databases are grouped by **the server's environment labels** (`{env} · N DBs`), in the order and with the names Argus sets.
- New databases are marked **New** — **Mark all new as seen** clears them.
- The header shows when it last synced (**Synced N min ago**).
- The search box and the sidebar filter **Connected** / **All** work with your own connections too.

### Syncing

| When | |
| --- | --- |
| Automatically | Every minute, and when you come back to the window after more than a minute away |
| By hand | Status bar mode cell › **Sync now** (or **Sync Argus again** in the account menu) |

- If Argus doesn't answer or returns an error, **the last list stays** — the header says **Sync failed · list from N min ago**. It comes back at the next successful sync.
- If there are too many requests, the server pauses for a moment — **Waiting to sync · the server accepts again in N**.
- If databases dropped out in a sync, you see **Synced {time} · N missing**.

### Environment labels

The environment label (color and name) and **treat as production** for Argus connections follow the Argus settings. To change which label each server environment shows as, use **Settings › Environment labels › Argus environment mapping** — an environment Argus treats as production takes only labels treated as production. [Environment labels](../connections/environment-labels.md)

### Your own folders

Inside each environment group you can sort databases into folders. Folders are saved on this computer only.

- Right-click a group or folder: **New folder…** · **New subfolder…** (one level), rename (`F2`), **Delete folder — keep DBs**.
- Drag databases onto a folder, or right-click **Move to folder** · **Remove from folder**. You can select several and move them at once. **Can't move to another environment**.
- Databases in folders stay put when the server list changes.
- A database that drops out of the Argus list stays dimmed in its folder as **Not in Argus** — you can't connect to it, and it returns to that spot if it reappears. To clear it: **Remove from list** · **Remove all databases not in Argus**.

## Status bar and account menu

- The mode cell on the left of the status bar shows **Argus integration mode** and a status dot — **Connected** · **Sync failed** · **Signed out** · **Sign-in needed** · **Integration off** · **No permission**. Click it for **Argus status** (server · account · last sync · databases received), **Sync now** and **Change mode…**.
- The account button in the top bar (**Account — name**) has **Settings…** · **Change server address…** · **Sign out**.

## Signing out

Account menu › **Sign out** — "Closes N Argus connection sessions and signs out. Tabs and edits stay as they are."

- After signing out you **stay in the app**. The ARGUS section becomes one line, **Signed out · Sign in**, and your own connections and tabs keep working.
- Argus connection tabs show **Sign-in needed** — sign in and they connect again.
- You stay signed out after restarting the app.

## When your sign-in ends or the integration is turned off

| Notice | Meaning |
| --- | --- |
| Your Argus sign-in ended | The sign-in period ended or Argus ended it. Open tabs and connections keep working, but you can't open new connections — **Sign in again** |
| The Argus integration was turned off | The list you have stays, but no new connections — **Check again** |
