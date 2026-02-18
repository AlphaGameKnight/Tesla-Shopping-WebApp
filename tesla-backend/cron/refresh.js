/**
 * This cron job runs every hour to refresh the Craigslist listings in the database.
 * It calls the scrapeCraigslist function to fetch the latest listings and update the database accordingly.
 * Make sure to run this script alongside your main server to keep the listings up-to-date.
 * You can start this cron job by running `node cron/refresh.js` in your terminal.
 * Note: Ensure that your MongoDB connection is properly configured in the scrapeCraigslist function for this to work effectively.
 * You can adjust the cron schedule as needed. The current schedule "0 * * * *" means it will run at the top of every hour.
 * For more information on cron scheduling, refer to the node-cron documentation: https://www.npmjs.com/package/node-cron
 * This is a simple implementation and can be enhanced with error handling, logging, and notifications as needed. 
 */

import cron from "node-cron";
import { scrapeCraigslist } from "../scrapers/craigslist.js";

cron.schedule("0 * * * *", async () => {
  console.log("Refreshing Craigslist listings...");
  await scrapeCraigslist();
});
