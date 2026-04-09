'use client';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3000';

export default function Home() {
  return (
    <main style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', fontFamily: 'sans-serif', gap: '1.5rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 700 }}>InvoMind</h1>
      <p style={{ color: '#666' }}>AI-powered subscription tracker from your inbox</p>
      <a
        href={`${API_URL}/auth/google/callback`}
        style={{
          display: 'inline-block',
          padding: '0.75rem 2rem',
          background: '#4285F4',
          color: '#fff',
          borderRadius: '6px',
          textDecoration: 'none',
          fontWeight: 600,
          fontSize: '1rem',
        }}
      >
        Sign in with Google
      </a>
    </main>
  );
}
