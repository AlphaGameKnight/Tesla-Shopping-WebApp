/**
 * Listings Routes
 * Handles routes related to vehicle listings.
 * @module routes/listings
 */

import express from "express";
import Listing from "../models/Listing.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const listings = await Listing.find().sort({ createdAt: -1 });
  res.json(listings);
});

export default router;
