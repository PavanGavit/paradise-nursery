import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem, selectCartTotalQuantity } from '../store/CartSlice';

const plantCategories = [
  {
    name: 'Succulents & Cacti',
    emoji: '🌵',
    plants: [
      { id: 's1', name: 'Echeveria', price: 8.99, description: 'Rosette-shaped with plump, waxy leaves.', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&q=80' },
      { id: 's2', name: 'Aloe Vera', price: 12.99, description: 'Soothing gel-filled leaves, very hardy.', image: 'https://images.unsplash.com/photo-1597400473366-371e58e0e439?w=400&q=80' },
      { id: 's3', name: 'Jade Plant', price: 14.99, description: 'Thick, oval leaves on woody stems.', image: 'https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=400&q=80' },
      { id: 's4', name: 'Barrel Cactus', price: 9.99, description: 'Round, ribbed cactus with golden spines.', image: 'https://images.unsplash.com/photo-1548445929-4f60a497f851?w=400&q=80' },
      { id: 's5', name: 'Zebra Haworthia', price: 7.99, description: 'Distinctive white striped foliage.', image: 'https://images.unsplash.com/photo-1616500542996-6b314f0e3e02?w=400&q=80' },
      { id: 's6', name: 'String of Pearls', price: 11.99, description: 'Cascading bead-like succulent vine.', image: 'https://images.unsplash.com/photo-1637967886256-06c8d5ee0e12?w=400&q=80' },
      { id: 's7', name: 'Sedum Blue Spruce', price: 6.99, description: 'Blue-grey needle-like leaves, drought tolerant.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
    ],
  },
  {
    name: 'Tropical Plants',
    emoji: '🌴',
    plants: [
      { id: 't1', name: 'Monstera Deliciosa', price: 24.99, description: 'Iconic split leaves, bold statement plant.', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&q=80' },
      { id: 't2', name: 'Bird of Paradise', price: 34.99, description: 'Large banana-like leaves, dramatic look.', image: 'https://images.unsplash.com/photo-1520302630591-fd1cb63b22c3?w=400&q=80' },
      { id: 't3', name: 'Parlor Palm', price: 18.99, description: 'Elegant feathery fronds, low-light friendly.', image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=400&q=80' },
      { id: 't4', name: 'Philodendron', price: 15.99, description: 'Heart-shaped leaves on trailing vines.', image: 'https://images.unsplash.com/photo-1616500542996-6b314f0e3e02?w=400&q=80' },
      { id: 't5', name: 'Calathea Orbifolia', price: 19.99, description: 'Stunning silver-striped large leaves.', image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=400&q=80' },
      { id: 't6', name: 'Pothos Golden', price: 10.99, description: 'Hardy trailing vine, excellent for beginners.', image: 'https://images.unsplash.com/photo-1603436326446-74e8b976e8c4?w=400&q=80' },
      { id: 't7', name: 'Anthurium', price: 22.99, description: 'Waxy red spathes, long-lasting blooms.', image: 'https://images.unsplash.com/photo-1594663905284-bcaa2ddc7a2f?w=400&q=80' },
    ],
  },
  {
    name: 'Air-Purifying Plants',
    emoji: '💨',
    plants: [
      { id: 'a1', name: 'Peace Lily', price: 16.99, description: 'White blooms, removes toxins from air.', image: 'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400&q=80' },
      { id: 'a2', name: 'Snake Plant', price: 13.99, description: 'Upright sword-like leaves, nearly indestructible.', image: 'https://images.unsplash.com/photo-1620803366004-119b57f54cd6?w=400&q=80' },
      { id: 'a3', name: 'Spider Plant', price: 9.99, description: 'Arching leaves with baby offshoots.', image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&q=80' },
      { id: 'a4', name: 'Boston Fern', price: 11.99, description: 'Lush green fronds, natural air humidifier.', image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=400&q=80' },
      { id: 'a5', name: 'Rubber Plant', price: 17.99, description: 'Dark glossy leaves, effective air purifier.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
      { id: 'a6', name: 'Bamboo Palm', price: 26.99, description: 'Graceful fronds, filters formaldehyde well.', image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=400&q=80' },
      { id: 'a7', name: 'Dracaena', price: 14.99, description: 'Striped spiky leaves, adaptable to low light.', image: 'https://images.unsplash.com/photo-1637967886160-fd78dc3ce3f5?w=400&q=80' },
    ],
  },
];

function ProductList({ onNavigate }) {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const totalQty = useSelector(selectCartTotalQuantity);
  const [toast, setToast] = useState('');

  const isInCart = (id) => cartItems.some((item) => item.id === id);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setToast(`${plant.name} added to cart!`);
    setTimeout(() => setToast(''), 2000);
  };

  return (
    <div className="product-list-page">
      {/* Navbar */}
      <nav className="navbar">
        <span className="navbar-brand" onClick={() => onNavigate('home')}>
          Paradise <em>Nursery</em>
        </span>
        <ul className="navbar-links">
          <li><button onClick={() => onNavigate('home')}>Home</button></li>
          <li><button onClick={() => onNavigate('products')}>Plants</button></li>
          <li>
            <button className="cart-btn" onClick={() => onNavigate('cart')}>
              🛒 Cart
              {totalQty > 0 && <span className="cart-badge">{totalQty}</span>}
            </button>
          </li>
        </ul>
      </nav>

      <div className="product-list-header">
        <h2>Our Plant Collection</h2>
        <p>Carefully curated plants to bring life to your home</p>
      </div>

      <div className="product-list-content">
        {plantCategories.map((category) => (
          <div key={category.name} className="category-section">
            <h2 className="category-title">
              {category.emoji} {category.name}
            </h2>
            <div className="plants-grid">
              {category.plants.map((plant) => (
                <div key={plant.id} className="plant-card">
                  <img src={plant.image} alt={plant.name} />
                  <div className="plant-card-body">
                    <h3>{plant.name}</h3>
                    <p className="plant-description">{plant.description}</p>
                    <div className="plant-price">${plant.price.toFixed(2)}</div>
                    <button
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(plant)}
                      disabled={isInCart(plant.id)}
                    >
                      {isInCart(plant.id) ? '✓ Added' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default ProductList;
