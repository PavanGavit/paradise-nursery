import { useState } from 'react';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import AboutUs from './components/AboutUs';

function App() {
  const [page, setPage] = useState('home');

  const navigate = (destination) => {
    setPage(destination);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (page === 'products') return <ProductList onNavigate={navigate} />;
  if (page === 'cart') return <CartItem onNavigate={navigate} />;
  if (page === 'about') return (
    <div>
      <nav className="navbar">
        <span className="navbar-brand" onClick={() => navigate('home')}>
          Paradise <em>Nursery</em>
        </span>
        <ul className="navbar-links">
          <li><button onClick={() => navigate('home')}>Home</button></li>
          <li><button onClick={() => navigate('products')}>Plants</button></li>
          <li><button className="cart-btn" onClick={() => navigate('cart')}>🛒 Cart</button></li>
        </ul>
      </nav>
      <AboutUs />
    </div>
  );

  // Landing Page (home)
  return (
    <div className="landing-page">
      <div className="landing-content">
        <div className="landing-badge">🌿 Premium Plant Shop</div>
        <h1>
          Paradise<br />
          <span>Nursery</span>
        </h1>
        <p className="landing-tagline">
          Bring life to your space with our handpicked collection of<br />
          beautiful, healthy houseplants — delivered to your door.
        </p>
        <button className="get-started-btn" onClick={() => navigate('products')}>
          Get Started
        </button>
        <div className="landing-features">
          <div className="feature-item"><span>🌱</span> 50+ Plant Varieties</div>
          <div className="feature-item"><span>🚚</span> Free Shipping</div>
          <div className="feature-item"><span>💚</span> Sustainably Sourced</div>
        </div>
      </div>
    </div>
  );
}

export default App;
