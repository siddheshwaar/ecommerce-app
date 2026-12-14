
import { useParams, useNavigate } from 'react-router-dom'
import './ProductDetails.css'
const products = [
  { id: 1, name: "Men's Casual T-shirt", description: "Comfortable and stylish casual T-shirt for everyday wear.", price: 350, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700" },
  { id: 2, name: "Luxury Backpack", description: "Stylish and spacious backpack for everyday use.", price: 2500, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=700" },
  { id: 3, name: "Black Hoodie", description: "Light and classy hoodie for every season.", price: 850, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700" },
  { id: 4, name: "Running Shoes", description: "Comfortable running shoes for daily activities.", price: 1200, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700" }
]

function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()

  const product = products.find(p => p.id === Number(id))

  if (!product) {
    return <h2>Product not found</h2>
  }

  return (
    <div style={{ padding: '40px', display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: '350px', maxWidth: '100%', objectFit: 'contain' }}
      />

      <div>
        <h1>{product.name}</h1>
        <h2 style={{ color: 'green', margin: '20px 0' }}>
          ₹{product.price}
        </h2>
        <p>{product.description}</p>

        <button onClick={() => navigate('/')}>
          Back to Shopping
        </button>
      </div>
    </div>
  )
}

export default ProductDetails
