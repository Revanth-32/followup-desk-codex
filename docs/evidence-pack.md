# Codex Evidence Pack

## Project
FollowUp Desk keeps commitments from messages and meetings visible. It tracks contacts, due dates, priorities and next steps in a local workspace.

## Eight lifecycle stages
| Stage | Work and evidence |
| --- | --- |
| 1. Understand | Identified missed follow-ups as the problem and an individual tracking commitments as the primary user. |
| 2. Plan | Scoped create, edit, complete, search and filter. Deferred accounts and synchronization. |
| 3. Build | Implemented the Node HTTP server, JSON persistence, task rules and responsive browser interface in server.js, lib/ and public/. |
| 4. Test | Added Node tests for validation, updates, date views and API persistence. All four passed with loopback permission. |
| 5. Review | Reviewed input validation, identity preservation, dates and persistence. Verified creating and completing a task in the browser. |
| 6. Document | Added README setup and architecture, AGENTS.md contributor guidance and this evidence pack. |
| 7. Ship | Published the public repository and v1.0.0 release with a runnable ZIP and setup instructions. |
| 8. Automate | Added GitHub Actions checks for Node 20 and 22 and a PowerShell release script. |

## Codex capabilities and model
The Codex session used file inspection, patch editing, shell commands, automated tests and browser interaction. The session identifies its assistant as Codex based on GPT-6. Reasoning effort was not exposed. No separate model comparison or effort change was recorded.

The same session handled planning, implementation and review. Direct edits and built-in tests fit the small dependency-free application. Browser interaction verified the dashboard workflow. Git commands and GitHub UI published the repository and release.

## Verification and limitations
The first npm run check hit a sandbox loopback restriction. The permitted retry passed all four tests. The preview server used temporary storage and was stopped afterward. JSON storage supports one local server process. Accounts, cloud sync and automatic reminders are outside this release.

## Evidence links
Repository: https://github.com/Revanth-32/followup-desk-codex
Release: https://github.com/Revanth-32/followup-desk-codex/releases/tag/v1.0.0

The conversation covered the workshop requirements, project choice, implementation, checks, browser verification and publication. Complete per-turn token counts, durations and reasoning effort were unavailable and are not estimated.
