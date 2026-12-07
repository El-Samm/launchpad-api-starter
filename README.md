# Launchpad API starter

Build a small **REST API for salon bookings** with Node.js and Express. A front end (like the Launchpad React starter) can use it to list, add, change and cancel bookings.

The data lives in memory: an array in `src/data.js`, with 3 example bookings. It resets when the server restarts. Saving to a real database is a later lesson.

Two routes are already done as examples. You write the rest. Tests tell you when each task works.

## What you need

- [Node.js](https://nodejs.org) version 20 or newer. Check with `node -v`.
- Git and a GitHub account.
- A code editor, such as VS Code.

## How to start

1. On GitHub, click **Use this template** → **Create a new repository**.
2. Clone your copy:
   ```bash
   git clone https://github.com/<your-username>/<your-repo-name>.git
   cd <your-repo-name>
   ```
3. Install the libraries (Express and cors):
   ```bash
   npm install
   ```
4. Start the server. It restarts by itself when you save a file:
   ```bash
   npm run dev
   ```
5. Open http://localhost:3000/api/health in your browser. You should see `{"status":"ok"}`.
6. In a second terminal, run the tests:
   ```bash
   npm test
   ```
   At first, 2 tests pass (the examples) and the rest fail. That is normal.

To run the tests for one task only: `node --test tests/02-create.test.js`

## The API

| Method | Path | What it does | Status |
| --- | --- | --- | --- |
| GET | `/api/health` | Says the server is running | Done (example) |
| GET | `/api/bookings` | Lists all bookings | Done (example) |
| GET | `/api/bookings/:id` | One booking | Task 1 |
| POST | `/api/bookings` | Adds a booking | Task 2 |
| DELETE | `/api/bookings/:id` | Removes a booking | Task 3 |
| PUT | `/api/bookings/:id` | Changes a booking's status | Task 4 |

A booking looks like this:

```json
{
  "id": 1,
  "name": "Wanjiru Kamau",
  "phone": "0712345678",
  "service": "Box braids",
  "date": "2026-03-14",
  "status": "booked"
}
```

Errors are always JSON like `{ "error": "Booking not found" }`.

## Tasks

Read `src/app.js` first. The two example routes show the pattern. Look for the `TODO` comments.

1. **Get one booking.** `GET /api/bookings/:id` returns the booking, or `404` with an error if there is no booking with that id.
   Done when `node --test tests/01-get-one.test.js` passes.
2. **Add a booking.** `POST /api/bookings` with a JSON body `{ name, phone, service, date }`. Give it a new id (use `nextId()` from `src/data.js`) and `status: "booked"`. Reply `201` with the new booking.
   Send `400` with an error message if the name is missing, the phone is missing, or the phone is not a Kenyan number: `07XXXXXXXX` (10 digits) or `2547XXXXXXXX` (12 digits). Bonus: also accept the newer `01…` / `2541…` numbers.
   Done when `node --test tests/02-create.test.js` passes.
3. **Cancel (delete) a booking.** `DELETE /api/bookings/:id` removes it and replies `204` with no body, or `404` if it does not exist.
   Done when `node --test tests/03-delete.test.js` passes.
4. **Change the status.** `PUT /api/bookings/:id` with a body like `{ "status": "done" }`. Allowed statuses: `booked`, `done`, `cancelled`. Reply `200` with the updated booking, `400` for any other status, `404` if the booking does not exist.
   Done when `node --test tests/04-update.test.js` passes.
5. **Turn on CORS** with the `cors` package (already installed), so a website on another address can call your API.
   Done when the "task 5" test in `tests/05-middleware.test.js` passes.
6. **Log every request.** Finish the middleware in `src/middleware/logger.js` so it prints a line like `GET /api/bookings`, and use it in `src/app.js`.
   Done when the "task 6" test passes and you see the lines in the `npm run dev` terminal.
7. **Unknown routes.** Any route that does not exist answers `404` with JSON, not the default HTML page.
   Done when the "task 7" test passes.

**Finished?** Run `npm test`. You are done when it says `fail 0`.

### Trying your routes by hand

The browser can only do GET easily. For POST, PUT and DELETE, use a tool such as the free [Thunder Client](https://www.thunderclient.com) extension for VS Code, or `curl` in a terminal:

```bash
curl -X POST http://localhost:3000/api/bookings -H "Content-Type: application/json" -d "{\"name\":\"Njeri\",\"phone\":\"0798765432\",\"service\":\"Cornrows\",\"date\":\"2026-03-20\"}"
```

## Put it online (free)

You can host this API for free on [Render](https://render.com). What the free plan looked like when this README was written (December 2026). Always check the current details on [render.com/pricing](https://render.com/pricing) and [render.com/docs/free](https://render.com/docs/free), because free plans change.

- A free web service costs **$0/month** and has **512 MB of RAM**.
- It **goes to sleep after 15 minutes** with no visitors. The next visit wakes it up, which **takes about a minute**. This is normal for the free plan, so the first request after a break will be slow.
- Each account gets **750 free hours per month**. A sleeping service does not use hours.
- Render can restart a free service at any time. Our bookings live in memory, so **they reset to the 3 examples on every restart or sleep**. That is fine for a practice project.
- Render's docs say a payment method only matters if you go over the free bandwidth or build-minute limits. Without one, Render pauses your free services until the next month instead of charging you. We could not confirm from Render's pages whether sign-up asks for a card, so check that when you sign up.

Steps:

1. Push your finished code to GitHub.
2. Sign up at Render (you can sign in with GitHub).
3. Click **New** → **Web Service** and pick your repo.
4. Set:
   - **Runtime:** Node
   - **Build command:** `npm install`
   - **Start command:** `npm start`
   - **Instance type:** Free
5. Click **Create Web Service** and wait for the build. Render sets `PORT` for you; `src/server.js` already uses it.
6. Open `https://<your-service>.onrender.com/api/health`. You should see `{"status":"ok"}`.

## Using AI on this project

- **Ask the AI to explain and give hints, not to do the whole task.** Good: "What is a 404 and when should my API send one?" Bad: "Write my POST route."
- **Understand every line** you keep. If you can't explain it, ask, or rewrite it yourself.
- **Never paste secrets** (passwords, API keys, tokens, `.env` files) into an AI chat.
- Free tools are fine, for example [OpenCode](https://opencode.ai) or [GitHub Copilot Free](https://github.com/features/copilot).

This project has an `AGENTS.md` file. Many AI coding tools read it and will give you hints instead of full answers.

## Show it off

Edit the README of **your copy** and add:

1. A screenshot: `npm test` showing `fail 0`, or your browser showing `/api/bookings`.
2. Your live link, for example `https://<your-service>.onrender.com/api/bookings`.
3. Three lines on what you learned.

## License

MIT. See [LICENSE](LICENSE).
