# Woody’s Shop-Ware Tools

[Install the stable version](https://raw.githubusercontent.com/redman-racer/woodys-shopware-updates/main/releases/stable.user.js) · [Release notes](CHANGELOG.md)

## Development pilot

[Technician installer](https://raw.githubusercontent.com/redman-racer/woodys-shopware-updates/main/releases/technician/development.user.js) · [Office installer](https://raw.githubusercontent.com/redman-racer/woodys-shopware-updates/main/releases/development.user.js)

Use one enabled copy of each edition. Register from Open Jobs and ask your administrator to verify the location and role. Save your work before reloading.

### Using both editions on your own account

1. Update Office in place and install Technician in the same Chrome profile. Leave the existing Office registration enabled. Each edition has its own update channel.
2. Reload Open Jobs. **W** opens Woody’s Tools for Office. **T** opens Technician Tools. Under **T → Settings**, confirm the same shop ID and register a different workstation name, such as Desk Tech.
3. Approve the new Technician row in Workstations and reload. Keep the original Office row set to Office. Changing its role removes Office editing rights and its chat identity.
4. Quick Add is ready in supported findings. Signing in with a technician PIN adds a separate Tech follow-up and message bar. Locking Technician leaves Office active. Use both editions together only on a profile authorized for Office access.

### Technician stations

- In **Create Finding** or **Edit Finding**, tap a suggestion under **Quick Add**. **More** shows additional responses. Complete the prompts to add the wording to the existing Note. Review and edit it in Shop-Ware. Saving or publishing is always your choice.
- Quick Add is available while locked. Choose your name, enter your PIN and tap **Unlock** or press Enter for follow-ups and messages. PINs can contain four or more digits with no fixed maximum. Existing six-digit PINs keep working. Check the name before you start. Use **Return**, **Done** or **Lock** when finished. Borrowed and shared sessions lock after ten minutes of inactivity. Switching technicians leaves the Shop-Ware login and unsaved finding in place.
- To replace the PIN your administrator gave you, unlock your tools and tap **Change PIN** beside your name or in **Technician Tools → Settings**. Enter your current PIN, then enter a different PIN of at least four digits twice. Tap **Save PIN**. This signs you out on every workstation. Unlock again with your new PIN. If you forget your PIN, ask your administrator to reset it.
- **Just me** keeps a follow-up in your queue across approved technician stations at this location. **Everyone in the shop** shares it with technicians here. Office staff have a separate queue.

### Messages

Use the speech bubble to find coworkers by location. Choose a direct conversation, a group, **All at Location** for your shop, or **All** for the company. Attach a repair order only in conversations confined to your location. Chat positions, minimized windows and encrypted drafts are saved for your identity on this computer. Protect your profile and its backups.

## First Office installation

1. In Chrome, open Tampermonkey → Dashboard → Utilities. Check **Include script storage** and choose **Zip → Export**. Keep the ZIP on this computer. It contains private data.
2. Save your work and close Shop-Ware and BG tabs. In Installed Userscripts, disable the old shop scripts. Leave them installed for recovery. On a new computer, skip these first two steps.
3. Open the stable link above in Chrome, review the requested access and install. Use only one channel per edition in each Chrome profile.
4. In Tampermonkey Settings, enable **Automatic installation** and select **Every 6 Hours** under **Userscript Update**. These are profile-wide settings.
5. Open Shop-Ware. Select **Woody’s Tools → Settings**. If upgrading, import the ZIP and verify the count under **Diagnostics**. On the Open Jobs page enter a recognizable **Workstation name** and click **Register**. The shop ID comes from Shop-Ware. Use a separate Chrome profile per person and location.
6. Ask your administrator to approve your row in the private dashboard. Click **Check approval** or wait a minute. Save your work and reload. Already registered computers keep their connection.

After setup, use **Features** to personalize this computer. Check **Updates** and **What’s new** for published versions. Do not edit the installed script directly. To apply an update early, select **Check for userscript updates** in Tampermonkey, then reload Shop-Ware.

## Version numbers and registration

Starting with 1.0.6, an approved release keeps its development version number. Stable computers can skip intermediate test versions. For example, stable 1.0.2 updates directly to 1.0.6. Keep using the same stable installer.

Updates preserve your workstation registration. If **Settings** shows **Register this computer**, complete step 5 on the Open Jobs page. Your administrator can then see the computer in the Workstations sheet and approve it.

## Location settings

Approved computers receive settings for their shop. Use **Settings → Check in now**, then reload after saving your work to get changes early. Your administrator can grant several people editing permissions independently for canned jobs, fluid mappings, goals and Road Hazard rates. Editors save Quick Add changes locally and use **Settings → Publish shop settings** to publish selected groups to that shop. Check in and reload before editing to start with the latest version.

## Shared follow-ups

When you see **Shop synced** in Follow-ups, every approved Office workstation at this location can see new callbacks. Changes normally appear within a minute while Shop-Ware is open. Choose **Sync now** for an immediate check. Review old open callbacks once and select the ones you want to share. Unselected callbacks and older completed records stay on this computer.

**Claim** shows coworkers who is calling. Everyone can still help or release a claim. **Dismiss** clears that alert for everyone. Dismissing the early warning leaves the due alert active. A new callback time resets the alerts and claim. Completed shared items remain available to reopen for 90 days.

If you see **Offline**, keep working. Pending changes retry automatically. Use **Review** to resolve conflicting changes. Check the latest status before calling a customer. Saving an attempt to RO Notes still requires your confirmation in Shop-Ware.

## Privacy

Registration sends the workstation name, Shop-Ware location ID, installed edition, version, channel and a random device credential. The private dashboard records check-in time and the active technician. Technician sign-in uses a PIN verifier and a temporary session. Messages and synchronized follow-ups are encrypted in storage. Approved coworkers can see names, locations and recent availability. An editor can explicitly publish selected settings to the same shop. Customer details, VINs, repair orders, notes and preferences are excluded from check-ins. Existing on-demand lookups still contact their respective catalog services.

Shared callbacks use a separate encrypted connection. Each computer looks up linked contacts through your signed-in Shop-Ware session. Manual contact details, tasks and call notes are encrypted in shared storage. Your local queue and backups can contain readable customer information. Protect your Chrome profile and keep backups private.

If anything looks wrong, contact the administrator with **Diagnostics → Copy support info**. Preserve unsynced changes and avoid switching to a local-only script while using shared callbacks.
