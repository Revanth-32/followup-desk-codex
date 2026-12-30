# FollowUp Desk

FollowUp Desk is a local workspace for commitments that otherwise get lost in chat and meeting notes. Track contacts, due dates, priorities and next steps. Filter by today, overdue, upcoming or completed, and search the list.

## Run locally

Install Node.js 20 or newer, then run these commands from this folder.

```sh
npm start
```

Open http://127.0.0.1:3000. Set `PORT` to use another port. No package installation is required. Tasks are saved in `data/tasks.json` after the first save. Back up that file to preserve your work.

## Verify

```sh
npm test
npm run check
```

Tests cover validation, date views, editing, persistence and HTTP responses. The API test uses a temporary directory and an automatically assigned loopback port.

## Architecture

`public/` contains the browser interface. `server.js` serves assets and the task API, while `lib/tasks.js` owns validation and task operations. The JSON file is intended for one local server process. The app has no accounts or cloud synchronization.

## Challenge materials

See [the lifecycle and evidence pack](docs/evidence-pack.md) for the eight stages, decisions, verification and limitations. A runnable archive can be created with `npm run release` on PowerShell. Extract it, then run `node server.js` from the extracted folder.
