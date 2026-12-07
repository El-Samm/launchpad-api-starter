import express from "express";
import { bookings } from "./data.js";

export const app = express();

// Lets us read JSON sent in the body of POST and PUT requests (req.body).
app.use(express.json());

// TODO (task 5): allow the front end to call this API from another address.
//   import cors from "cors";  then  app.use(cors());

// TODO (task 6): use the logger from ./middleware/logger.js

// ---------------------------------------------------------------
// Example routes. These are already done. Read them first.
// ---------------------------------------------------------------

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/bookings", (req, res) => {
  res.json(bookings);
});

// ---------------------------------------------------------------
// Your routes go below. See the task list in README.md.
// ---------------------------------------------------------------

// TODO (task 1): GET /api/bookings/:id
//   Hint: req.params.id is a string. Turn it into a number with Number().
//   Not found? res.status(404).json({ error: "Booking not found" })

// TODO (task 2): POST /api/bookings

// TODO (task 3): DELETE /api/bookings/:id

// TODO (task 4): PUT /api/bookings/:id

// TODO (task 7): unknown routes. This must be the LAST app.use in the file.

export default app;
