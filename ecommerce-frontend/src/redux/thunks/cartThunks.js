// Cart is managed entirely client-side (Redux + localStorage) until checkout,
// at which point orderThunks.js sends the cart contents to the backend.
// Kept as its own file to match the required folder structure /
// to hold future server-synced cart logic (e.g. saved carts per user).
export {};
