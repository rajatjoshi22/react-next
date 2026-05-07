"use client";
import React, { useRef } from 'react';
import Link from 'next/link';

export default function NetflixHomePage() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const trending = [
    { id: 1, title: "Stranger Things", image: "https://image.tmdb.org/t/p/w500/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg", rating: "98% Match" },
    { id: 2, title: "The Witcher", image: "https://image.tmdb.org/t/p/w500/zrPpUlehQaBf8YX2NrVrKK8IEpf.jpg", rating: "94% Match" },
    { id: 3, title: "Wednesday", image: "https://image.tmdb.org/t/p/w500/9PFonBhyL2QvGi0U9w2Yl0SipXv.jpg", rating: "99% Match" },
    { id: 4, title: "Extraction 2", image: "https://image.tmdb.org/t/p/w500/7gKI9hpEMcZUQpNgKrkDzJpbnNS.jpg", rating: "92% Match" },
    { id: 5, title: "The Crown", image: "https://image.tmdb.org/t/p/w500/1n3qN3k9rYjXKqfY5lHnZ4VjJ5F.jpg", rating: "89% Match" },
    { id: 6, title: "Black Mirror", image: "https://image.tmdb.org/t/p/w500/s0w8JbuNNxL1YgaHbW5Zxp8zq8e.jpg", rating: "95% Match" },
  ];

  // Logic for the sliding bar buttons
  const slide = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div style={{ backgroundColor: '#111', minHeight: '100vh', color: 'white', overflowX: 'hidden' }}>
      
      {/* 1. AUTO-PLAYING VIDEO HERO */}
      <section style={heroWrapper}>
        <div style={videoBackground}>
          <iframe
            src="https://www.youtube.com/embed/ndl1W4ltcmg?autoplay=1&mute=1&controls=0&loop=1&playlist=ndl1W4ltcmg"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            style={{ width: '100%', height: '100%', pointerEvents: 'none', transform: 'scale(1.5)' }}
          />
        </div>
        
        {/* Text Overlay on Video */}
        <div style={heroOverlay}>
          <div style={{ padding: '0 4%', maxWidth: '600px', zIndex: 5 }}>
            <h1 style={{ fontSize: '4rem', fontWeight: 'bold', marginBottom: '10px' }}>THE WITCHER</h1>
            <p style={{ fontSize: '1.2rem', marginBottom: '20px' }}>Monsters and magic collide in this epic journey of Geralt of Rivia.</p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button style={playBtn}>▶ Play</button>
              <button style={infoBtn}>ⓘ More Info</button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SLIDING MOVIE ROW */}
      <section style={{ padding: '20px 4%', marginTop: '-150px', position: 'relative' }}>
        <h2 style={{ marginBottom: '10px' }}>Trending Now</h2>
        
        <div style={carouselWrapper}>
          {/* Left Arrow Button */}
          <button onClick={() => slide('left')} style={arrowBtnLeft}>{'<'}</button>
          
          <div ref={scrollRef} style={scrollRow}>
            {trending.map((item) => (
              <Link key={item.id} href={`/show-details?data=${encodeURIComponent(JSON.stringify(item))}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card" style={cardContainer}>
                  <img src={item.image} style={posterStyle} alt={item.title} />
                </div>
              </Link>
            ))}
          </div>

          {/* Right Arrow Button */}
          <button onClick={() => slide('right')} style={arrowBtnRight}>{'>'}</button>
        </div>
      </section>

      <style>{`
        .card:hover { transform: scale(1.1); z-index: 10; }
        ::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}

// --- STYLES ---
const heroWrapper = { height: '80vh', position: 'relative' as const, overflow: 'hidden' };
const videoBackground = { position: 'absolute' as const, top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 };
const heroOverlay = { height: '100%', width: '100%', position: 'absolute' as const, background: 'linear-gradient(to top, #111 10%, transparent 50%)', display: 'flex', alignItems: 'center', zIndex: 1 };
const carouselWrapper = { position: 'relative' as const, display: 'flex', alignItems: 'center' };
const scrollRow = { display: 'flex', gap: '10px', overflowX: 'auto' as const, scrollBehavior: 'smooth' as const, padding: '20px 0', width: '100%' };
const cardContainer = { flex: '0 0 auto', width: '280px', height: '160px', cursor: 'pointer', transition: '0.4s', borderRadius: '4px', overflow: 'hidden' };
const posterStyle = { width: '100%', height: '100%', objectFit: 'cover' as const };
const playBtn = { padding: '10px 25px', backgroundColor: 'white', color: 'black', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' };
const infoBtn = { padding: '10px 25px', backgroundColor: 'rgba(100,100,100,0.7)', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' };
const arrowBtnStyle = { position: 'absolute' as const, zIndex: 15, backgroundColor: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', height: '100%', width: '50px', cursor: 'pointer', fontSize: '2rem' };
const arrowBtnLeft = { ...arrowBtnStyle, left: '-4%' };
const arrowBtnRight = { ...arrowBtnStyle, right: '-4%' };