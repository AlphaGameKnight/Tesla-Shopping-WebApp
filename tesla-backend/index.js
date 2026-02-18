import express from "express";
import mongoose from "mongoose";
import listingsRoute from "./routes/listings.js";
import { scrapeCraigslist } from "./scrapers/craigslist.js";
import dotenv from "dotenv";
import cors from "cors";
import axios from "axios";
import { load } from "cheerio";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

/* Routes */

// Listings API route
app.use("/api/listings", listingsRoute);

// Craigslist scraping route (for testing/debugging purposes)
app.get("/api/scrape/craigslist", async (req, res) => {
  const data = await scrapeCraigslist();
  res.json({ success: true, count: data.length });
});

// Debug route to fetch raw Craigslist HTML (to verify CORS issues)
app.get("/api/debug/craigslist", async (req, res) => {
  try {
    const url = "https://sfbay.craigslist.org/search/cta?query=tesla";
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    }); // Send raw HTML back to browser
    res.send(data);
    console.log("HTML length:", data.length);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching Craigslist HTML");
  }
});

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

app.listen(process.env.PORT, () => {
  console.log(`Backend running on port ${process.env.PORT}`);
});
