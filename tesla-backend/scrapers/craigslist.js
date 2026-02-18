/**
 * Scrapes Tesla listings from Craigslist.
 * Uses Axios to fetch HTML and Cheerio to parse it.
 * Extracts title, price, URL, and image for each listing.
 * Saves the listings to MongoDB using the Listing model.
 * Example usage:
 * scrapeCraigslist().then(listings => console.log(listings));
 * Note: This scraper is specific to the Pensacola Craigslist site and may need adjustments for other locations or if Craigslist changes its HTML structure.
 */

import axios from "axios";
import { load } from "cheerio";
import Listing from "../models/Listing.js";

const BASE = "https://sfbay.craigslist.org";

export async function scrapeCraigslist() {
    const searchUrl = `${BASE}/search/pittsburg-ca/cta?lat=38.009&lon=-121.928&query=tesla&search_distance=15&sort=priceasc#search=2~gallery~0`;

    const { data } = await axios.get(searchUrl);
    const $ = load(data);

    const results = [];

    const rows = $(".result-row");

    for (let i = 0; i < rows.length; i++) {
        const el = rows[i];

        const title = $(el).find(".result-title").text();
        const price = $(el).find(".result-price").text().replace("$", "");
        const link = $(el).find(".result-title").attr("href");

        // Fetch listing page for image
        const { data: listingHtml } = await axios.get(link);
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

    // Save to MongoDB
    await Listing.deleteMany({ source: "Craigslist" });
    await Listing.insertMany(results);

    return results;
}
