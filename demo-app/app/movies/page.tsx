import Link from 'next/link';

export default function MoviesPage() {
  const movies = [
     { 
      id: 101, 
      title: "Inception", 
      rating: "98% Match", 
      image: "https://image.tmdb.org/t/p/w500/qmDpIHrmpJINaRKAfWQfftjCdyi.jpg" 
    },
    { 
      id: 102, 
      title: "The Dark Knight", 
      rating: "99% Match", 
      image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" 
    },
    { 
      id: 103, 
      title: "Interstellar", 
      rating: "96% Match", 
      image: "https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg" 
    },
    { 
      id: 104, 
      title: "Gladiator", 
      rating: "94% Match", 
      image: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg" 
    }

  ];

  return (
    <div style={{ backgroundColor: '#111', minHeight: '100vh', color: 'white', fontFamily: 'Arial' }}>
      {/* Hero Section */}
      <div style={heroStyle}>
        <h1 style={{ fontSize: '3rem', marginBottom: '10px' }}>Interstellar</h1>
        <p style={{ maxWidth: '600px', fontSize: '1.1rem' }}>A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.</p>
      </div>

      <section style={{ padding: '40px' }}>
        <h2 style={{ marginBottom: '20px' }}>Blockbuster Movies</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px' }}>
          {movies.map((movie) => (
            <Link key={movie.id} href={`/show-details?data=${encodeURIComponent(JSON.stringify(movie))}`} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="movie-card" style={{ cursor: 'pointer' }}>
                <img src={movie.image} alt={movie.title} style={{ width: '100%', height: '300px', borderRadius: '4px', objectFit: 'cover' }} />
                <p style={{ marginTop: '10px', fontWeight: 'bold' }}>{movie.title}</p>
                <span style={{ color: '#46d369', fontSize: '0.8rem' }}>{movie.rating}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

const heroStyle = {
  height: '60vh',
  backgroundImage: 'linear-gradient(to top, #111, transparent), url("https://image.tmdb.org/t/p/w500/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg")',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  display: 'flex',
  flexDirection: 'column' as const,
  justifyContent: 'center',
  padding: '0 40px'
};
