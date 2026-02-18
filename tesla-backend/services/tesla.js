/**
 * @description Fetches used Tesla Model 3 cars from Tesla's inventory.
 * @returns {Promise<Array>} Array of Tesla car listings.
 * @module services/tesla
 * Currently NOT working due to Tesla Inventory API changes.
 */

import createTeslaInventory from "tesla-inventory";

const fetcher = (url) => fetch(url).then((res) => res.text());
const teslaInventory = createTeslaInventory(fetcher);
async function fetchTeslaCars() {
  const results = await teslaInventory("us", {
    model: "m3",
    condition: "used",
    arrangeby: "Price",
    order: "asc",
  });
  return results;
}
module.exports = { fetchTeslaCars };
