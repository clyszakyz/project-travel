import { useMemo, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Destinations from "./components/Destinations";
import HotelList from "./components/HotelList";
import Promo from "./components/Promo";
import Footer from "./components/Footer";
import HotelDetailModal from "./components/HotelDetailModal";
import hotels from "./data/hotels";

function App() {
  const [search, setSearch] = useState({
    destination: "",
    checkIn: "2026-12-12",
    checkOut: "2026-12-15",
    guests: "2 Dewasa, 1 Kamar",
  });
  const [activeCity, setActiveCity] = useState("");
  const [sort, setSort] = useState("recommended");
  const [rating, setRating] = useState("all");
  const [selectedHotel, setSelectedHotel] = useState(null);

  const filteredHotels = useMemo(() => {
    const keyword = (activeCity || search.destination).trim().toLowerCase();
    let result = hotels.filter((hotel) => {
      const matchesDestination = !keyword ||
        hotel.city.toLowerCase().includes(keyword) ||
        hotel.name.toLowerCase().includes(keyword) ||
        hotel.area.toLowerCase().includes(keyword);
      const matchesRating = rating === "all" || hotel.rating >= Number(rating);
      return matchesDestination && matchesRating;
    });

    if (sort === "low") result.sort((a, b) => a.price - b.price);
    if (sort === "high") result.sort((a, b) => b.price - a.price);
    if (sort === "rating") result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [activeCity, search.destination, rating, sort]);

  function handleSearch() {
    setActiveCity("");
    document.getElementById("hotel")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleDestinationSelect(city) {
    setActiveCity(city);
    setSearch((current) => ({ ...current, destination: city }));
    setRating("all");
    document.getElementById("hotel")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      <Header />
      <main>
        <Hero search={search} setSearch={setSearch} onSearch={handleSearch} />
        <Destinations onSelect={handleDestinationSelect} />
        <HotelList
          hotels={filteredHotels}
          city={activeCity || search.destination}
          sort={sort}
          setSort={setSort}
          rating={rating}
          setRating={setRating}
          onDetail={setSelectedHotel}
        />
        <Promo />
      </main>
      <Footer />
      <HotelDetailModal hotel={selectedHotel} onClose={() => setSelectedHotel(null)} />
    </>
  );
}

export default App;
