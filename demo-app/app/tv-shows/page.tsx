export default function TVShowsPage() {
    const trendingShows = [
  { 
    id: 1, 
    title: "Stranger Things", 
    rating: "95% Match",
    image: "https://image.tmdb.org/t/p/w500/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg" 
  },
  { 
    id: 2, 
    title: "The Crown", 
    rating: "92% Match",
    image: "https://image.tmdb.org/t/p/w500/1n3qN3k9rYjXKqfY5lHnZ4VjJ5F.jpg" 
  },
  { 
    id: 3, 
    title: "Wednesday", 
    rating: "98% Match",
    image: "https://image.tmdb.org/t/p/w500/9PFonBhyL2QvGi0U9w2Yl0SipXv.jpg" 
  },
  { 
    id: 4, 
    title: "The Witcher", 
    rating: "88% Match",
    image: "https://image.tmdb.org/t/p/w500/zrPpUlehQaBf8YX2NrVrKK8IEpf.jpg" 
  }
  ];

  return (
    <div style={{ padding: '20px', backgroundColor: '#111', minHeight: '100vh', color: 'white', fontFamily: 'Arial' }}>
      <section style={{ marginTop: '40px' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Trending TV Shows</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
          {trendingShows.map((show) => (
            <div key={show.id} style={cardStyle}>
              {/* Changed this from a div to an img tag */}
              <img 
                src={show.image} 
                alt={show.title} 
                style={posterStyle} 
              />
              <p style={{ marginTop: '10px', marginBottom: '5px', fontWeight: 'bold' }}>{show.title}</p>
              <span style={{ color: '#46d369', fontSize: '0.8rem', fontWeight: 'bold' }}>{show.rating}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const cardStyle = {
  cursor: 'pointer',
  transition: 'transform 0.3s ease',
};

// Updated styles for the actual image
const posterStyle = {
  width: '100%',
  height: '300px',
  borderRadius: '4px',
  backgroundColor: '#333',
  border: '1px solid #444'
};
