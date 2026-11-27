# Job board starter

A small job board for an insiderOne work sample. It is made up: the jobs and
companies are not real.

## Run it

You need Node 20 or newer. There are no packages to install.

```
npm start      # then open http://localhost:3000
npm test       # runs the tests in test/
```

## What is here

- `server.js`: the web server. `GET /api/jobs?q=` lists jobs, `GET /` serves the page.
- `lib/jobs.js`: reading and searching the jobs. Pure functions.
- `jobs.json`: the jobs.
- `public/`: the page and its script.
- `test/`: tests, using Node's built-in test runner.

## Your task

See the work sample brief on insiderOne: add saved jobs (save, list, remove),
with tests, and add a short section to this README about what you built.

## Saved jobs feature

### What was built
- Added a **Save** button to each job in the list.
- Added a **Saved jobs** section on the page showing all saved jobs with a **Remove** button.
- Added REST API routes:
  - `POST /api/saved` with `{ "jobId": "..." }` to save a job (deduplicating repeats and returning 404 for unknown job IDs).
  - `GET /api/saved` to fetch all saved jobs.
  - `DELETE /api/saved/:jobId` to remove a job from the saved list.
- Saved jobs persist across page reloads in `saved-jobs.json`.
- Added unit and API tests in `test/saved.test.js` and `test/api.test.js` using Node's built-in test runner.

### How to run it and the tests
```bash
npm start      # starts server at http://localhost:3000
npm test       # runs all tests using Node's native test runner
```

### One decision made and why
- **Decision:** Stored only job IDs (e.g. `["j1", "j2"]`) in `saved-jobs.json`, resolving them dynamically against `jobs.json` when `GET /api/saved` is requested.
- **Why:** This ensures `jobs.json` remains the single source of truth for job details (such as title, location, and stipend), prevents stale data if job info is updated, and keeps storage minimal and deduplication trivial.

### What to do next
- **User accounts / sessions:** Allow individual users to maintain their own private saved jobs list.
- **Undo notifications:** Provide visual feedback when a job is saved or removed, with an "Undo" action.
- **Database integration:** Use a database (like SQLite) for CRUD operations.