/**
 * Listing Model
 * @description Mongoose schema and model for Tesla car listings.
 * @module models/Listing
 */

import mongoose from "mongoose";

const ListingSchema = new mongoose.Schema({
  title: String,
  price: Number,
  mileage: Number,
  location: String,
  url: String,
  imageUrl: String,
  source: { type: String, default: "Craigslist" },
  createdAt: { type: Date, default: Date.now },
  matchedKeywords: [String]
});

const Listing = mongoose.model("Listing", ListingSchema);

export default Listing;