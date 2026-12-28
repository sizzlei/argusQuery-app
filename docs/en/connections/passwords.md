---
title: Master password and app lock
version: 1.2.0
---

# Master password and app lock

> Applies to: 1.2.0 and later · Engines: all

ArgusQuery asks for your **master password once when it starts** and **locks itself** when you're away. Running queries and open connections continue while it's locked.

## First start — set a master password

The first time you start the app, you see **Set a master password** (at least 8 characters, entered twice).

- A strength bar under the field shows **Weak** · **Fair** · **Strong** with one reason (for example that it's a commonly used password, or "Make it longer (12+ characters) or mix kinds of characters to make it stronger."). It's computed in the app only, and Weak doesn't block you. The same applies when you change the master password.

- ArgusQuery asks for this password every time it starts, and uses it to encrypt the passwords of connections with **Save password** on.
- **If you forget it, saved passwords can't be recovered.** Your connections stay, so you only need to enter the passwords again (see "If you forget it" below).

## Every start — unlock

The first screen is **Open ArgusQuery**. Enter your master password and click **Open**; saved connection passwords are then used without asking.

- After unlocking, the start screen for choosing a mode (**Argus integration mode** · **Local mode**) appears — skipped if you turned on **Start in this mode next time** ([Argus integration mode](../argus/integration-mode.md)).
- Passwords for Argus connections aren't kept in this store — they're fetched from Argus each time you connect.

- A wrong entry shows "Incorrect (n)." **After 5 wrong tries** you have to wait before trying again, and the wait grows if you keep getting it wrong (it carries over when you restart the app).

## Auto-lock

| When it locks | Details |
| --- | --- |
| No input | **15 minutes** (default) after your last keyboard or mouse input. Change it to 5–240 minutes in **Settings › General › Auto-lock** |
| The OS screen locks or the computer sleeps | Right away |
| You lock it | **Lock now** in the menu (macOS `⌃⌘L` · Windows `Ctrl+Alt+L`), or the lock button in the status bar (locks right away) |

A notification appears 1 minute before locking (press any key or move the mouse to keep working — you can turn it off in **Settings › General**).

When locked, the whole window is covered by the lock screen (**ArgusQuery is locked**). No queries or data show in the editor, results, connection list, or window title — only when and why it locked, and **{n} queries running · {n} connections (· {n} sessions when there are more sessions) · {n} exports** and uncommitted transactions (`{n} uncommitted transactions · longest {m} min`). **Unlock** with your master password.

## While locked

- **Keeps going**: running queries, open connections and sessions, uncommitted transactions. Results of queries that finish while locked are held and shown after you unlock (notification "Finished while locked" — **Show results**).
- **Doesn't happen**: new connections and reconnects. A connection that drops while locked reconnects after you unlock.

## Saving connection passwords

| Choice | What happens |
| --- | --- |
| **Save password** off | You're asked every time in the **Enter password to connect** dialog. The password isn't saved and is cleared when you disconnect or quit |
| **Save password** on | Encrypted with your master password and kept only on this computer. While the app is unlocked, it's used without asking |

Connections with the `prod` label have **Save password** off by default.

## Storage location

The connection list and this password vault can be kept together in another folder — **Settings › Password store › Storage location** ([Storage location](./storage-location.md)).

## Change it, or if you forget it

- **Change master password…** (Settings › Password store): enter the current and new password. Saved passwords are re-encrypted with the new one.
- If you know the password but want to empty the store, use **Settings › Password store › Reset password store…** — the app is unlocked, so open connections stay. Results of queries that finish in the meantime appear once you set the new master password.
- **If you forget it**: on the lock screen (or the start screen), choose **Forgot your master password?** and reset the store. Type `reset` to confirm and click **End work and reset**. **This can't be undone.**
  - Before the reset, **all open connections are closed** — running queries are cancelled, uncommitted changes are rolled back, and held results are discarded. This keeps anyone from getting past the lock into open sessions without the password.
  - Removed: saved connection passwords · the master password
  - Kept: connection definitions (name · engine · host · user · environment label), tab text and files
  - After the reset, set a new master password and enter connection passwords again.

## When you're asked for the password again

If you change any of these in **Edit…**, the saved password isn't used and you're asked again:

- Engine · host · port · user
- Turning TLS off or lowering verification, or changing the CA file or TLS server name

This keeps an old password from going to a changed server.
