/**
 * Fetch Tesla car listings from the backend API.
 * @param {string} keywords - Keywords to search for.
 * @param {Object} filters - Filters including maxPrice, model, and minYear.
 * @returns {Promise<Array>} Array of Tesla car listings.
 */

import axios from "axios";
const API_URL = "http://localhost:5000/api/listings";

export async function getListings() {
  const response = await axios.get(API_URL);
  return response.data;
}
