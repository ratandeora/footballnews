import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="wrap" style={{ padding: '80px 0', textAlign: 'center' }}>
      <span className="tag">404</span>
      <h1 style={{ font: '800 clamp(40px,6vw,80px)/1 var(--display)', textTransform: 'uppercase', margin: '16px 0' }}>Offside: page not found</h1>
      <p className="muted" style={{ marginBottom: 24 }}>That match, player or story is not in the demo data.</p>
      <Link className="btn" href="/">Back to the homepage</Link>
    </main>
  );
}
