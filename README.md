# Woody’s Shop-Ware Tools

[Install the stable version](https://raw.githubusercontent.com/redman-racer/woodys-shopware-updates/main/releases/stable.user.js) · [Release notes](CHANGELOG.md)

## First installation

1. In Chrome, open Tampermonkey → Dashboard → Utilities. Check **Include script storage** and choose **Zip → Export**. Keep the ZIP on this computer. It contains private data.
2. Save your work and close Shop-Ware and BG tabs. In Installed Userscripts, disable the old shop scripts. Leave them installed for recovery. On a new computer, skip these first two steps.
3. Open the stable link above in Chrome, review the requested access and install. Use only one channel in each Chrome profile.
4. In Tampermonkey Settings, enable **Automatic installation** and select **Every 6 Hours** under **Userscript Update**. These are profile-wide settings.
5. Open Shop-Ware. Select **Woody’s Tools → Settings**. If upgrading, import the ZIP and verify the count under **Diagnostics**. On the Open Jobs page enter a recognizable **Workstation name** and click **Register**. The shop ID comes from Shop-Ware. Use a separate Chrome profile per person and location.
6. Ask your administrator to approve your row in the private dashboard. Click **Check approval** or wait a minute. Save your work and reload. Already registered computers keep their connection.

After setup, use **Features** to personalize this computer. Check **Updates** and **What’s new** for published versions. Do not edit the installed script directly. To apply an update early, select **Check for userscript updates** in Tampermonkey, then reload Shop-Ware.

## Version numbers and registration

Starting with 1.0.6, an approved release keeps its development version number. Stable computers can skip intermediate test versions. For example, stable 1.0.2 updates directly to 1.0.6. Keep using the same stable installer.

Updates preserve your workstation registration. If **Settings** shows **Register this computer**, complete step 5 on the Open Jobs page. Your administrator can then see the computer in the Workstations sheet and approve it.

## Location settings

Approved computers receive settings for their shop. Use **Settings → Check in now**, then reload after saving your work to get changes early. Your administrator can grant several people editing permissions independently for canned jobs, fluid mappings, goals and Road Hazard rates. Editors save Quick Add changes locally and use **Settings → Publish shop settings** to publish selected groups to that shop. Check in and reload before editing to start with the latest version.

## Privacy

Registration sends the workstation name, Shop-Ware location ID, installed version, channel and a random device credential. The private dashboard records check-in time. An editor can explicitly publish selected settings to the same shop. Customer details, VINs, repair orders, notes and preferences are excluded from check-ins. Existing on-demand lookups still contact their respective catalog services.

If anything looks wrong, disable the manager before restoring the original scripts. Keep the backup local. Contact the administrator with **Diagnostics → Copy support info**.

[Development installer for a separate testing profile](https://raw.githubusercontent.com/redman-racer/woodys-shopware-updates/main/releases/development.user.js)
