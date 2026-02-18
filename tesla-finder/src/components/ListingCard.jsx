/**
 * A card component to display Tesla listing details in a clean and modern design.
 * This component is used to show individual Tesla listings with an image, title, price, mileage, location, and source.
 * Props:
 * - imageUrl: URL of the listing image
 * - year: Year of the Tesla
 * - model: Model of the Tesla (e.g., Model 3, Model S)
 * - trim: Trim level of the Tesla (e.g., Long Range, Performance)
 * - price: Price of the Tesla listing
 * - mileage: Mileage of the Tesla
 * - location: Location of the Tesla listing
 * - source: Source of the Tesla listing (e.g., AutoTrader, Carvana)
 * 
 * Example usage:
 * <TeslaListingCard
 *   imageUrl="https://example.com/tesla.jpg"
 *   year={2020}
 *   model="Model 3"
 *   trim="Long Range"
 *   price={45000}
 *   mileage={15000}
 *   location="San Francisco, CA"
 *   source="Carvana"
 * />
 */
import React from "react";

function TeslaListingCard({
  imageUrl,
  year,
  model,
  trim,
  price,
  mileage,
  location,
  source,
  url
}) {
  return (
    <div
      style={{
        borderRadius: "12px",
        border: "1px solid #e5e7eb",
        padding: "16px",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        backgroundColor: "#ffffff",
        boxShadow: "0 4px 10px rgba(0,0,0,0.04)",
        width: "400px"
      }}
    >
      <a href={url} target="_blank" rel="noreferrer" style={{ textDecoration: "none", color: "inherit" }}>
        <div
          style={{
            borderRadius: "10px",
            overflow: "hidden",
            backgroundColor: "#f3f4f6",
            height: "auto",
            width: "auto"
          }}
        >
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={`${year} ${model}`}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : null}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          
          <div style={{ fontWeight: 600, fontSize: "1rem" }}>
              {year} Tesla {model} {trim && `• ${trim}`}
          </div>

          <div style={{ color: "#111827", fontWeight: 600, fontSize: "0.95rem" }}>
            ${price?.toLocaleString()}
          </div>

          <div style={{ color: "#6b7280", fontSize: "0.85rem" }}>
            {mileage?.toLocaleString()} miles • {location}
          </div>
          
          <div style={{ color: "#9ca3af", fontSize: "0.8rem" }}>
            Source: {source}
          </div>               
          
        </div>
      </a>
      
      
    </div>
  );
}

export default TeslaListingCard;
