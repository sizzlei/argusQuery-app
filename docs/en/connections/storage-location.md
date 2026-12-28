---
title: Storage location
version: 1.2.0
---

# Storage location

> Applies to: 1.2.0 and later · Engine: all

Keep the connection list (`connections.json`) and the password vault (`secrets.vault`) **together** in another folder — for a backup folder or to move to another PC. Settings, query history and open tabs stay in this PC's default location.

## Where to change it

**Settings › Password store › Storage location** — the current path (**Default** if it's the default) · **Show in Finder** (Windows **Show in Explorer**) · **Change…** · **Use default location** (when not default).

- A cloud-synced folder (iCloud · OneDrive · Dropbox · Google Drive and others) gets a warning — if two PCs write at the same time, one side's changes can be lost.

## Changing — depending on the folder

| Folder you pick | What happens |
| --- | --- |
| Empty | **Change storage location** — copies the current connection list and vault and uses that folder from now on (**Copy and switch**). Files in the old folder aren't deleted (they stay as a backup) |
| Has both files | **This folder already has a connection list** — choose: **Use that folder's connections** (opened with that folder's master password; your current connections stay in the old folder) · **Overwrite with current connections** (replaces that folder's connections and vault — confirmed once, can't be undone) |
| Has only one file | **This folder can't be used** — check that you copied both files · **Choose another folder…** |

- With open connections, it first says **Disconnect N connections and switch** — uncommitted changes are rolled back. Tabs reconnect to the connection with the same name in the new list, or are left without a connection.
- Choosing **Use that folder's connections** locks the app and shows **Open this folder's vault** — enter the master password of the PC that made the folder. **Go back to the previous location** undoes it.

## If the folder can't be read at startup

If an external disk or network drive is missing, or only one file is there, **Can't read the storage location** appears first. **The app doesn't start with an empty list.**

- It gives the reason (folder missing · no permission · only one file · can't read the list · no list) and choices: **Try again** · another folder · the default location (showing its connection count and last save). If the default location is empty, it asks once more before **Start with an empty list**.

## Files

The folder is readable and writable by you only (0700, files 0600 — on Windows the user's permissions as they are), and writes go to a temporary file that then replaces the original. Passwords are encrypted with the master password inside the vault only ([Master password and app lock](./passwords.md)).
