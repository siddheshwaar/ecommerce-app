
import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProductDetails from './ProductDetails'
import Login from './Login'
import './App.css'
const products = [
  { id: 1, name: "Men's Casual T-shirt", description: "Comfortable and stylish casual T-shirt", price: 350, type: "Fashion", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
  { id: 2, name: "Luxury Backpack", description: "Stylish backpack for everyday use", price: 2500, type: "Accessories", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
  { id: 3, name: "Black Hoodie", description: "Light and classy hoodie for every season", price: 850, type: "Fashion", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500" },
  { id: 4, name: "Running Shoes", description: "Comfortable shoes for daily activities", price: 1200, type: "Footwear", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" }
]

function Home() {
  const [cart, setCart] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('default')

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id)
    if (existing) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ))
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const updateQuantity = (id, change) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, quantity: item.quantity + change } : item
    ).filter(item => item.quantity > 0))
  }

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id))
  }

  const filteredProducts = products
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => category === 'All' || p.type === category)
    .sort((a, b) => {
      if (sort === 'low') return a.price - b.price
      if (sort === 'high') return b.price - a.price
      return 0
    })

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <div className="app">
      <header className="header">
        <h2>ShopEase</h2>
        <span>Your Style. Your Store.</span>
        <button onClick={() => document.getElementById('cart').scrollIntoView()}>
          🛒 Cart ({totalItems})
        </button>
      </header>

      <section className="hero">
        <h1>Discover Your Favourite Products</h1>
        <p>Shop the latest trends at amazing prices.</p>
        <button onClick={() => document.getElementById('products').scrollIntoView()}>
          Shop Now
        </button>
      </section>

      <h2 className="section-title" id="products">Our Products</h2>

      <div className="filters">
        <input
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="All">All Categories</option>
          <option value="Fashion">Fashion</option>
          <option value="Footwear">Footwear</option>
          <option value="Accessories">Accessories</option>
        </select>

        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="default">Sort By</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      <div className="products">
        {filteredProducts.length === 0 ? (
          <p>No products found.</p>
        ) : (
          filteredProducts.map(product => (
            <div className="product-card" key={product.id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <h3>₹{product.price}</h3>
              <button onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
          ))
        )}
      </div>

      <section className="cart-section" id="cart">
        <h2>🛒 Your Shopping Cart</h2>
        {cart.length === 0 ? <p>Your cart is empty.</p> : cart.map(item => (
          <div className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div>
              <h3>{item.name}</h3>
              <p>₹{item.price} × {item.quantity}</p>
              <button onClick={() => updateQuantity(item.id, -1)}>−</button>
              <span className="quantity">{item.quantity}</span>
              <button onClick={() => updateQuantity(item.id, 1)}>+</button>
              <button onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>
          </div>
        ))}
        <h2>Total Price: ₹{totalPrice}</h2>
      </section>
    </div>
  )
}
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
