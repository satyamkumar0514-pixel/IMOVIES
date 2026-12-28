import React, { useMemo, useState } from "react";
import { Search, MapPin, Menu, Ticket, ChevronRight, Star, Play, Clapperboard, CalendarDays } from "lucide-react";

const movies = [
  { id: 1, title: "The Last Horizon", genre: "Sci-Fi / Adventure", language: "English", rating: "8.7", tag: "TRENDING", image: "https://images.unsplash.com/photo-1440404653325-ab127d49abad?w=800&q=85", date: "Now Showing" },
  { id: 2, title: "Midnight Promise", genre: "Romance / Drama", language: "Hindi", rating: "8.2", tag: "NEW RELEASE", image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&q=85", date: "Now Showing" },
  { id: 3, title: "Shadow Protocol", genre: "Action / Thriller", language: "English", rating: "9.0", tag: "TOP RATED", image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=800&q=85", date: "Now Showing" },
  { id: 4, title: "The Great Escape", genre: "Adventure / Comedy", language: "Hindi", rating: "7.9", tag: "POPULAR", image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&q=85", date: "Now Showing" },
  { id: 5, title: "Beyond The Stars", genre: "Sci-Fi", language: "English", rating: "8.5", tag: "COMING SOON", image: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=800&q=85", date: "Coming Soon" },
  { id: 6, title: "City of Dreams", genre: "Drama", language: "Hindi", rating: "8.1", tag: "COMING SOON", image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=800&q=85", date: "Coming Soon" }
];

function MovieCard({ movie, onBook }) {
  return <article className="movie-card">
    <div className="poster-wrap">
      <img src={movie.image} alt={`${movie.title} movie artwork`} loading="lazy" />
      <span className="movie-tag">{movie.tag}</span>
      <button className="quick-book" onClick={() => onBook(movie)}>Book tickets <ChevronRight size={16}/></button>
    </div>
    <div className="movie-info">
      <div className="movie-title-row"><h3>{movie.title}</h3><span className="rating"><Star size={13} fill="currentColor"/> {movie.rating}</span></div>
      <p>{movie.genre}</p><span className="language">{movie.language}</span>
    </div>
  </article>;
}

export default function App() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("Now Showing");
  const [location, setLocation] = useState("Delhi-NCR");
  const [notice, setNotice] = useState("");
  const filtered = useMemo(() => movies.filter(m => m.date === activeTab && `${m.title} ${m.genre} ${m.language}`.toLowerCase().includes(query.toLowerCase())), [query, activeTab]);

  function book(movie) {
    setNotice(`${movie.title} selected. Showtime and seat booking will be available when the booking backend is connected.`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return <div className="app-shell">
    <header className="topbar">
      <div className="nav-inner">
        <a className="brand" href="#"><span className="brand-mark"><Clapperboard size={22}/></span>i<span>MOVIES</span></a>
        <div className="location"><MapPin size={17}/><span>{location}</span><span className="down">⌄</span></div>
        <label className="nav-search"><Search size={18}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search for movies, events, plays..." /></label>
        <button className="sign-in" onClick={() => setNotice("Login and registration will be added in the authentication module.")}>Sign in</button>
        <button className="menu-btn" aria-label="Open menu"><Menu/></button>
      </div>
    </header>

    <nav className="subnav"><div className="subnav-inner">
      <div><a className="selected" href="#movies">Movies</a><a href="#coming">Stream</a><a href="#theatres">Events</a><a href="#theatres">Plays</a><a href="#theatres">Sports</a><a href="#theatres">Activities</a></div>
      <div className="subnav-right"><a href="#offers">Offers</a><a href="#help">Gift Cards</a></div>
    </div></nav>

    {notice && <div className="notice"><span>{notice}</span><button onClick={() => setNotice("")}>×</button></div>}

    <main>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow"><span className="live-dot"></span> YOUR CINEMA, YOUR WAY</span>
          <h1>Big stories.<br/><em>Better seats.</em></h1>
          <p>Discover the movies everyone is talking about and make your next night out unforgettable.</p>
          <a className="hero-btn" href="#movies"><Ticket size={18}/> Explore movies</a>
          <div className="hero-meta"><span><Star size={15} fill="currentColor"/> Curated picks</span><span><CalendarDays size={15}/> Shows updated daily</span></div>
        </div>
        <div className="hero-art">
          <div className="hero-orbit orbit-one"></div><div className="hero-orbit orbit-two"></div>
          <div className="ticket-art"><Clapperboard size={72}/><span>YOUR NEXT<br/>MOVIE NIGHT</span><small>IMOVIES • CINEMA</small></div>
          <div className="floating-chip chip-top">✦  Discover something new</div>
          <div className="floating-chip chip-bottom"><span className="chip-dot"></span> Your seat is waiting</div>
        </div>
      </section>

      <section className="content-section" id="movies">
        <div className="section-heading">
          <div><span className="section-kicker">ON THE BIG SCREEN</span><h2>Find your next <span>favourite</span></h2><p>Handpicked entertainment, all in one place.</p></div>
          <a className="view-all" href="#movies">View all movies <ChevronRight size={17}/></a>
        </div>
        <div className="filter-row">
          <div className="tabs"><button className={activeTab === "Now Showing" ? "active" : ""} onClick={() => setActiveTab("Now Showing")}>Now Showing</button><button className={activeTab === "Coming Soon" ? "active" : ""} onClick={() => setActiveTab("Coming Soon")}>Coming Soon</button></div>
          <span className="results-count">{filtered.length} movies</span>
        </div>
        <div className="movie-grid">
          {filtered.map(movie => <MovieCard key={movie.id} movie={movie} onBook={book}/>)}
          {filtered.length === 0 && <div className="empty-state">No movies found. Try another search.</div>}
        </div>
      </section>

      <section className="promo" id="theatres">
        <div className="promo-icon"><Ticket size={27}/></div>
        <div><span className="section-kicker">THE PERFECT PLAN</span><h2>Movie night starts here.</h2><p>Choose a movie, find a nearby cinema and get ready for the show.</p></div>
        <a href="#movies" className="promo-link">Browse movies <ChevronRight size={18}/></a>
      </section>

      <section className="bottom-strip" id="offers"><div><span className="strip-icon">✦</span><strong>Good times are better on the big screen.</strong><span>Find your next favourite movie with IMovies.</span></div><a href="#movies">Explore now <Play size={14} fill="currentColor"/></a></section>
    </main>

    <footer><div className="footer-main"><a className="brand footer-brand" href="#"><span className="brand-mark"><Clapperboard size={20}/></span>i<span>MOVIES</span></a><p>Your movie plans, made simple.</p><div className="footer-links"><a href="#movies">Movies</a><a href="#theatres">Theatres</a><a href="#help">Help & Support</a><a href="#privacy">Privacy</a></div></div><div className="copyright">© 2026 IMovies. All rights reserved. <span>Made for movie lovers.</span></div></footer>
  </div>;
}