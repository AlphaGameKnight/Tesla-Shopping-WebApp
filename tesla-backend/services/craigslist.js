/**
 * Fetch Tesla listings from Craigslist RSS feed for a given city.
 * @param {string} city - The Craigslist city subdomain (e.g., "pensacola").
 * @returns {Promise<Array>} Array of Tesla listings from Craigslist.
 * @module services/craigslist
 * Currently NOT working due to CORS issues with RSS feed fetching.
 */

import axios from "axios";
import { load } from "cheerio";
import Listing from "../models/Listing.js";

export async function fetchCraigslistTesla(city = "sfbay") {
  const url = `https://${city}.craigslist.org/search/cta?query=tesla`;

  const { data } = await axios.get(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }
  });

  const $ = load(data);
  const rows = $(".result-row");
  const results = [];

  for (let i = 0; i < rows.length; i++) {
    const el = rows[i];

    const title = $(el).find(".result-title").text();
    const price = $(el).find(".result-price").text().replace("$", "");
    const link = $(el).find(".result-title").attr("href");

    // Fetch listing page for image
    const { data: listingHtml } = await axios.get(link, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      }
    });

    const $$ = load(listingHtml);

    const imageUrl =
      $$("#thumbs img").first().attr("src") ||
      $$(".swiper-slide img").first().attr("src") ||
      null;

    results.push({
      title,
      price: Number(price),
      url: link,
      imageUrl,
      source: "Craigslist"
    });
  }

  await Listing.deleteMany({ source: "Craigslist" });
  await Listing.insertMany(results);

  return results;
}

