import type { MatchEvent, PlayerStatRow } from '@/lib/types';
import type { CSSVars } from '@/lib/types';
import { TEAMS } from '@/lib/data';
import { Icon } from './ui';

/* ------------------------------ Events timeline ------------------------------ */
function EventIcon({ kind }: { kind: MatchEvent['kind'] }) {
  if (kind === 'goal') return <span className="ic-ball"><Icon name="ball" /></span>;
  if (kind === 'yellow') return <span className="ic-y" />;
  if (kind === 'sub') return <span className="ic-sub">&#8644;</span>;
  return null;
}

export function Timeline({ events }: { events: MatchEvent[] }) {
  return (
    <div className="tl">
      {events.map((e, i) => {
        if (e.side === 'label') {
          return (
            <div key={i} className="ev ht">
              <span>{e.who}</span>
            </div>
          );
        }
        const body = (
          <>
            <span className="who">
              <EventIcon kind={e.kind} />
              {e.who}
            </span>
            <small>{e.sub}</small>
          </>
        );
        return (
          <div key={i} className={`ev ${e.kind === 'goal' ? 'goal' : ''}`}>
            {e.side === 'home' ? <div className="l">{body}</div> : <div />}
            <span className="min">{e.min}</span>
            {e.side === 'away' ? <div className="r">{body}</div> : <div />}
          </div>
        );
      })}
    </div>
  );
}

/* ----------------------------------- Pitch ----------------------------------- */
function PitchPlayers({ xi, stats, team }: { xi: [number, number, number][]; stats: PlayerStatRow[]; team: string }) {
  const t = TEAMS[team];
  return (
    <>
      {xi.map(([num, x, y]) => {
        const s = stats.find((p) => p[0] === num);
        if (!s) return null;
        const style: CSSVars = { left: `${x}%`, top: `${y}%`, '--c1': t.c1, '--c2': t.c2 };
        const last = s[1].split(' ').slice(-1)[0];
        return (
          <div key={`${team}-${num}`} className="pl" style={style}>
            <b style={t.dark ? { color: '#111', textShadow: 'none' } : undefined}>
              {num}
              {s[5] > 0 && (
                <i className="ball">
                  <Icon name="ball" />
                </i>
              )}
              <em>{s[4].toFixed(1)}</em>
            </b>
            <span>{last}</span>
          </div>
        );
      })}
    </>
  );
}

export function Pitch({
  home, away, homeFormation, awayFormation, homeXI, awayXI, homeStats, awayStats,
}: {
  home: string; away: string; homeFormation: string; awayFormation: string;
  homeXI: [number, number, number][]; awayXI: [number, number, number][];
  homeStats: PlayerStatRow[]; awayStats: PlayerStatRow[];
}) {
  return (
    <div className="pitch-wrap">
      <div className="pitch">
        <div className="cc" />
        <div className="box l" />
        <div className="box r" />
        <span className="fm-label" style={{ left: 14 }}>{TEAMS[home].name} &middot; {homeFormation}</span>
        <span className="fm-label" style={{ right: 14 }}>{TEAMS[away].name} &middot; {awayFormation}</span>
        <PitchPlayers xi={homeXI} stats={homeStats} team={home} />
        <PitchPlayers xi={awayXI} stats={awayStats} team={away} />
      </div>
    </div>
  );
}

export function Bench({ title, rows }: { title: string; rows: [number, string, string][] }) {
  return (
    <div>
      <h4>{title}</h4>
      <ul>
        {rows.map((p) => (
          <li key={p[0]}>
            <b>{p[0]}</b>
            <span>{p[1]}</span>
            <span className="muted" style={{ marginLeft: 'auto' }}>{p[2]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --------------------------------- Team stats --------------------------------- */
export function StatBars({ stats }: { stats: [string, number, number][] }) {
  return (
    <>
      {stats.map(([label, a, b]) => {
        const pa = Math.round((a / (a + b)) * 100);
        const bars: CSSVars = { '--h': `${pa}%`, '--a': `${100 - pa}%` };
        return (
          <div key={label} className="cmp">
            <b>{a}</b>
            <div>
              {label}
              <span className="dual" style={bars}>
                <i />
                <i />
              </span>
            </div>
            <b>{b}</b>
          </div>
        );
      })}
    </>
  );
}

/* ----------------------------------- Radar ----------------------------------- */
export function Radar({ attrs }: { attrs: [string, number][] }) {
  const cx = 150;
  const cy = 150;
  const R = 100;
  const n = attrs.length;
  const pt = (i: number, v: number): [number, number] => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [cx + Math.cos(a) * ((R * v) / 100), cy + Math.sin(a) * ((R * v) / 100)];
  };
  const fmt = (p: [number, number]) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`;
  const ring = (v: number) => attrs.map((_, i) => fmt(pt(i, v))).join(' ');
  return (
    <svg viewBox="-30 0 360 300" role="img" aria-label="Player attribute radar">
      {[25, 50, 75, 100].map((v) => (
        <polygon key={v} className="rg" points={ring(v)} />
      ))}
      {attrs.map((_, i) => {
        const [x, y] = pt(i, 100);
        return <line key={i} className="rg" x1={cx} y1={cy} x2={x.toFixed(1)} y2={y.toFixed(1)} />;
      })}
      <polygon className="rd" points={attrs.map(([, v], i) => fmt(pt(i, v))).join(' ')} />
      {attrs.map(([, v], i) => {
        const [x, y] = pt(i, v);
        return <circle key={i} className="rp" cx={x.toFixed(1)} cy={y.toFixed(1)} r={3.5} />;
      })}
      {attrs.map(([label, v], i) => {
        const [x, y] = pt(i, 122);
        const anchor = x < cx - 5 ? 'end' : x > cx + 5 ? 'start' : 'middle';
        return (
          <text key={label} x={x.toFixed(1)} y={(y + 4).toFixed(1)} textAnchor={anchor}>
            {label} {v}
          </text>
        );
      })}
    </svg>
  );
}
