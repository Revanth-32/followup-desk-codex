# Repository Guidelines

## Structure

Keep task rules in `lib/tasks.js`, HTTP and persistence in `server.js`, and browser assets in `public/`. Put automated tests in `test/`. Runtime data lives in `data/tasks.json` and should remain local.

## Development

Use Node.js 20 or newer. Run `npm start` to open the local server and `npm test` for the test suite. Run `npm run check` before committing. There are no third-party dependencies.

## Conventions

Use CommonJS on the server, two-space indentation and descriptive camelCase names. Keep validation in the shared task module. Use built-in `node:test` and strict assertions. Test persistence with temporary directories.

## Changes

Keep commits focused. Describe user-visible changes and verification in pull requests. Never commit personal task data.
