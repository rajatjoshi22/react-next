// 1. Make the component 'async'
export default async function ShowDetailsPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ data: string }> 
}) {
  
  // 2. Await the searchParams Promise
  const params = await searchParams;
  
  let movie;
  try {
    // 3. Try parsing directly (Next.js usually decodes this for you)
    movie = JSON.parse(params.data);
  } catch (e) {
    try {
      // Fallback: manually decode if the first try fails
      movie = JSON.parse(decodeURIComponent(params.data));
    } catch (secondError) {
      console.error("Parsing error:", secondError);
      return <div style={{ color: 'white', padding: '50px' }}>Error loading movie details.</div>;
    }
  }

  return (
    <div style={{ backgroundColor: '#111', minHeight: '100vh', color: 'white', fontFamily: 'Arial' }}>
      {/* 2. Header / Back Button */}
      <header style={{ padding: '20px', borderBottom: '1px solid #333', display: 'flex', alignItems: 'center', gap: '20px' }}>
        <a href="/" style={{ color: 'white', textDecoration: 'none', fontSize: '1.2rem' }}>← Back</a>
        <h1 style={{ fontSize: '1.5rem' }}>{movie.title}</h1>
      </header>

      {/* 3. Movie Content */}
      <main style={{ display: 'flex', padding: '40px', gap: '40px', flexWrap: 'wrap' }}>
        <img 
          src={movie.image} 
          alt={movie.title} 
          style={{ width: '100%', maxWidth: '400px', borderRadius: '8px', boxShadow: '0 0 20px rgba(0,0,0,0.5)' }} 
        />
        
        <div style={{ flex: 1, minWidth: '300px' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '10px' }}>{movie.title}</h2>
          <p style={{ color: '#46d369', fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '20px' }}>
            {movie.rating} Match
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.6', color: '#ccc' }}>
            This is where your movie description would go. Since we passed the object, 
            you can access any property like movie.id ({movie.id}) or movie.title.
          </p>
          
          <button style={playButtonStyle}>▶ Play Now</button>
        </div>
      </main>
    </div>
  );
}

const playButtonStyle = {
  marginTop: '30px',
  padding: '12px 35px',
  fontSize: '1.1rem',
  fontWeight: 'bold',
  backgroundColor: 'white',
  color: 'black',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer'
};
