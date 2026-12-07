import { app } from "./app.js";

// Hosts like Render tell us which port to use in process.env.PORT.
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Bookings API running on http://localhost:${port}`);
  console.log(`Try http://localhost:${port}/api/health`);
});
