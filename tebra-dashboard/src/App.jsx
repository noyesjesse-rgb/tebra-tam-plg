import React, { useState, useEffect } from 'react'
import TAMDashboard from './TAMDashboard.jsx'

// SHA-256 hash of the password.
// To change the password, see the README — DO NOT put the plain password here.
const PASSWORD_HASH = 'tebra-dash'

async function hashPassword(pw) {
  const enc = new TextEncoder().encode(pw)
  const buf = await crypto.subtle.digest('SHA-256', enc)
  return Array.from(new Uint8Array(buf))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
}

export default function App() {
  const [authed, setAuthed] = useState(false)
  const [input, setInput] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (sessionStorage.getItem('tebra-tam-auth') === '1') {
      setAuthed(true)
    }
  }, [])

  const checkPassword = async (e) => {
    e.preventDefault()
    const h = await hashPassword(input)
    if (h === PASSWORD_HASH) {
      sessionStorage.setItem('tebra-tam-auth', '1')
      setAuthed(true)
      setError('')
    } else {
      setError('Incorrect password')
      setInput('')
    }
  }

  if (authed) {
    return <TAMDashboard />
  }

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: '#faf7f0',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: '"IBM Plex Sans", -apple-system, sans-serif',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@500&family=IBM+Plex+Sans:wght@400;500&family=IBM+Plex+Mono:wght@500&display=swap');
      `}</style>

      <div style={{
        display: 'inline-block',
        background: '#FF8D6E',
        color: 'white',
        fontSize: 11,
        fontWeight: 700,
        padding: '4px 12px',
        letterSpacing: '1.5px',
        fontFamily: '"IBM Plex Mono", monospace',
        marginBottom: 20,
      }}>
        CONFIDENTIAL — INTERNAL ONLY
      </div>

      <h1 style={{
        fontFamily: '"Fraunces", serif',
        fontSize: 32,
        fontWeight: 500,
        color: '#003A43',
        margin: '0 0 8px',
        letterSpacing: '-0.01em',
      }}>
        Tebra · TAM Dashboard
      </h1>

      <p style={{
        fontSize: 14,
        color: '#8a8276',
        margin: '0 0 28px',
      }}>
        Enter password to continue
      </p>

      <form onSubmit={checkPassword}>
        <input
          type="password"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Password"
          autoFocus
          style={{
            background: 'white',
            border: '2px solid #003A43',
            color: '#003A43',
            padding: '12px 20px',
            fontSize: 16,
            width: 280,
            textAlign: 'center',
            fontFamily: 'inherit',
            outline: 'none',
          }}
        />
      </form>

      <div style={{
        color: '#c9543a',
        fontSize: 13,
        marginTop: 12,
        minHeight: 18,
      }}>
        {error}
      </div>
    </div>
  )
}
