import { useState } from 'react'
import axios from 'axios'

function Login({ onLogin }) {
  const [isRegister, setIsRegister] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      if (isRegister) {
        await axios.post('http://localhost:8000/auth/register', {
          email,
          password,
          full_name: fullName
        })
        const response = await axios.post('http://localhost:8000/auth/login',
          new URLSearchParams({ username: email, password }),
          { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
        )
        onLogin(response.data.access_token)
      } else {
        const response = await axios.post('http://localhost:8000/auth/login',
          new URLSearchParams({ username: email, password }),
          { headers: { 'Content-Type': 'application/x-www-form-urlencoded' } }
        )
        onLogin(response.data.access_token)
      }
    } catch (err) {
      setError(isRegister ? 'Registration failed. Email may already be taken.' : 'Invalid email or password')
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '100px auto', padding: '20px' }}>
      <h1>Job Tracker</h1>
      <h2>{isRegister ? 'Create Account' : 'Login'}</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        {isRegister && (
          <div>
            <label>Full Name</label><br />
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
              required
            />
          </div>
        )}
        <div>
          <label>Email</label><br />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
            required
          />
        </div>
        <div>
          <label>Password</label><br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
            required
          />
        </div>
        <button type="submit" style={{ width: '100%', padding: '10px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          {isRegister ? 'Create Account' : 'Login'}
        </button>
      </form>
      <p style={{ marginTop: '20px', textAlign: 'center' }}>
        {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
        <span
          onClick={() => { setIsRegister(!isRegister); setError('') }}
          style={{ color: '#007bff', cursor: 'pointer' }}
        >
          {isRegister ? 'Login' : 'Register'}
        </span>
      </p>
    </div>
  )
}

export default Login