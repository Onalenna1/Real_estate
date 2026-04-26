import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { BrowserRouter as Router, Routes, Route, Link, useParams } from "react-router-dom";

// --- Mock Data ---
const DATA = [
  { id: 1, title: "Modern Family House", price: 1250000, location: "Pretoria", beds: 3, image: "https://source.unsplash.com/800x600/?modern-house" },
  { id: 2, title: "Luxury Apartment", price: 850000, location: "Johannesburg", beds: 2, image: "https://source.unsplash.com/800x600/?luxury-apartment" },
  { id: 3, title: "Cozy Cottage", price: 650000, location: "Cape Town", beds: 2, image: "https://source.unsplash.com/800x600/?cottage" },
  { id: 4, title: "Urban Loft", price: 990000, location: "Pretoria", beds: 1, image: "https://source.unsplash.com/800x600/?loft" },
];

// --- Utils ---
const currency = (n) => `R${n.toLocaleString()}`;

// --- Navbar ---
function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-white shadow-sm sticky top-0 z-50">
      <Link to="/" className="text-2xl font-bold">EstatePro</Link>
      <div className="hidden md:flex gap-8">
        <Link to="/">Home</Link>
        <a href="#listings">Listings</a>
      </div>
      <button onClick={() => setOpen(!open)} className="md:hidden">☰</button>
      {open && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-md p-4 flex flex-col gap-4 md:hidden">
          <Link to="/">Home</Link>
          <a href="#listings">Listings</a>
        </div>
      )}
    </nav>
  );
}

// --- Filters ---
function Filters({ query, setQuery, location, setLocation, maxPrice, setMaxPrice }) {
  return (
    <div className="grid gap-4 md:grid-cols-4 mb-8">
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search title..." className="p-2 border rounded" />
      <select value={location} onChange={(e) => setLocation(e.target.value)} className="p-2 border rounded">
        <option value="">All Locations</option>
        <option>Pretoria</option>
        <option>Johannesburg</option>
        <option>Cape Town</option>
      </select>
      <input type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max Price" className="p-2 border rounded" />
      <button onClick={() => { setQuery(""); setLocation(""); setMaxPrice(""); }} className="bg-black text-white rounded">Reset</button>
    </div>
  );
}

// --- Card ---
function Card({ p, toggleFav, isFav }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow hover:shadow-lg overflow-hidden">
      <img src={p.image} className="w-full h-52 object-cover" />
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-semibold text-lg">{p.title}</h4>
            <p className="text-sm text-gray-500">{p.location} • {p.beds} beds</p>
          </div>
          <button onClick={() => toggleFav(p.id)} className="text-xl">{isFav ? "❤️" : "🤍"}</button>
        </div>
        <p className="text-blue-600 font-bold mt-2">{currency(p.price)}</p>
        <Link to={`/property/${p.id}`} className="block mt-3 text-center bg-black text-white py-2 rounded">View Details</Link>
      </div>
    </motion.div>
  );
}

// --- Home Page ---
function Home({ favs, toggleFav }) {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const filtered = useMemo(() => {
    return DATA.filter(p =>
      (!query || p.title.toLowerCase().includes(query.toLowerCase())) &&
      (!location || p.location === location) &&
      (!maxPrice || p.price <= Number(maxPrice))
    );
  }, [query, location, maxPrice]);

  return (
    <>
      <section className="relative h-[60vh] flex items-center justify-center text-white text-center">
        <img src="https://source.unsplash.com/1600x900/?real-estate" className="absolute w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative">
          <h1 className="text-4xl md:text-6xl font-bold">Find Your Dream Home</h1>
        </div>
      </section>

      <section id="listings" className="p-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Listings</h2>

        <Filters
          query={query} setQuery={setQuery}
          location={location} setLocation={setLocation}
          maxPrice={maxPrice} setMaxPrice={setMaxPrice}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(p => (
            <Card key={p.id} p={p} toggleFav={toggleFav} isFav={favs.includes(p.id)} />
          ))}
        </div>
      </section>
    </>
  );
}

// --- Details Page ---
function Details({ favs, toggleFav }) {
  const { id } = useParams();
  const property = DATA.find(p => p.id === Number(id));
  if (!property) return <p className="p-6">Not found</p>;

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <img src={property.image} className="w-full h-80 object-cover rounded" />
      <h1 className="text-3xl font-bold mt-4">{property.title}</h1>
      <p className="text-gray-500">{property.location} • {property.beds} beds</p>
      <p className="text-blue-600 text-xl font-bold mt-2">{currency(property.price)}</p>
      <button onClick={() => toggleFav(property.id)} className="mt-4 bg-black text-white px-4 py-2 rounded">
        {favs.includes(property.id) ? "Remove from Favorites" : "Add to Favorites"}
      </button>
    </div>
  );
}

// --- App ---
export default function App() {
  const [favs, setFavs] = useState(() => JSON.parse(localStorage.getItem("favs") || "[]"));

  const toggleFav = (id) => {
    const updated = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id];
    setFavs(updated);
    localStorage.setItem("favs", JSON.stringify(updated));
  };

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home favs={favs} toggleFav={toggleFav} />} />
        <Route path="/property/:id" element={<Details favs={favs} toggleFav={toggleFav} />} />
      </Routes>
      <footer className="bg-black text-white text-center py-6 mt-10">© 2026 EstatePro</footer>
    </Router>
  );
}
