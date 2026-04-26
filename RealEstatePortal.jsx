import { useState } from "react";

const properties = [
  {
    id: 1,
    title: "The Ridgeline — Serene Modern Estate",
    location: "Waterkloof Ridge, Pretoria",
    price: "R 6,450,000",
    priceNote: "",
    beds: 4, baths: 3, size: "380 m²",
    tag: "New Listing", tagType: "new",
    featured: true,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80",
    extras: ["Pool", "4-Car Garage"],
    type: "House",
  },
  {
    id: 2,
    title: "Cedarwood Townhouse",
    location: "Menlyn, Pretoria",
    price: "R 22,500",
    priceNote: "/ month",
    beds: 3, baths: 2, size: "210 m²",
    tag: "For Rent", tagType: "rent",
    featured: false,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80",
    extras: [],
    type: "Townhouse",
  },
  {
    id: 3,
    title: "Ivory Garden Cottage",
    location: "Lynnwood Glen, Pretoria",
    price: "R 2,850,000",
    priceNote: "",
    beds: 3, baths: 2, size: "178 m²",
    tag: "For Sale", tagType: "sale",
    featured: false,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
    extras: ["Garden"],
    type: "House",
  },
  {
    id: 4,
    title: "Alto View Apartment",
    location: "Hatfield, Pretoria",
    price: "R 1,395,000",
    priceNote: "",
    beds: 2, baths: 1, size: "95 m²",
    tag: "For Sale", tagType: "sale",
    featured: false,
    image: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80",
    extras: [],
    type: "Apartment",
  },
  {
    id: 5,
    title: "The Palladian — Heritage Manor",
    location: "Irene, Centurion",
    price: "R 45,000",
    priceNote: "/ month",
    beds: 5, baths: 4, size: "520 m²",
    tag: "For Rent", tagType: "rent",
    featured: false,
    image: "https://images.unsplash.com/photo-1523217582562-09d0def993a6?w=600&q=80",
    extras: ["Pool", "Garden"],
    type: "Villa",
  },
  {
    id: 6,
    title: "Linden Row Townhouse",
    location: "Moreleta Park, Pretoria",
    price: "R 3,200,000",
    priceNote: "",
    beds: 4, baths: 3, size: "280 m²",
    tag: "New Listing", tagType: "new",
    featured: false,
    image: "https://images.unsplash.com/photo-1449844908441-8829872d2607?w=600&q=80",
    extras: ["Garage"],
    type: "Townhouse",
  },
];

const tagStyles = {
  new: "border-[#C9A96E] text-[#C9A96E] bg-[#C9A96E]/10",
  rent: "border-[#4A7BD4] text-[#4A7BD4] bg-[#4A7BD4]/10",
  sale: "border-[#34B478] text-[#34B478] bg-[#34B478]/10",
};

const types = ["All", "House", "Apartment", "Townhouse", "Villa"];
const tabs = ["Buy", "Rent", "Sell", "Estimate Value"];

function PropertyCard({ p, saved, onSave }) {
  return (
    <div className={`group bg-[#141414] overflow-hidden cursor-pointer transition-transform duration-300 hover:-translate-y-0.5 ${p.featured ? "col-span-2" : ""}`}>
      {/* Image */}
      <div className={`relative overflow-hidden ${p.featured ? "h-[300px]" : "h-[220px]"}`}>
        <img
          src={p.image}
          alt={p.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {/* Badge */}
        <span className={`absolute top-3 left-3 text-[9px] tracking-[2px] uppercase px-2.5 py-1 border ${tagStyles[p.tagType]}`}>
          {p.tag}
        </span>
        {/* Save */}
        <button
          onClick={() => onSave(p.id)}
          className="absolute top-3 right-3 bg-black/60 border border-white/10 text-[#6B6B6B] w-8 h-8 flex items-center justify-center text-sm transition-all duration-200 hover:border-[#C9A96E] hover:text-[#C9A96E]"
        >
          {saved ? "♥" : "♡"}
        </button>
      </div>

      {/* Body */}
      <div className="p-5">
        <div className={`font-['Cormorant_Garamond'] font-light text-[#C9A96E] mb-1 ${p.featured ? "text-3xl" : "text-2xl"}`}>
          {p.price}
          {p.priceNote && <span className="text-sm text-[#A09990] font-['DM_Sans'] font-light ml-1">{p.priceNote}</span>}
        </div>
        <div className="text-[13px] font-medium text-[#E8E2D9] mb-1 truncate">{p.title}</div>
        <div className="flex items-center gap-1.5 text-[11px] text-[#6B6B6B] tracking-[0.5px] mb-4">
          <span className="w-1 h-1 rounded-full bg-[#C9A96E] flex-shrink-0" />
          {p.location}
        </div>
        {/* Specs */}
        <div className="flex gap-4 border-t border-white/[0.06] pt-3">
          <span className="text-[11px] text-[#A09990]">🛏 {p.beds} Beds</span>
          <span className="text-[11px] text-[#A09990]">🚿 {p.baths} Baths</span>
          <span className="text-[11px] text-[#A09990]">📐 {p.size}</span>
          {p.extras.map((e) => (
            <span key={e} className="text-[11px] text-[#A09990]">✦ {e}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("Buy");
  const [activeType, setActiveType] = useState("All");
  const [savedIds, setSavedIds] = useState(new Set());
  const [activePage, setActivePage] = useState(1);
  const [sortBy, setSortBy] = useState("Newest First");

  const toggleSave = (id) => {
    setSavedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const filtered = activeType === "All" ? properties : properties.filter((p) => p.type === activeType);

  return (
    <div className="min-h-screen bg-[#0E0E0E] text-[#E8E2D9] font-['DM_Sans']"
         style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #0E0E0E; }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .marquee-inner { display: inline-flex; animation: marquee 30s linear infinite; }
      `}</style>

      {/* ── NAV ─────────────────────────────────────────────── */}
      <nav className="flex items-center justify-between px-10 py-5 border-b border-white/[0.06] sticky top-0 z-50 bg-[#0E0E0E]/95 backdrop-blur-md">
        <div className="font-['Cormorant_Garamond'] text-[22px] font-light tracking-[3px] text-[#C9A96E]">
          HAVN<em className="text-[#E8E2D9]">haus</em>
        </div>
        <div className="flex gap-8">
          {["Buy", "Rent", "Sell", "Commercial", "Agents"].map((l) => (
            <a key={l} href="#"
               className={`text-[11px] tracking-[1.5px] uppercase no-underline transition-colors duration-200 ${l === "Buy" ? "text-[#C9A96E]" : "text-[#6B6B6B] hover:text-[#C9A96E]"}`}>
              {l}
            </a>
          ))}
        </div>
        <button className="border border-[#C9A96E] text-[#C9A96E] px-5 py-2 text-[11px] tracking-[2px] uppercase bg-transparent hover:bg-[#C9A96E] hover:text-[#0E0E0E] transition-all duration-200">
          List Property
        </button>
      </nav>

      {/* ── HERO ────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 gap-16 px-10 py-16 items-center min-h-[380px] relative">
        <div className="absolute right-0 top-0 w-1/2 h-full pointer-events-none"
             style={{ background: "linear-gradient(135deg, rgba(201,169,110,0.03) 0%, transparent 60%)" }} />
        <div>
          <p className="text-[10px] tracking-[4px] uppercase text-[#C9A96E] mb-4">Curated Residential Properties</p>
          <h1 className="font-['Cormorant_Garamond'] text-[52px] font-light leading-[1.1] mb-5">
            Find where<br />you <em className="text-[#C9A96E]">belong</em>
          </h1>
          <p className="text-[#A09990] leading-[1.7] font-light max-w-md mb-8 text-sm">
            Discover exceptional homes across the city — from intimate garden apartments to expansive family estates, matched to your life.
          </p>
          <div className="flex gap-8">
            {[["4,800+", "Active Listings"], ["98%", "Client Satisfaction"], ["12yr", "In the Market"]].map(([n, l]) => (
              <div key={l}>
                <div className="font-['Cormorant_Garamond'] text-3xl font-light text-[#C9A96E]">{n}</div>
                <div className="text-[10px] tracking-[2px] uppercase text-[#6B6B6B] mt-1">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── SEARCH BAR ──────────────────────────────────────── */}
      <div className="mx-10 mb-12 bg-[#1C1C1C] border border-[rgba(201,169,110,0.15)] p-7">
        {/* Tabs */}
        <div className="flex gap-0 border-b border-white/[0.06] mb-6">
          {tabs.map((t) => (
            <button key={t} onClick={() => setActiveTab(t)}
                    className={`bg-none border-none px-6 py-2.5 text-[11px] tracking-[2px] uppercase cursor-pointer border-b-2 -mb-px transition-all duration-200 font-['DM_Sans'] ${
                      activeTab === t
                        ? "text-[#C9A96E] border-[#C9A96E]"
                        : "text-[#6B6B6B] border-transparent hover:text-[#A09990]"
                    }`}>
              {t}
            </button>
          ))}
        </div>
        {/* Search Row */}
        <div className="grid gap-px bg-white/[0.06]" style={{ gridTemplateColumns: "2fr 1fr 1fr 1fr auto" }}>
          {[
            { label: "Location", el: <input type="text" placeholder="Suburb, city or postcode" className="bg-transparent border-none text-[#E8E2D9] font-['DM_Sans'] text-[13px] outline-none w-full" /> },
            { label: "Property Type", el: <select className="bg-[#242424] border-none text-[#E8E2D9] font-['DM_Sans'] text-[13px] outline-none w-full cursor-pointer"><option>Any Type</option><option>House</option><option>Apartment</option><option>Townhouse</option><option>Villa</option></select> },
            { label: "Price Range", el: <select className="bg-[#242424] border-none text-[#E8E2D9] font-['DM_Sans'] text-[13px] outline-none w-full cursor-pointer"><option>Any Price</option><option>Under R1.5M</option><option>R1.5M – R3M</option><option>R3M – R6M</option><option>R6M+</option></select> },
            { label: "Bedrooms", el: <select className="bg-[#242424] border-none text-[#E8E2D9] font-['DM_Sans'] text-[13px] outline-none w-full cursor-pointer"><option>Any</option><option>1+</option><option>2+</option><option>3+</option><option>4+</option></select> },
          ].map(({ label, el }) => (
            <div key={label} className="bg-[#242424] p-3.5 px-5 flex flex-col gap-1">
              <label className="text-[9px] tracking-[2px] uppercase text-[#6B6B6B]">{label}</label>
              {el}
            </div>
          ))}
          <button className="bg-[#C9A96E] border-none px-7 text-[#0E0E0E] text-[11px] tracking-[2px] uppercase font-['DM_Sans'] font-medium cursor-pointer hover:bg-[#E8D5B0] transition-colors whitespace-nowrap">
            Search
          </button>
        </div>
      </div>

      {/* ── MARQUEE ─────────────────────────────────────────── */}
      <div className="border-t border-b border-white/[0.06] py-3.5 overflow-hidden whitespace-nowrap bg-[#141414]">
        <div className="marquee-inner">
          {[...Array(2)].map((_, gi) =>
            ["Waterfront Estates", "Urban Apartments", "Garden Cottages", "Gated Communities", "Heritage Homes", "New Developments", "Penthouse Living", "Family Clusters"].map((item) => (
              <span key={`${gi}-${item}`} className="text-[10px] tracking-[3px] uppercase text-[#6B6B6B] px-10">
                {item} <span className="text-[#C9A96E]">◆</span>
              </span>
            ))
          )}
        </div>
      </div>

      {/* ── FILTERS ─────────────────────────────────────────── */}
      <div className="px-10 py-6 flex items-center gap-3 flex-wrap">
        <span className="text-[10px] tracking-[2px] uppercase text-[#6B6B6B] mr-2">Filter</span>
        {types.map((t) => (
          <button key={t} onClick={() => setActiveType(t)}
                  className={`border px-3.5 py-1.5 text-[11px] tracking-[1px] cursor-pointer transition-all duration-200 font-['DM_Sans'] bg-transparent ${
                    activeType === t
                      ? "border-[#C9A96E] text-[#C9A96E] bg-[#C9A96E]/5"
                      : "border-white/[0.06] text-[#A09990] hover:border-[#C9A96E] hover:text-[#C9A96E]"
                  }`}>
            {t}
          </button>
        ))}
        {["Pet Friendly", "Pool", "Garden"].map((f) => (
          <button key={f}
                  className="border border-white/[0.06] text-[#A09990] px-3.5 py-1.5 text-[11px] tracking-[1px] cursor-pointer transition-all duration-200 font-['DM_Sans'] bg-transparent hover:border-[#C9A96E] hover:text-[#C9A96E]">
            {f}
          </button>
        ))}
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
                className="ml-auto bg-[#1C1C1C] border border-white/[0.06] text-[#A09990] px-3.5 py-1.5 text-[11px] tracking-[1px] font-['DM_Sans'] outline-none cursor-pointer">
          <option>Newest First</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Most Popular</option>
        </select>
      </div>

      {/* Results Meta */}
      <div className="px-10 pb-5 flex items-center justify-between">
        <p className="text-xs text-[#6B6B6B] tracking-[1px]">
          <span className="text-[#E8E2D9]">{filtered.length}</span> properties found
        </p>
      </div>

      {/* ── LISTINGS ────────────────────────────────────────── */}
      <div className="px-10 pb-16 grid gap-0.5" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        {filtered.map((p) => (
          <PropertyCard key={p.id} p={p} saved={savedIds.has(p.id)} onSave={toggleSave} />
        ))}
      </div>

      {/* ── PAGINATION ──────────────────────────────────────── */}
      <div className="flex items-center gap-2 justify-center pb-12">
        {["‹", 1, 2, 3, "…", 18, "›"].map((p, i) => (
          <button key={i}
                  onClick={() => typeof p === "number" && setActivePage(p)}
                  className={`border w-9 h-9 flex items-center justify-center text-xs cursor-pointer transition-all duration-200 font-['DM_Sans'] bg-transparent ${
                    activePage === p
                      ? "border-[#C9A96E] text-[#C9A96E] bg-[#C9A96E]/[0.06]"
                      : p === "…"
                      ? "border-transparent text-[#6B6B6B] cursor-default"
                      : "border-white/[0.06] text-[#A09990] hover:border-[#C9A96E] hover:text-[#C9A96E]"
                  }`}>
            {p}
          </button>
        ))}
      </div>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer className="bg-[#141414] border-t border-white/[0.06] px-10 py-10 grid gap-10"
              style={{ gridTemplateColumns: "1.5fr 1fr 1fr 1fr" }}>
        <div>
          <div className="font-['Cormorant_Garamond'] text-xl font-light tracking-[3px] text-[#C9A96E] mb-3">HAVNhaus</div>
          <p className="text-xs text-[#6B6B6B] leading-[1.8] max-w-[240px]">
            Connecting people with exceptional homes across South Africa since 2013.
          </p>
        </div>
        {[
          { heading: "Explore", links: ["Buy a Property", "Rent a Home", "Sell with Us", "New Developments", "Commercial"] },
          { heading: "Company", links: ["About HAVNhaus", "Our Agents", "Careers", "Press", "Contact"] },
          { heading: "Resources", links: ["Bond Calculator", "Market Reports", "Area Guides", "Buyer's Guide", "FAQ"] },
        ].map(({ heading, links }) => (
          <div key={heading}>
            <div className="text-[10px] tracking-[3px] uppercase text-[#A09990] mb-4">{heading}</div>
            <div className="flex flex-col gap-2.5">
              {links.map((l) => (
                <a key={l} href="#" className="text-[#6B6B6B] no-underline text-xs hover:text-[#C9A96E] transition-colors duration-200">{l}</a>
              ))}
            </div>
          </div>
        ))}
        <div className="col-span-4 border-t border-white/[0.06] pt-6 flex justify-between items-center">
          <span className="text-[11px] text-[#6B6B6B] tracking-[1px]">© 2026 HAVNhaus (Pty) Ltd — All rights reserved</span>
          <span className="text-[11px] text-[#6B6B6B]">Privacy · Terms · PAIA Manual</span>
        </div>
      </footer>
    </div>
  );
}
