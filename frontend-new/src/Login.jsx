
import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Login.css'

function Login() {
  const [isSignup, setIsSignup] = useState(false)

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert(isSignup ? 'Signup form submitted!' : 'Login form submitted!')
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>ShopEase</h1>
        <h2>{isSignup ? 'Create Account' : 'Welcome Back!'}</h2>
        <p>Shop your favourite products with us.</p>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <input
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          )}

          <input
            name="email"
            type="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {isSignup ? 'Create Account' : 'Login'}
          </button>
        </form>

        <p className="auth-switch">
          {isSignup ? 'Already have an account?' : "Don't have an account?"}
          <button onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? ' Login' : ' Sign Up'}
          </button>
        </p>

        <Link to="/">Back to Shopping</Link>
      </div>
    </div>
  )
}

export default Login
