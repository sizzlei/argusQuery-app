---
title: Install
version: 1.2.0
---

# Install

> Applies to: 1.2.0 and later · macOS · Windows

## Download

Get the file for your operating system from [GitHub Releases](https://github.com/sizzlei/argusQuery-app/releases).

| Operating system | File |
| --- | --- |
| macOS (Apple silicon · Intel) | `ArgusQuery-macos-universal.zip` |
| Windows (64-bit) | `ArgusQuery-windows-amd64.zip` |

- Each zip contains the app with the terms of use (`LICENSE`) and the third-party notices (`THIRD_PARTY_NOTICES.md`).
- Check a download against the `.sha256` file of the same name (macOS `shasum -a 256 <file>` · Windows `certutil -hashfile <file> SHA256`).
- What changed in each release, and older files: [Releases](../releases.md).

## macOS

1. Unzip the file and move **ArgusQuery.app** to the **Applications** folder.
2. Open the app. It isn't notarized by Apple, so the first time you open it macOS says it can't check the app and doesn't open it.
3. In **System Settings › Privacy & Security**, under **Security**, click **Open Anyway** next to ArgusQuery, click **Open** in the dialog that follows, and enter your login password.
   - **Open Anyway** is shown for only about an hour after you try to open the app. If you don't see it, try opening the app again and look again.
4. After the first time, the app opens normally.

## Windows

1. Unzip the file and put **ArgusQuery.exe** in a folder of your choice. There's no installer — just run that file.
2. If **Windows protected your PC** (Microsoft Defender SmartScreen) appears the first time, click **More info**, then **Run anyway**. The publisher shows as "Unknown publisher".
   - If there's no **Run anyway** button, your organization's policy blocks it. Ask your PC administrator.
3. The app needs the Microsoft **WebView2 Runtime**. Windows 11 includes it, and most Windows 10 PCs already have it. If you're told it's missing, install the [WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/) from Microsoft.

## First run — master password

On first run you see **Set a master password**. Saved database passwords are encrypted with it, and you unlock the app with it each time you start. **It can't be recovered if you forget it**, so keep a note of it — see [Master password and app lock](../connections/passwords.md). Then continue with [Run your first statement](./first-query.md).

## Update

To update inside the app, use **Settings › Updates › Check now** — the new release is downloaded and verified, and installs when you **Restart** (you can turn on **Check for and download new versions automatically**). A PC without internet access can't check.

To update by hand, download the new version as above and replace the app (macOS **ArgusQuery.app** · Windows **ArgusQuery.exe**). On macOS you may need to repeat step 3 the first time you open the new app.

Connection definitions, settings, query history and saved passwords, plus the Argus server address, your folders and settings on this computer, live outside the app (macOS `~/Library/Application Support/ArgusQuery` · Windows `%AppData%\ArgusQuery`), and your Argus sign-in is in the OS keychain, so they stay when you replace the app.

The first time you open it after replacing 1.0.0, the **How do you want to start?** screen appears after you unlock — to keep working as before, choose **Local mode** ([Argus integration mode](../argus/integration-mode.md)).

## Uninstall

Delete the app (macOS **ArgusQuery.app** · Windows **ArgusQuery.exe**). To remove connection definitions, settings and history too, delete the folder above.
