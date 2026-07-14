import React, { useState } from 'react';

function App() {
  const [page, setPage] = useState('home'); // home or thankyou

  if (page === 'thankyou') {
    return (
      <div style={{
        background: 'linear-gradient(-45deg, #667eea, #764ba2, #6B8CE3, #8E54E9)',
        backgroundSize: '400% 400%',
        animation: 'gradient 15s ease infinite',
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Segoe UI'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.2)',
          padding: '60px',
          borderRadius: '20px',
          textAlign: 'center',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          animation: 'fadeInUp 1s ease-out'
        }}>
          <h1 style={{color: 'white', fontSize: '40px', textShadow: '0 0 10px rgba(255,255,255,0.5)'}}>Thank You! 🎉</h1>
          <p style={{fontSize: '18px', color: 'white'}}>You clicked Get Started</p>
          <button 
            onClick={() => setPage('home')}
            style={{
              background: 'white', 
              color: '#667eea', 
              border: 'none', 
              padding: '12px 30px', 
              borderRadius: '10px', 
              marginTop: '20px',
              cursor: 'pointer',
              fontWeight: 'bold',
              transition: '0.3s'
            }}
            onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
          >
            Go Back Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{margin: 0, fontFamily: 'Segoe UI, sans-serif'}}>
      
      {/* NAVBAR - GLASS EFFECT */}
      <nav style={{
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        padding: '20px 80px', 
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255,255,255,0.2)',
        position: 'fixed',
        width: '100%',
        top: 0,
        boxSizing: 'border-box'
      }}>
        <h2 style={{color: 'white', margin: 0, fontSize: '1.8rem'}}>Kionentium</h2>
        <button style={{
          background: 'white', 
          color: '#667eea', 
          border: 'none', 
          padding: '10px 25px', 
          borderRadius: '8px', 
          cursor: 'pointer',
          fontWeight: 'bold',
          transition: '0.3s'
        }}
        onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
        >Get Started</button>
      </nav>

      {/* HERO SECTION */}
      <div style={{
        background: 'linear-gradient(-45deg, #667eea, #764ba2, #6B8CE3, #8E54E9)',
        backgroundSize: '400% 400%',
        animation: 'gradient 15s ease infinite',
        height: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: '80px'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255,255,255,0.2)',
          padding: '50px',
          borderRadius: '20px',
          textAlign: 'center',
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
          animation: 'float 3s ease-in-out infinite'
        }}>
          <h1 style={{
            color: 'white', 
            fontSize: '40px', 
            margin: 0,
            animation: 'glow 2s ease-in-out infinite alternate'
          }}>Welcome to Kionentium</h1>
          <p style={{color: 'rgba(255,255,255,0.9)', fontSize: '18px', marginBottom: '30px'}}>The modern platform to launch your next big idea</p>
          
          <button 
            onClick={() => setPage('thankyou')}
            style={{
              background: 'white', 
              color: '#667eea', 
              border: 'none', 
              padding: '15px 40px', 
              borderRadius: '10px', 
              fontSize: '18px',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: '0.3s',
              boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-3px)';
              e.target.style.boxShadow = '0 8px 25px rgba(0,0,0,0.3)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
            }}
          >
            Get Started
          </button>

          {/* FEATURE CARDS */}
          <div style={{display: 'flex', gap: '20px', marginTop: '40px', justifyContent: 'center'}}>
            <div style={{background: 'rgba(255,255,255,0.1)', padding: '15px 20px', borderRadius: '10px', color: 'white'}}>⚡ Fast</div>
            <div style={{background: 'rgba(255,255,255,0.1)', padding: '15px 20px', borderRadius: '10px', color: 'white'}}>🔒 Secure</div> 
            <div style={{background: 'rgba(255,255,255,0.1)', padding: '15px 20px', borderRadius: '10px', color: 'white'}}>🎨 Modern</div>
          </div>

        </div>
      </div>

      {/* CSS ANIMATIONS */}
      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes glow {
          from { text-shadow: 0 0 10px #fff; }
          to { text-shadow: 0 0 20px #fff, 0 0 30px #667eea; }
        }
      `}</style>
    </div>
  );
}

export default App;