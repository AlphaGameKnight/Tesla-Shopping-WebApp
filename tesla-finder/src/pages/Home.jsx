import { useEffect, useState } from "react";
import { getListings } from "../api/listings";
import TeslaListingCard from "../components/ListingCard";
import Model3PlaceholderImg from "../assets/TeslaModel3Placeholder.webp";
import ListingGrid from "../components/ListingGrid";

export default function Home() {
  const [listings, setListings] = useState([]);
  useEffect(() => {
    async function load() {
      const data = await getListings();
      setListings(data);
    }
    load();
  }, []);
  return (
    <div style={{ padding: "20px" }}>
      <h1>Home Page</h1>
      <p>Welcome to the Tesla Finder app!</p>
      <h2>Listings:</h2>
      {" "}
      {listings.length === 0 && <p>Loading...</p>}{" "}

      <ListingGrid listings={listings} />
      {listings.map((listing) => (
        <div key={listing._id} style={{ marginBottom: "20px" }}>
          
          <TeslaListingCard
              imageUrl={Model3PlaceholderImg}
              year={listing.year}
              model={listing.model}
              trim={listing.trim}
              price={listing.price}
              mileage={listing.mileage}
              location={listing.location}
              source={listing.source}
              url={listing.url}
          />

        </div>
      ))}{" "}

    </div>
  );
}
