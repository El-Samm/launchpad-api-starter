// Our "database" for now: a plain array in memory.
// It resets every time the server restarts. That is fine for learning.

const seed = [
  {
    id: 1,
    name: "Wanjiru Kamau",
    phone: "0712345678",
    service: "Box braids",
    date: "2026-03-14",
    status: "booked",
  },
  {
    id: 2,
    name: "Achieng Otieno",
    phone: "254722334455",
    service: "Manicure",
    date: "2026-03-14",
    status: "booked",
  },
  {
    id: 3,
    name: "Mutua Kilonzo",
    phone: "0733445566",
    service: "Haircut and shave",
    date: "2026-03-15",
    status: "done",
  },
];

export const bookings = [];

let lastId = 0;

// Gives the next free id: 4, 5, 6, ...
export function nextId() {
  lastId += 1;
  return lastId;
}

// Puts the 3 example bookings back. The tests call this before each test.
export function resetBookings() {
  bookings.length = 0;
  for (const booking of seed) bookings.push({ ...booking });
  lastId = seed.length;
}

resetBookings();
