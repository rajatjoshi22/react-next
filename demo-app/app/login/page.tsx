"use client";
import { useState } from 'react';

export default function LoginPage() {
  const [email, setEmail] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Logging in as: ${email}`);
    // Redirect logic would go here
  };

  return (
    <div style={loginBgStyle}>
      <div style={loginCardStyle}>
        <h1 style={{ marginBottom: '25px', fontWeight: 'bold' }}>Sign In</h1>
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input 
            type="email" 
            placeholder="Email or phone number" 
            style={inputStyle}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input type="password" placeholder="Password" style={inputStyle} />
          <button type="submit" style={buttonStyle}>Sign In</button>
        </form>
        
        <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between', color: '#b3b3b3', fontSize: '0.8rem' }}>
          <label><input type="checkbox" /> Remember me</label>
          <span style={{ cursor: 'pointer' }}>Need help?</span>
        </div>
      </div>
    </div>
  );
}

const loginBgStyle = {
  height: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '#000',
  backgroundImage: 'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url("https://nflxext.com")',
  backgroundSize: 'cover'
};

const loginCardStyle = {
  backgroundColor: 'rgba(0,0,0,0.75)',
  padding: '60px',
  borderRadius: '8px',
  width: '100%',
  maxHeight: '100vh',
  maxWidth: '450px',
  color: 'white'
};

const inputStyle = {
  padding: '12px',
  borderRadius: '4px',
  border: 'none',
  backgroundColor: '#333',
  color: 'white',
  fontSize: '1rem'
};

const buttonStyle = {
  padding: '12px',
  borderRadius: '4px',
  border: 'none',
  backgroundColor: '#e50914',
  color: 'white',
  fontWeight: 'bold',
  cursor: 'pointer',
  marginTop: '20px'
};
