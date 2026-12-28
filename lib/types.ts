import type { CSSProperties } from 'react';

/** Style object that also accepts CSS custom properties, e.g. { '--c1': '#fff' } */
export type CSSVars = CSSProperties & { [key: `--${string}`]: string | number };

export type LeagueId = 'pl' | 'll' | 'sa' | 'bl' | 'l1' | 'ucl' | 'spl';
export type MatchStatus = 'live' | 'ft' | 'up';

export interface Team {
  id: string;
  name: string;
  short: string;
  c1: string;
  c2: string;
  /** true when the team colour is light and the crest text must be dark */
  dark?: boolean;
}

export interface League {
  id: LeagueId;
  name: string;
  short: string;
  color: string;
  /** brighter colour used for the top border on competition cards */
  accent: string;
  country: string;
  matchday: string;
  progress: number;
  status: 'live' | 'break' | 'soon';
  statusText: string;
  stats?: { clubs: number; goals: number; perMatch: number };
}

export interface Fixture {
  /** url id, e.g. "mci-ars" -> /match/mci-ars */
  id: string;
  league: LeagueId;
  home: string;
  away: string;
  status: MatchStatus;
  homeScore?: number;
  awayScore?: number;
  minute?: string;
  time?: string;
  /** label used to group fixtures on the league page */
  day: string;
}

export interface TableRow {
  team: string;
  p: number;
  w: number;
  d: number;
  l: number;
  gf: number;
  ga: number;
  gd: number;
  pts: number;
  form: string;
}

export interface Scorer {
  slug: string;
  name: string;
  team: string;
  goals: number;
  assists: number;
  apps: number;
  pos: string;
}

export interface Author {
  slug: string;
  name: string;
  initials: string;
  role: string;
  bio: string;
  /** topics this author covers, shown as chips */
  beat: string[];
  location: string;
  joined: string;
  /** avatar colours */
  c1: string;
  c2: string;
}

export interface NewsItem {
  slug: string;
  /** author slug, see AUTHORS in lib/data.ts */
  author: string;
  tag: string;
  title: string;
  time: string;
  readTime: string;
  gradient: string;
  icon: 'ball' | 'trophy' | 'swap' | 'chart';
  /** two team ids shown as big crests on the thumbnail */
  pair?: [string, string];
  league?: LeagueId;
  lead?: string;
  body?: string[];
}

/** [num, name, pos, min, rating, goals, assists, shots, on target, pass %, key passes, tackles, duels won] */
export type PlayerStatRow = [number, string, string, number, number, number, number, number, number, number, number, number, number];

export interface MatchEvent {
  min: string;
  side: 'home' | 'away' | 'label';
  kind: 'goal' | 'yellow' | 'sub' | 'label';
  who: string;
  sub: string;
}

export interface MatchDetail {
  venue: string;
  kickoff: string;
  homeFormation: string;
  awayFormation: string;
  homeStats: PlayerStatRow[];
  awayStats: PlayerStatRow[];
  /** [shirt number, x %, y %] */
  homeXI: [number, number, number][];
  awayXI: [number, number, number][];
  homeBench: [number, string, string][];
  awayBench: [number, string, string][];
  events: MatchEvent[];
  teamStats: [string, number, number][];
  h2h: { wins: [number, number, number]; meetings: { date: string; home: string; away: string; score: string }[] };
  info: { label: string; value: string }[];
  probability: [number, number, number];
  progress: number;
  highlights: { value: string; label: string; note: string }[];
  playerOfMatch: { slug: string; name: string; initials: string; note: string };
}

export interface PlayerForm {
  opponent: string;
  venue: 'H' | 'A';
  result: string;
  goals: number;
  assists: number;
  rating: number;
  date: string;
}

export interface PlayerDetail {
  slug: string;
  name: string;
  initials: string;
  team: string;
  nationality: string;
  position: string;
  positionTag: string;
  shirt: number;
  age: number;
  height: string;
  foot: string;
  season: { value: string; label: string; hot?: boolean }[];
  form: PlayerForm[];
  competitions: { name: string; apps: number; min: number; goals: number; assists: number; shots: number; onTarget: number }[];
  attributes: [string, number][];
}

export interface PlayerBasic {
  slug: string;
  name: string;
  team: string;
  pos: string;
  shirt?: number;
  goals?: number;
  assists?: number;
  apps?: number;
}
