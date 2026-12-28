import Link from 'next/link';
import { Icon } from './ui';

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div>
            <Link className="logo" href="/" style={{ color: 'var(--text)' }}>
              <span className="logo-mark">
                <Icon name="ball" />
              </span>
              <span>
                Pitch<em>side</em>
              </span>
            </Link>
            <p style={{ marginTop: 14, maxWidth: 340 }}>
              Football news, live scores, league tables and player stats in one place. Only football, nothing else.
            </p>
          </div>
          <div>
            <h4>Competitions</h4>
            <ul>
              <li><Link href="/league/pl">Premier League</Link></li>
              <li><Link href="/league/ll">La Liga</Link></li>
              <li><Link href="/league/sa">Serie A</Link></li>
              <li><Link href="/league/ucl">Champions League</Link></li>
            </ul>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link href="/#matches">Live scores</Link></li>
              <li><Link href="/#news">Latest news</Link></li>
              <li><Link href="/league/pl#table">Tables</Link></li>
              <li><Link href="/league/pl#scorers">Top scorers</Link></li>
            </ul>
          </div>
          <div>
            <h4>Prototype</h4>
            <ul>
              <li><Link href="/flow">Project flow</Link></li>
              <li><Link href="/match/mci-ars">Match page</Link></li>
              <li><Link href="/player/erling-haaland">Player page</Link></li>
              <li><Link href="/news/title-race-knife-edge">Article page</Link></li>
            </ul>
          </div>
        </div>
        <div className="ftr-note">
          <span>&copy; 2026 Pitchside. Prototype for design review.</span>
          <span>Demo data only. Club names are used as placeholders; no official logos.</span>
        </div>
      </div>
    </footer>
  );
}
