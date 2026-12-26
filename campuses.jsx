import React, { useMemo, useState } from "react";
import "../styles/campuses.css";

const CAMPUSES = [
  {
    id: "al-huda",
    name: "Al Huda Campus (North Khi-Power House)",
    address: "North Karachi 11A near Power House Chowrangi, Karachi",
    area: "North Karachi",
    lat: 24.9725,
    lng: 67.0642,
  },
  {
    id: "al-aqsa",
    name: "Al-Aqsa Campus (Gulshan-e-Iqbal)",
    address: "Gulshan-e-Iqbal 13D, Karachi",
    area: "Gulshan-e-Iqbal",
    lat: 24.9296,
    lng: 67.0972,
  },
  {
    id: "anjuman-complex",
    name: "Anjuman Complex Campus (Sakhi Hasan)",
    address: "North Nazimabad block K near Sakhi Hasan Chowrangi, Karachi",
    area: "North Nazimabad",
    lat: 24.9488,
    lng: 67.0475,
  },
  {
    id: "askari-degree",
    name: "Askari Degree College (Bahadurabad)",
    address: "Bahadurabad, Karachi",
    area: "Bahadurabad",
    lat: 24.8825,
    lng: 67.0695,
  },
  {
    id: "korangi-hub",
    name: "Korangi Youth Campus",
    address: "Sector 31-A, Korangi Industrial Area, Karachi",
    area: "Korangi",
    lat: 24.8326,
    lng: 67.1364,
  },
  {
    id: "shah-faisal",
    name: "Shah Faisal Colony Campus",
    address: "Shah Faisal Town, Main Shahrah-e-Faisal, Karachi",
    area: "Shah Faisal",
    lat: 24.8888,
    lng: 67.1525,
  },
];

function getMapsUrl(campus) {
  const query = encodeURIComponent(`${campus.name}, ${campus.address}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

export default function Campuses({ onNavigate = () => {} }) {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(CAMPUSES[0].id);
  const [zoom, setZoom] = useState(11);

  const filteredCampuses = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CAMPUSES;
    return CAMPUSES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.address.toLowerCase().includes(q) ||
        c.area.toLowerCase().includes(q)
    );
  }, [query]);

  const activeCampus =
    filteredCampuses.find((c) => c.id === selectedId) ||
    filteredCampuses[0] ||
    CAMPUSES[0];

  // Converts Karachi lat/lng bounding box into percentage pins for the map preview
  const pins = useMemo(() => {
    const minLat = 24.8,
      maxLat = 25.02;
    const minLng = 66.98,
      maxLng = 67.22;

    return filteredCampuses.map((c) => {
      const left = ((c.lng - minLng) / (maxLng - minLng)) * 100;
      const top = (1 - (c.lat - minLat) / (maxLat - minLat)) * 100;
      return {
        ...c,
        left: Math.min(92, Math.max(8, left)),
        top: Math.min(88, Math.max(12, top)),
      };
    });
  }, [filteredCampuses]);

  const embedSrc = `https://www.openstreetmap.org/export/embed.html?bbox=66.96%2C24.80%2C67.24%2C25.02&layer=mapnik&marker=${activeCampus.lat}%2C${activeCampus.lng}`;

  return (
    <main className="campuses-page">
      {/* Hero */}
      <section className="campuses-hero">
        <div className="campuses-hero-shape campuses-hero-shape-left" />
        <div className="campuses-hero-shape campuses-hero-shape-right" />
        <div className="campuses-hero-content">
          <span className="campuses-pill">📍 32 Locations</span>
          <h1>Our Campuses</h1>
          <h2>Bringing Education Closer to You</h2>
          <p>
            Find a Bano Qabil campus near you. We&apos;re here to serve you
            better across Karachi with multiple accessible locations.
          </p>
        </div>
      </section>

      {/* Search + Split List & Map */}
      <section className="campuses-directory">
        <div className="campuses-layout">
          <div className="campuses-list-col">
            <label className="campuses-search-box" htmlFor="campus-search">
              <span className="campuses-search-icon" aria-hidden="true">
                🔍
              </span>
              <input
                id="campus-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by campus or area name..."
              />
              {query && (
                <button
                  type="button"
                  className="campuses-clear-btn"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </label>

            <div className="campuses-cards">
              {filteredCampuses.length === 0 ? (
                <div className="campuses-empty">
                  No campuses matched &ldquo;{query}&rdquo;. Try another area in
                  Karachi.
                </div>
              ) : (
                filteredCampuses.map((campus) => {
                  const isActive = campus.id === activeCampus?.id;
                  return (
                    <article
                      key={campus.id}
                      className={`campus-card ${isActive ? "is-active" : ""}`}
                      onClick={() => setSelectedId(campus.id)}
                    >
                      <div className="campus-card-header">
                        <span className="campus-dot" aria-hidden="true" />
                        <h3>{campus.name}</h3>
                      </div>
                      <p className="campus-address">◎ {campus.address}</p>
                      <div className="campus-card-actions">
                        <a
                          href={getMapsUrl(campus)}
                          target="_blank"
                          rel="noreferrer"
                          className="campus-directions"
                          onClick={(e) => e.stopPropagation()}
                        >
                          🗺️ Get Directions &rsaquo;
                        </a>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </div>

          <aside className="campuses-map-col" aria-label="Campus Map">
            <div className="campuses-map-frame">
              <iframe
                title="Karachi Bano Qabil Campuses Map"
                src={embedSrc}
                loading="lazy"
              />

              <div className="campuses-pins-overlay">
                {pins.map((pin) => (
                  <button
                    key={pin.id}
                    type="button"
                    className={`map-pin ${pin.id === activeCampus?.id ? "is-active" : ""}`}
                    style={{ left: `${pin.left}%`, top: `${pin.top}%` }}
                    onClick={() => setSelectedId(pin.id)}
                    title={pin.name}
                  >
                    <span>📍</span>
                  </button>
                ))}
              </div>

              <div className="campuses-zoom-controls">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(15, z + 1))}
                  aria-label="Zoom in"
                >
                  +
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(9, z - 1))}
                  aria-label="Zoom out"
                >
                  −
                </button>
              </div>

              {activeCampus && (
                <div className="campuses-selected-card">
                  <strong>{activeCampus.name}</strong>
                  <span>{activeCampus.address}</span>
                  <a
                    href={getMapsUrl(activeCampus)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open in Google Maps &rarr;
                  </a>
                </div>
              )}
            </div>
            <p className="campuses-map-note">
              Zoom level: {zoom}x &middot; Map tiles &copy; OpenStreetMap
              contributors
            </p>
          </aside>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="campuses-cta">
        <div className="campuses-cta-inner">
          <h2>Ready to Start Your Journey?</h2>
          <p>
            Visit any of our campuses to learn more about our programs and how
            we can help you achieve your goals.
          </p>
          <button
            type="button"
            className="campuses-cta-btn"
            onClick={() => {
              onNavigate("contact");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            Get in Touch &rarr;
          </button>
        </div>
      </section>
    </main>
  );
}
