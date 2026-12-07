// Helper for the tests: starts the app on a free port (port 0 means
// "any free port") and gives back the base URL. Not a test file itself.
import { app } from "../src/app.js";

export function startApp() {
  return new Promise((resolve) => {
    const server = app.listen(0, () => {
      const { port } = server.address();
      resolve({
        url: `http://localhost:${port}`,
        close: () =>
          new Promise((done) => {
            server.closeAllConnections();
            server.close(done);
          }),
      });
    });
  });
}

// Small helper for sending JSON.
export function sendJson(url, method, body) {
  return fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}
