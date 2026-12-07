# Notes for AI coding agents

This is a learning project. The person is a beginner. Explain concepts and give hints and small examples; do not complete whole tasks or write large chunks of code unless they explicitly ask after trying. Point them to the failing test and explain what it checks.

## About this project

- Node 20+ and Express 5, ES modules. Data lives in memory in `src/data.js`.
- `src/app.js` builds the app; `src/server.js` starts it. Routes the learner writes go in `src/app.js`.
- Tests are in `tests/` and use `node:test` with the built-in `fetch`. Do not edit the tests.
- `npm test` runs every test. The two "example" tests pass from the start; the "task N" tests fail until that task is done.
