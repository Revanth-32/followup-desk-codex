# Codex Evidence Pack

## Project

FollowUp Desk addresses a recurring problem in team work. Commitments made in messages or meetings lose their owner, deadline and next action. The app keeps those details in one local workspace.

## Lifecycle record

| Stage | Work and evidence |
| --- | --- |
| 1. Understand | Identified missed follow-ups as the problem. Defined the primary user as an individual tracking commitments. |
| 2. Plan | Scoped the first release to create, edit, complete, search and filter. Deferred accounts and synchronization. |
| 3. Design | Chose a responsive workspace with summary counts, date views and a focused editor. Kept date-only values in ISO format. |
| 4. Build | Implemented the Node HTTP server, JSON persistence, task rules and browser interface in `server.js`, `lib/` and `public/`. |
| 5. Test | Added built-in Node tests for calendar validation, editing, filtering and the API with temporary storage. Run `npm run check`. |
| 6. Review | Reviewed input validation, task identity preservation, local date handling and file persistence. Kept the application single-process and local. |
| 7. Document | Added setup instructions, architecture, contributor guidance and this evidence record. The release archive includes the runnable source. |
| 8. Automate | Added a GitHub Actions test workflow and a PowerShell release script. Run `npm run release` on Windows to package the application. |

## Codex capability and model record

The Codex session used repository file inspection, patch editing, shell commands and automated tests. Browser navigation was used to read the workshop requirements. The session identifies its assistant as Codex based on GPT-6. The reasoning-effort setting was not exposed to the assistant, so its value is unverified.

The same session handled planning, implementation, review and verification. No separate model comparisons or effort changes were recorded. The workflow favored direct edits for the small dependency-free app and executable tests for behavior checks.

## Verification record

Run `npm run check` to check JavaScript syntax and execute the test suite. The API test starts a loopback server on an ephemeral port, writes only to a temporary directory and closes the server afterward. Run `npm run release` on Windows to produce the versioned ZIP.

The initial sandbox run blocked loopback access. Re-running with local network permission passed all four tests. A browser preview also verified creating and completing a follow-up and updating the dashboard counts. The preview used temporary storage and was stopped afterward.

## Known limits

The release is a local single-user application. JSON storage is intended for one server process. It does not provide authentication, multi-device sync, reminders outside the app or automatic backups.
