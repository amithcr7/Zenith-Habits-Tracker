# Zenith Habits — Enhanced Habit Tracker

A responsive habit tracker built with HTML, CSS and vanilla JavaScript.

## Features
- Sign up, log in and demo account with browser localStorage persistence
- Dashboard, habit tracker, analytics, discover, focus timer, reminders and profile pages
- Add, edit, mark complete and delete habits
- Search and filter habits by category, date and completion status
- Calendar view for checking habit completion by date
- Individual habit reports with 7-day and 30-day consistency, total check-ins, current streak and last-completed date
- Overall progress charts and CSV report export
- Habit category pictures and responsive layouts
- Light and dark themes

## Run the website
1. Extract the ZIP file.
2. Open the `zenith-habits` folder in Visual Studio Code.
3. Open `index.html` with Live Server, or double-click `index.html` to run it in a browser.
4. Choose **One-Click Instant Demo Account** or create an account.

## Notes
- Habit data is stored in the browser using localStorage. Data stays in that browser on that device; it is not synced to an online account.
- Category photos load from Unsplash, so an internet connection is needed to display them.
- Browser notifications require permission and may depend on browser settings.
- Scheduled in-site reminders are checked while the site is open and visible in a browser tab. They do not run while the site is closed; browser alerts also require notification permission.
- Water, study, motivation, and individual habit reminders can each be enabled or disabled on the Notifications page. The selected notification sound starts enabled for existing and new browser accounts; users can change the sound, volume, or switch it off in Settings.
- Saving or editing a habit with its reminder enabled, or re-enabling that reminder, adds a confirmation notification. The updated reminder schedule has its own daily delivery key, so an earlier reminder that day will not suppress the new schedule.
- The existing browser-only sign-in is a demo feature: it stores account records and passwords in localStorage and is not safe for real accounts.
- The optional server API below provides hashed-password accounts and verified email registration. The existing static-page sign-in and habit data have not been migrated to that API; run the site as a local demo unless you integrate the API before deploying accounts publicly.


## Separate website pages
The project now includes separate HTML pages for each navigation tab:
- `index.html` — Home dashboard
- `habits.html` — Habit Tracker
- `progress.html` — Progress & Analytics
- `discover.html` — Discover Habits
- `timer.html` — Focus Timer
- `notifications.html` — Notifications
- `about.html` — About
- `profile.html` — Profile and settings

Each page shares the same JavaScript and local browser storage, so habits and account data remain available while navigating between pages. Page banners use Unsplash images and require an internet connection.

## Optional secure account API

The static site remains available as before. An Express/SQLite service is included for projects that are ready to connect a frontend to server accounts. It provides registration with email verification, sign-in/out with HTTP-only SameSite cookies, per-user profile preferences and notification read/delete endpoints. Passwords are hashed with bcrypt. The server does not yet deliver routine habit reminder emails; the preference API only records consent, and only activates it after address verification.

1. Install Node.js 20 or later and run `npm install` in this folder.
2. Copy `.env.example` to `.env`. Set a long random `SESSION_SECRET`, your public `APP_ORIGIN`, and SMTP provider values. Never use a Gmail password; use provider SMTP credentials or an email service credential.
3. Start the server with `npm start`, then open the configured origin. The server creates private SQLite files under `data/`; keep that directory backed up and private.
4. The schema is applied automatically from `schema.sql` when the server starts. For an existing installation, back up the database before applying schema updates.

## Added interface options

Profile settings offer built-in cute avatars alongside the existing upload/default options. Settings offer local sound selection, preview, volume, and an off switch; sounds are generated locally and only play after the visitor has interacted with the page. These preferences remain in the existing per-browser account until the frontend is connected to `/api/me/preferences`.
