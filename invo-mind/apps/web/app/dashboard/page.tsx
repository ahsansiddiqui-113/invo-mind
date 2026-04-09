'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '../../lib/api';
import type { DashboardSummary } from '../../lib/api';

export default function Dashboard() {
  const router = useRouter();
  const [data, setData] = useState<DashboardSummary | null>(null);
  const [status, setStatus] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) { router.replace('/'); return; }

    api.get<DashboardSummary>('/dashboard')
      .then(setData)
      .catch(() => router.replace('/'))
      .finally(() => setLoading(false));
  }, [router]);

  async function syncGmail() {
    setStatus('Syncing Gmail…');
    try {
      const res = await api.post<{ synced: number }>('/gmail/sync');
      setStatus(`✅ Synced ${res.synced} new email(s)`);
    } catch (e) {
      setStatus(`❌ ${(e as Error).message}`);
    }
  }

  async function parseEmails() {
    setStatus('Parsing emails with AI…');
    try {
      const res = await api.post<{ parsed: number }>('/ai-parser/parse');
      setStatus(`✅ Parsed ${res.parsed} subscription(s)`);
      const fresh = await api.get<DashboardSummary>('/dashboard');
      setData(fresh);
    } catch (e) {
      setStatus(`❌ ${(e as Error).message}`);
    }
  }

  function signOut() {
    localStorage.removeItem('token');
    router.replace('/');
  }

  if (loading) return <p style={{ padding: '2rem', fontFamily: 'sans-serif' }}>Loading…</p>;

  return (
    <main style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700 }}>InvoMind Dashboard</h1>
        <button onClick={signOut} style={{ background: 'none', border: '1px solid #ccc', borderRadius: '4px', padding: '0.4rem 1rem', cursor: 'pointer' }}>
          Sign out
        </button>
      </div>

      {/* Summary cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
        <Card label="Monthly Spend" value={`${data?.currency ?? 'USD'} ${data?.totalMonthlySpend?.toFixed(2) ?? '0.00'}`} color="#0ea5e9" />
        <Card label="Active Subscriptions" value={String(data?.activeCount ?? 0)} color="#10b981" />
        <Card label="Upcoming Renewals" value={String(data?.upcomingRenewals?.length ?? 0)} color="#f59e0b" />
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
        <ActionButton label="🔄 Sync Gmail" onClick={syncGmail} />
        <ActionButton label="🤖 Parse with AI" onClick={parseEmails} />
      </div>
      {status && <p style={{ color: '#555', marginBottom: '1.5rem' }}>{status}</p>}

      {/* Upcoming renewals */}
      {(data?.upcomingRenewals?.length ?? 0) > 0 && (
        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Upcoming Renewals (next 30 days)</h2>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #eee' }}>
                <Th>Service</Th><Th>Amount</Th><Th>Renews</Th>
              </tr>
            </thead>
            <tbody>
              {data!.upcomingRenewals.map((r) => (
                <tr key={r.subscriptionId} style={{ borderBottom: '1px solid #f0f0f0' }}>
                  <Td>{r.serviceName}</Td>
                  <Td>{r.currency} {r.price.toFixed(2)}</Td>
                  <Td>{new Date(r.renewalDate).toLocaleDateString()}</Td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* By category */}
      {data && Object.keys(data.byCategory).length > 0 && (
        <section>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.75rem' }}>Spend by Category (monthly)</h2>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {Object.entries(data.byCategory).sort((a, b) => b[1] - a[1]).map(([cat, amt]) => (
              <li key={cat} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: '1px solid #f5f5f5' }}>
                <span style={{ textTransform: 'capitalize' }}>{cat}</span>
                <span style={{ fontWeight: 600 }}>${amt.toFixed(2)}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {data?.activeCount === 0 && (
        <p style={{ color: '#888', marginTop: '2rem', textAlign: 'center' }}>
          No subscriptions yet — click <strong>Sync Gmail</strong> then <strong>Parse with AI</strong> to get started.
        </p>
      )}
    </main>
  );
}

function Card({ label, value, color = '#111' }: { label: string; value: string; color?: string }) {
  return (
    <div style={{ background: '#f8f9fa', borderRadius: '8px', padding: '1.25rem', textAlign: 'center' }}>
      <div style={{ fontSize: '0.8rem', color: '#888', marginBottom: '0.4rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</div>
      <div style={{ fontSize: '1.6rem', fontWeight: 700, color }}>{value}</div>
    </div>
  );
}

function ActionButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} style={{ padding: '0.6rem 1.25rem', background: '#111', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '0.9rem' }}>
      {label}
    </button>
  );
}

function Th({ children }: { children: React.ReactNode }) {
  return <th style={{ textAlign: 'left', padding: '0.5rem', fontWeight: 600 }}>{children}</th>;
}
function Td({ children }: { children: React.ReactNode }) {
  return <td style={{ padding: '0.5rem' }}>{children}</td>;
}
