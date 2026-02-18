/**
 * ListingGrid component to display a grid of Tesla listings.
 * Props:
 * - listings: An array of Tesla listing objects, where each object should contain the necessary data for a TeslaListingCard.
 */

import TeslaListingCard from "./ListingCard";

function ListingGrid({ listings }) {
    return (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "16px" }}>
            {listings.map((listing, index) => (
                <TeslaListingCard key={index} {...listing} />
            ))}
        </div>
    );
}

export default ListingGrid;