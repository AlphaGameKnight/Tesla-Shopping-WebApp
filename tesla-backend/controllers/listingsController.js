/**
 * Listings Controller
 * Handles business logic for vehicle listings.
 * @module controllers/listingsController
 */

import Listing from "../models/Listing.js";

// GET /api/listings
async function getListings(req, res) {
  try {
    const listings = await Listing.find().sort({ postedDate: -1 });
    res.json(listings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch listings" });
  }
}

// POST /api/listings/seed
async function seedListings(req, res) {
  try {
    const data = require("../data/teslaSeed.json");
    await Listing.insertMany(data);
    res.json({ message: "Seed data inserted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to seed listings" });
  }
}

module.exports = { getListings, seedListings };
