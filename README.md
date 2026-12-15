# Woody’s Shop-Ware Tools

[Install the stable version](https://raw.githubusercontent.com/redman-racer/woodys-shopware-updates/main/releases/stable.user.js) · [Release notes](CHANGELOG.md)

## First installation

1. In Chrome, open Tampermonkey → Dashboard → Utilities. Check **Include script storage** and choose **Zip → Export**. Keep the ZIP on this computer. It contains private data.
2. Save your work and close Shop-Ware and BG tabs. In Installed Userscripts, disable the old shop scripts. Leave them installed for recovery. On a new computer, skip these first two steps.
3. Open the stable link above in Chrome, review the requested access and install. Use only one channel in each Chrome profile.
4. In Tampermonkey Settings, enable **Automatic installation** and select **Every 6 Hours** under **Userscript Update**. These are profile-wide settings.
5. Open Shop-Ware. Select **Woody’s Tools → Settings**. If upgrading, import the ZIP and verify the count under **Diagnostics**. Pair with the one-time code from the shop administrator. Select **Enable tools on this profile**, then reload after saving any work.

After setup, use **Features** to personalize this computer. Check **Updates** and **What’s new** for published versions. Do not edit the installed script directly. To apply an update early, select **Check for userscript updates** in Tampermonkey, then reload Shop-Ware.

## Privacy

Paired computers send the installed version and release channel with a device credential. The private dashboard associates these with a workstation label and check-in time. Customer details, VINs, repair orders, notes and preferences are excluded from check-ins. Existing on-demand lookups still contact their respective catalog services.

If anything looks wrong, disable the manager before restoring the original scripts. Keep the backup local. Contact the administrator with **Diagnostics → Copy support info**.

[Development installer for a separate testing profile](https://raw.githubusercontent.com/redman-racer/woodys-shopware-updates/main/releases/development.user.js)
