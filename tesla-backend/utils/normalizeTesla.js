/**
 * Normalizes a Tesla listing object to a standard format.
 * @param {Object} listing - The Tesla listing object.
 * @returns {Object} Normalized Tesla listing.
*/

function normalizeTesla(listing) {
  return {
    title: `${listing.Year} Tesla ${listing.Model} ${listing.Trim}`,
    price: listing.Price,
    location: listing.City,
    source: "Tesla",
    url: `https://www.tesla.com/${listing.VIN}`,
    postedDate: new Date(),
    matchedKeywords: [],
  };
}

module.exports = { normalizeTesla };
