// TODO (task 6): a request logger middleware.
//
// A middleware is a function (req, res, next). Express calls it for every request.
// Make this one print a line like:
//
//   GET /api/bookings
//
// using console.log, then call next() so Express moves on to the route.
// Then add it to the app in src/app.js with app.use(logger).
//
// Bonus: also print the status code and how long the request took.
// Look at res.on("finish", ...) and Date.now().

export function logger(req, res, next) {
  next();
}
