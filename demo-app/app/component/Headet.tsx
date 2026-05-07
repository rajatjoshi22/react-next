import Link from 'next/link';

export default function Header() {
  return (
    <header style={{
      backgroundColor: '#000', // Netflix black
      color: '#fff',
      padding: '15px 4%',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 1000
    }}>
      {/* Brand/Logo */}
      <h1 style={{ color: '#E50914', margin: 0, fontSize: '1.5rem' }}>NETFLIX</h1>

      {/* Navigation Bar */}
      <nav>
        <ul style={{
          display: 'flex',
          listStyle: 'none',
          gap: '20px',
          margin: 0,
          padding: 0,
          alignItems: 'center'
        }}>
          <li><Link href="/" style={navLinkStyle}>Home</Link></li>
          <li><Link href="/tv-shows" style={navLinkStyle}>TV Shows</Link></li>
          <li><Link href="/movies" style={navLinkStyle}>Movies</Link></li>
          <li><Link href="/login" style={loginButtonStyle}>Login</Link></li>
          <li><button style={logoutButtonStyle}>Logout</button></li>
        </ul>
      </nav>
    </header>
  );
}

// Simple styles to keep the JSX clean
const navLinkStyle = { color: '#fff', textDecoration: 'none', fontSize: '0.9rem' };
const loginButtonStyle = { ...navLinkStyle, backgroundColor: '#E50914', padding: '5px 15px', borderRadius: '3px' };
const logoutButtonStyle = { background: 'none', border: '1px solid white', color: 'white', cursor: 'pointer', padding: '4px 10px' };
