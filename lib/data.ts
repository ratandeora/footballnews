/**
 * Demo data for the 1010soccer prototype. Every team, score, player and stat is made up.
 * This is the single place to swap for a real API later: keep the exported function names
 * (getFixture, getMatchDetail, getPlayer, ...) and return the same shapes.
 */
import type {
  Author, Fixture, League, LeagueId, MatchDetail, NewsItem, PlayerBasic, PlayerDetail, Scorer, TableRow, Team,
} from './types';

/* ---------------------------------- Teams --------------------------------- */
const t = (id: string, name: string, short: string, c1: string, c2: string, dark?: boolean): Team => ({ id, name, short, c1, c2, dark });

export const TEAMS: Record<string, Team> = Object.fromEntries(
  [
    t('mci', 'Manchester City', 'MCI', '#6CABDD', '#1C2C5B'),
    t('ars', 'Arsenal', 'ARS', '#DB0007', '#ffffff'),
    t('liv', 'Liverpool', 'LIV', '#C8102E', '#F6EB61'),
    t('che', 'Chelsea', 'CHE', '#034694', '#ffffff'),
    t('mun', 'Manchester United', 'MUN', '#DA291C', '#FBE122'),
    t('tot', 'Tottenham', 'TOT', '#132257', '#ffffff'),
    t('new', 'Newcastle', 'NEW', '#241F20', '#ffffff'),
    t('avl', 'Aston Villa', 'AVL', '#670E36', '#95BFE5'),
    t('bha', 'Brighton', 'BHA', '#0057B8', '#ffffff'),
    t('whu', 'West Ham', 'WHU', '#7A263A', '#1BB1E7'),
    t('bre', 'Brentford', 'BRE', '#E30613', '#ffffff'),
    t('ful', 'Fulham', 'FUL', '#1a1a1a', '#ffffff'),
    t('cry', 'Crystal Palace', 'CRY', '#1B458F', '#C4122E'),
    t('eve', 'Everton', 'EVE', '#003399', '#ffffff'),
    t('wol', 'Wolves', 'WOL', '#FDB913', '#231F20', true),
    t('bou', 'Bournemouth', 'BOU', '#DA291C', '#111111'),
    t('nfo', 'Nottm Forest', 'NFO', '#DD0000', '#ffffff'),
    t('lee', 'Leeds', 'LEE', '#FFCD00', '#1D428A', true),
    t('bur', 'Burnley', 'BUR', '#6C1D45', '#99D6EA'),
    t('sun', 'Sunderland', 'SUN', '#EB172B', '#ffffff'),
    t('rma', 'Real Madrid', 'RMA', '#F2F2F2', '#FEBE10', true),
    t('bar', 'Barcelona', 'BAR', '#A50044', '#004D98'),
    t('atm', 'Atletico Madrid', 'ATM', '#CB3524', '#272E61'),
    t('sev', 'Sevilla', 'SEV', '#F2F2F2', '#D4141C', true),
    t('int', 'Inter', 'INT', '#0A2A6B', '#6aa0ff'),
    t('mil', 'AC Milan', 'MIL', '#FB090B', '#111111'),
    t('juv', 'Juventus', 'JUV', '#151515', '#ffffff'),
    t('nap', 'Napoli', 'NAP', '#12A0D7', '#ffffff'),
    t('psg', 'Paris Saint-Germain', 'PSG', '#004170', '#DA291C'),
    t('mar', 'Marseille', 'OM', '#2FAEE0', '#ffffff'),
    t('hil', 'Al Hilal', 'HIL', '#0B4EA2', '#ffffff'),
    t('nas', 'Al Nassr', 'NAS', '#FDD116', '#1C3F94', true),
  ].map((x) => [x.id, x]),
);

/* --------------------------------- Leagues -------------------------------- */
export const LEAGUES: Record<LeagueId, League> = {
  pl: { id: 'pl', name: 'Premier League', short: 'PL', color: '#3d195b', accent: '#a855f7', country: 'England', matchday: 'Matchday 19 of 38', progress: 50, status: 'live', statusText: 'Live today', stats: { clubs: 20, goals: 312, perMatch: 2.9 } },
  ll: { id: 'll', name: 'La Liga', short: 'LL', color: '#d6362b', accent: '#d6362b', country: 'Spain', matchday: 'Matchday 18 of 38', progress: 47, status: 'live', statusText: 'Live today' },
  sa: { id: 'sa', name: 'Serie A', short: 'SA', color: '#0a6cbf', accent: '#0a6cbf', country: 'Italy', matchday: 'Matchday 17 of 38', progress: 45, status: 'live', statusText: 'Live today' },
  bl: { id: 'bl', name: 'Bundesliga', short: 'BL', color: '#c8102e', accent: '#c8102e', country: 'Germany', matchday: 'Matchday 15 of 34', progress: 44, status: 'break', statusText: 'Winter break' },
  l1: { id: 'l1', name: 'Ligue 1', short: 'L1', color: '#1c3f94', accent: '#1c3f94', country: 'France', matchday: 'Matchday 17 of 34', progress: 50, status: 'live', statusText: 'Today' },
  ucl: { id: 'ucl', name: 'Champions League', short: 'UCL', color: '#0a1f5c', accent: '#2563eb', country: 'Europe', matchday: 'League phase done', progress: 75, status: 'soon', statusText: 'Returns in Jan' },
  spl: { id: 'spl', name: 'Saudi Pro League', short: 'SPL', color: '#0b7a43', accent: '#0b7a43', country: 'Saudi Arabia', matchday: 'Matchday 12 of 34', progress: 35, status: 'live', statusText: 'Today' },
};
export const LEAGUE_LIST = Object.values(LEAGUES);
/** leagues shown in the main navigation */
export const NAV_LEAGUES: LeagueId[] = ['pl', 'll', 'sa', 'bl', 'l1', 'ucl'];

/* -------------------------------- Fixtures -------------------------------- */
const TODAY = 'Monday 28 December (today)';
const fx = (league: LeagueId, home: string, away: string, status: Fixture['status'], extra: Partial<Fixture>, day = TODAY): Fixture => ({
  id: `${home}-${away}`, league, home, away, status, day, ...extra,
});

export const FIXTURES: Fixture[] = [
  // Premier League matchday 19
  fx('pl', 'new', 'wol', 'ft', { homeScore: 2, awayScore: 0 }, 'Saturday 26 December'),
  fx('pl', 'bre', 'ful', 'ft', { homeScore: 1, awayScore: 1 }, 'Saturday 26 December'),
  fx('pl', 'whu', 'bou', 'ft', { homeScore: 0, awayScore: 2 }, 'Saturday 26 December'),
  fx('pl', 'avl', 'bur', 'ft', { homeScore: 3, awayScore: 1 }, 'Saturday 26 December'),
  fx('pl', 'che', 'bha', 'ft', { homeScore: 1, awayScore: 1 }, 'Sunday 27 December'),
  fx('pl', 'eve', 'lee', 'ft', { homeScore: 2, awayScore: 1 }, 'Sunday 27 December'),
  fx('pl', 'nfo', 'sun', 'ft', { homeScore: 1, awayScore: 0 }, 'Sunday 27 December'),
  fx('pl', 'tot', 'mun', 'ft', { homeScore: 1, awayScore: 1 }),
  fx('pl', 'mci', 'ars', 'live', { homeScore: 2, awayScore: 1, minute: "67'" }),
  fx('pl', 'liv', 'cry', 'up', { time: '20:00' }),
  // Other competitions, today
  fx('ll', 'rma', 'sev', 'ft', { homeScore: 3, awayScore: 1 }),
  fx('ll', 'bar', 'atm', 'up', { time: '21:00' }),
  fx('sa', 'int', 'mil', 'live', { homeScore: 1, awayScore: 1, minute: "78'" }),
  fx('sa', 'juv', 'nap', 'up', { time: '20:45' }),
  fx('l1', 'psg', 'mar', 'ft', { homeScore: 2, awayScore: 0 }),
  fx('spl', 'hil', 'nas', 'up', { time: '19:00' }),
];

export const getFixture = (id: string) => FIXTURES.find((f) => f.id === id);
/** Fixture to open when a club is clicked: its live match, otherwise its most recent one. */
export const teamFixture = (team: string) => {
  const mine = FIXTURES.filter((f) => f.home === team || f.away === team);
  return mine.find((f) => f.status === 'live') ?? mine[mine.length - 1];
};
export const teamLeague = (team: string): LeagueId | undefined => teamFixture(team)?.league;
export const fixturesForLeague = (league: LeagueId) => FIXTURES.filter((f) => f.league === league);
export const todayFixtures = () => FIXTURES.filter((f) => f.day === TODAY);
export const liveCount = () => FIXTURES.filter((f) => f.status === 'live').length;
export const TODAY_LABEL = TODAY;

/* ---------------------------- Premier League table ---------------------------- */
// [team, P, W, D, L, GF, GA, last 5]
const RAW_TABLE: [string, number, number, number, number, number, number, string][] = [
  ['ars', 18, 13, 3, 2, 38, 14, 'WWDWW'],
  ['mci', 18, 12, 3, 3, 41, 17, 'WWLWD'],
  ['liv', 18, 11, 4, 3, 35, 19, 'WDWWL'],
  ['avl', 18, 10, 4, 4, 28, 20, 'WLWDW'],
  ['che', 18, 9, 6, 3, 33, 20, 'DWDWD'],
  ['new', 18, 9, 4, 5, 30, 22, 'WWLDW'],
  ['tot', 18, 9, 3, 6, 31, 24, 'LWWLW'],
  ['bha', 18, 8, 5, 5, 29, 25, 'DDWLW'],
  ['mun', 18, 8, 4, 6, 27, 26, 'WLDWL'],
  ['bre', 18, 8, 3, 7, 29, 28, 'LWWLD'],
  ['cry', 18, 7, 5, 6, 22, 22, 'DLWDW'],
  ['bou', 18, 7, 4, 7, 25, 27, 'LDWLL'],
  ['ful', 18, 6, 6, 6, 23, 25, 'DDLWD'],
  ['whu', 18, 6, 4, 8, 22, 30, 'LLWDL'],
  ['eve', 18, 5, 6, 7, 19, 24, 'DLDWL'],
  ['nfo', 18, 5, 5, 8, 20, 27, 'LDLWL'],
  ['wol', 18, 4, 5, 9, 18, 31, 'LLDLW'],
  ['lee', 18, 3, 6, 9, 19, 33, 'DLLDL'],
  ['bur', 18, 3, 4, 11, 15, 34, 'LLLDL'],
  ['sun', 18, 2, 5, 11, 14, 35, 'LDLLL'],
];
export const TABLE: TableRow[] = RAW_TABLE.map(([team, p, w, d, l, gf, ga, form]) => ({
  team, p, w, d, l, gf, ga, gd: gf - ga, pts: w * 3 + d, form,
})).sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf);

/** CSS class for the coloured bar next to a table position (0-based index) */
export const tableZone = (i: number) => (i < 4 ? 'z-ucl' : i === 4 ? 'z-uel' : i >= 17 ? 'z-rel' : '');

/* --------------------------------- Players --------------------------------- */
export const slugify = (s: string) =>
  s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const SC: [string, string, number, number, number, string][] = [
  ['Erling Haaland', 'mci', 16, 3, 18, 'ST'],
  ['Viktor Gyokeres', 'ars', 11, 4, 18, 'ST'],
  ['Mohamed Salah', 'liv', 10, 8, 18, 'RW'],
  ['Ollie Watkins', 'avl', 9, 3, 18, 'ST'],
  ['Cole Palmer', 'che', 9, 6, 17, 'AM'],
  ['Bukayo Saka', 'ars', 8, 7, 18, 'RW'],
  ['Bryan Mbeumo', 'mun', 8, 5, 18, 'RW'],
  ['Alexander Isak', 'liv', 7, 1, 14, 'ST'],
  ['Danny Welbeck', 'bha', 7, 3, 17, 'ST'],
  ['Phil Foden', 'mci', 7, 5, 17, 'AM'],
];
export const SCORERS: Scorer[] = SC.map(([name, team, goals, assists, apps, pos]) => ({ slug: slugify(name), name, team, goals, assists, apps, pos }));

/* ---------------------------------- News ---------------------------------- */
export const NEWS: NewsItem[] = [
  {
    slug: 'title-race-knife-edge', author: 'aarav-mehta', tag: 'Premier League', league: 'pl', time: '35 min ago', readTime: '5 min read',
    title: 'Title race on a knife edge as the top two meet at the Etihad',
    lead: 'Three points separate the top two. We look at form, fitness and the matchups that could swing a game neither side can afford to lose.',
    gradient: 'linear-gradient(135deg,#0d3b66,#1f6fb2 60%,#0a2540)', icon: 'ball', pair: ['mci', 'ars'],
    body: [
      'This is sample article text for the prototype. In the live site this body comes from the news editor or an API feed, with headings, quotes, images and embedded match cards placed wherever the writer needs them.',
      'Arsenal arrive at the Etihad on 42 points after 18 matches, three clear of Manchester City, who have the best attack in the division. Whoever wins tonight will take control of the race heading into the new year.',
      '## The key matchup',
      "The contest between City's front line and Arsenal's back four looks like the one to watch. City have scored 41 goals so far, while Arsenal have conceded only 14, the best defensive record in the league.",
      '> Everything we do from here is about the title | Sample quote, club press conference',
      'Both managers have a full squad to pick from, which means the bench could matter as much as the starting eleven when the game opens up late on.',
    ],
  },
  { slug: 'january-window-midfield', author: 'daniel-okafor', tag: 'Transfers', time: '2 h ago', readTime: '4 min read', title: 'January window: five clubs lining up midfield reinforcements', gradient: 'linear-gradient(135deg,#4a1d6b,#a23b72)', icon: 'swap' },
  { slug: 'clasico-countdown', author: 'sofia-marin', tag: 'La Liga', league: 'll', time: '3 h ago', readTime: '6 min read', title: 'Clasico countdown: form guide, injuries and probable line-ups', gradient: 'linear-gradient(135deg,#7a0f2e,#1e3a8a)', icon: 'ball' },
  { slug: 'europe-returns-january', author: 'riya-kapoor', tag: 'Champions League', league: 'ucl', time: '5 h ago', readTime: '7 min read', title: 'Europe returns in January: who needs to improve before the knockouts?', gradient: 'linear-gradient(135deg,#0a1f5c,#2563eb)', icon: 'trophy' },
  { slug: 'five-numbers-defence', author: 'aarav-mehta', tag: 'Analysis', league: 'pl', time: '6 h ago', readTime: '8 min read', title: "Five numbers that explain the league's most improved defence", gradient: 'linear-gradient(135deg,#134e4a,#0f766e)', icon: 'chart' },
  { slug: 'milan-derby-all-square', author: 'sofia-marin', tag: 'Serie A', league: 'sa', time: '7 h ago', readTime: '3 min read', title: 'Milan derby heads into the final quarter all square', gradient: 'linear-gradient(135deg,#7f1d1d,#111827)', icon: 'ball' },
  { slug: 'contract-watch', author: 'daniel-okafor', tag: 'Transfers', time: 'Yesterday', readTime: '5 min read', title: 'Contract watch: the stars who could be free agents next summer', gradient: 'linear-gradient(135deg,#7c2d12,#c2410c)', icon: 'swap' },
  { slug: 'winter-break-verdict', author: 'riya-kapoor', tag: 'Bundesliga', league: 'bl', time: 'Yesterday', readTime: '6 min read', title: 'Winter break verdict: the best and worst of the first half', gradient: 'linear-gradient(135deg,#7f1d1d,#b91c1c)', icon: 'chart' },
];
export const getNews = (slug: string) => NEWS.find((n) => n.slug === slug);

/* --------------------------------- Authors --------------------------------- */
/** Demo writers. Names and bios are made up; swap for the real newsroom or a CMS later. */
export const AUTHORS: Author[] = [
  {
    slug: 'aarav-mehta', name: 'Aarav Mehta', initials: 'AM', role: 'Premier League correspondent',
    bio: 'Covers the title race and the big weekend fixtures. Reports from the touchline and turns match data into plain-language previews and reactions.',
    beat: ['Premier League', 'Match reports', 'Analysis'], location: 'Manchester', joined: 'Joined 2021', c1: '#1f6fb2', c2: '#0d3b66',
  },
  {
    slug: 'sofia-marin', name: 'Sofia Marin', initials: 'SM', role: 'Europe correspondent',
    bio: 'Follows La Liga and Serie A week in, week out. Known for derby previews, injury watches and probable line-up reports.',
    beat: ['La Liga', 'Serie A', 'Derbies'], location: 'Madrid', joined: 'Joined 2020', c1: '#b91c3c', c2: '#7a0f2e',
  },
  {
    slug: 'daniel-okafor', name: 'Daniel Okafor', initials: 'DO', role: 'Transfers editor',
    bio: 'Tracks the transfer market, contract situations and window deadlines. Focuses on what a move means for the squad, not just the fee.',
    beat: ['Transfers', 'Contracts', 'Squad building'], location: 'London', joined: 'Joined 2019', c1: '#a23b72', c2: '#4a1d6b',
  },
  {
    slug: 'riya-kapoor', name: 'Riya Kapoor', initials: 'RK', role: 'Data and analysis writer',
    bio: 'Writes the numbers-led pieces: season reviews, Champions League knockout previews and the stats behind the stories.',
    beat: ['Champions League', 'Bundesliga', 'Data'], location: 'Mumbai', joined: 'Joined 2022', c1: '#0f766e', c2: '#134e4a',
  },
];
export const getAuthor = (slug: string) => AUTHORS.find((a) => a.slug === slug);
export const newsByAuthor = (slug: string) => NEWS.filter((n) => n.author === slug);

/** Placeholder paragraphs for articles that have no hand-written body yet */
export const GENERIC_BODY = [
  'This is sample article text for the prototype. In the live site this body comes from the news editor or an API feed, with headings, quotes, images and embedded match cards placed wherever the writer needs them.',
  'Each story page is a template filled by its slug, so adding a new article means adding one record, not building a new page.',
  '## What happens next',
  'Related fixtures, tables and player pages sit beside the story so a fan can move from the headline straight into the match centre.',
];

/* ------------------------------ Match: City v Arsenal ------------------------------ */
const HOME_STATS: MatchDetail['homeStats'] = [
  [25, 'G. Donnarumma', 'GK', 67, 6.8, 0, 0, 0, 0, 81, 0, 0, 1],
  [27, 'M. Nunes', 'RB', 67, 6.9, 0, 0, 1, 0, 86, 1, 3, 5],
  [3, 'R. Dias', 'CB', 67, 7.3, 0, 0, 0, 0, 93, 0, 4, 6],
  [24, 'J. Gvardiol', 'CB', 67, 7.0, 0, 0, 1, 0, 90, 0, 2, 4],
  [21, 'R. Ait-Nouri', 'LB', 67, 6.7, 0, 0, 0, 0, 84, 1, 2, 3],
  [16, 'Rodri', 'DM', 67, 7.4, 0, 0, 2, 1, 94, 2, 3, 6],
  [4, 'T. Reijnders', 'CM', 67, 7.1, 0, 0, 2, 1, 89, 2, 2, 4],
  [47, 'P. Foden', 'AM', 67, 8.1, 1, 0, 3, 2, 88, 3, 1, 3],
  [10, 'R. Cherki', 'RW', 64, 7.0, 0, 0, 2, 1, 85, 2, 1, 3],
  [9, 'E. Haaland', 'ST', 67, 7.9, 1, 0, 4, 3, 71, 1, 0, 6],
  [11, 'J. Doku', 'LW', 67, 7.2, 0, 1, 1, 0, 82, 2, 1, 7],
  [20, 'Bernardo Silva', 'RW', 3, 6.6, 0, 0, 0, 0, 100, 0, 0, 0],
];
const AWAY_STATS: MatchDetail['awayStats'] = [
  [22, 'D. Raya', 'GK', 67, 7.0, 0, 0, 0, 0, 76, 0, 0, 1],
  [12, 'J. Timber', 'RB', 67, 6.8, 0, 0, 0, 0, 87, 1, 3, 4],
  [2, 'W. Saliba', 'CB', 67, 7.2, 0, 0, 0, 0, 92, 0, 3, 5],
  [6, 'Gabriel', 'CB', 67, 7.1, 0, 0, 1, 0, 90, 0, 2, 6],
  [33, 'R. Calafiori', 'LB', 67, 6.9, 0, 0, 0, 0, 88, 1, 2, 3],
  [41, 'D. Rice', 'DM', 67, 6.6, 0, 0, 1, 0, 91, 1, 4, 5],
  [36, 'M. Zubimendi', 'CM', 67, 6.9, 0, 0, 0, 0, 93, 1, 3, 4],
  [8, 'M. Odegaard', 'AM', 67, 7.6, 0, 1, 2, 1, 86, 4, 1, 2],
  [7, 'B. Saka', 'RW', 67, 8.0, 1, 0, 3, 2, 80, 2, 2, 5],
  [9, 'V. Gyokeres', 'ST', 67, 6.5, 0, 0, 1, 0, 68, 0, 0, 4],
  [11, 'G. Martinelli', 'LW', 52, 6.4, 0, 0, 1, 0, 79, 0, 1, 3],
  [19, 'L. Trossard', 'LW', 15, 6.8, 0, 0, 0, 0, 90, 1, 0, 1],
];

export const MATCH_DETAILS: Record<string, MatchDetail> = {
  'mci-ars': {
    venue: 'Etihad Stadium, Manchester',
    kickoff: 'Mon 28 Dec 2026 · 17:30',
    homeFormation: '4-3-3',
    awayFormation: '4-3-3',
    homeStats: HOME_STATS,
    awayStats: AWAY_STATS,
    homeXI: [[25, 6, 50], [27, 19, 84], [3, 19, 62], [24, 19, 38], [21, 19, 16], [16, 29, 50], [4, 35, 72], [47, 35, 28], [10, 44, 84], [9, 45, 50], [11, 44, 16]],
    awayXI: [[22, 94, 50], [12, 81, 16], [2, 81, 38], [6, 81, 62], [33, 81, 84], [41, 71, 50], [36, 65, 28], [8, 65, 72], [7, 56, 16], [9, 55, 50], [11, 56, 84]],
    homeBench: [[31, 'Ortega', 'GK'], [5, 'Stones', 'DF'], [20, 'Bernardo Silva', "MF (on 64')"], [7, 'Marmoush', 'FW'], [14, 'Savinho', 'FW']],
    awayBench: [[1, 'Kepa', 'GK'], [4, 'White', 'DF'], [23, 'Merino', 'MF'], [19, 'Trossard', "FW (on 52')"], [14, 'Eze', 'MF']],
    events: [
      { min: '', side: 'label', kind: 'label', who: "Live now · 67'", sub: '' },
      { min: "64'", side: 'home', kind: 'sub', who: 'Bernardo Silva', sub: 'On for Rayan Cherki' },
      { min: "58'", side: 'home', kind: 'goal', who: 'Phil Foden', sub: 'Assist: Jeremy Doku · 2-1' },
      { min: "52'", side: 'away', kind: 'sub', who: 'Leandro Trossard', sub: 'On for Gabriel Martinelli' },
      { min: '', side: 'label', kind: 'label', who: 'Half time · 1 - 1', sub: '' },
      { min: "38'", side: 'away', kind: 'goal', who: 'Bukayo Saka', sub: 'Assist: Martin Odegaard · 1-1' },
      { min: "31'", side: 'away', kind: 'yellow', who: 'Declan Rice', sub: 'Yellow card · foul' },
      { min: "14'", side: 'home', kind: 'goal', who: 'Erling Haaland', sub: 'Assist: Phil Foden · 1-0' },
      { min: '', side: 'label', kind: 'label', who: 'Kick-off', sub: '' },
    ],
    teamStats: [
      ['Possession %', 54, 46], ['Total shots', 14, 8], ['Shots on target', 7, 3], ['Expected goals (xG)', 1.84, 1.12],
      ['Corners', 6, 3], ['Fouls', 8, 11], ['Passes', 412, 348], ['Pass accuracy %', 89, 84], ['Tackles won', 14, 17], ['Offsides', 1, 2],
    ],
    h2h: {
      wins: [9, 4, 7],
      meetings: [
        { date: 'Mar 2026', home: 'Arsenal', away: 'Man City', score: '1 - 2' },
        { date: 'Oct 2025', home: 'Man City', away: 'Arsenal', score: '1 - 1' },
        { date: 'Feb 2025', home: 'Arsenal', away: 'Man City', score: '5 - 1' },
        { date: 'Sep 2024', home: 'Man City', away: 'Arsenal', score: '2 - 2' },
        { date: 'Mar 2024', home: 'Arsenal', away: 'Man City', score: '0 - 0' },
      ],
    },
    info: [
      { label: 'Kick-off', value: 'Mon 28 Dec · 17:30' },
      { label: 'Stadium', value: 'Etihad Stadium, Manchester' },
      { label: 'Referee', value: 'Demo Referee' },
      { label: 'Attendance', value: '53,214' },
      { label: 'Broadcast', value: 'Check local listings' },
    ],
    probability: [62, 18, 20],
    progress: 74,
    highlights: [
      { value: '8.1', label: 'Best player so far', note: 'Phil Foden, Man City' },
      { value: '1.84 - 1.12', label: 'Expected goals', note: 'City creating the better chances' },
      { value: '7 - 3', label: 'Shots on target', note: 'City lead in every attacking stat' },
    ],
    playerOfMatch: { slug: 'phil-foden', name: 'Phil Foden', initials: 'PF', note: '1 goal · 3 chances created · 8.1 rating' },
  },
};
export const getMatchDetail = (id: string) => MATCH_DETAILS[id];

/* ------------------------------ Player registry ------------------------------ */
// match rows use initials ("E. Haaland"); map the ones that also appear in the scorers list
const ALIAS: Record<string, string> = {
  'E. Haaland': 'erling-haaland', 'P. Foden': 'phil-foden', 'B. Saka': 'bukayo-saka', 'V. Gyokeres': 'viktor-gyokeres',
};
export const playerSlugFromMatchName = (name: string) => ALIAS[name] ?? slugify(name);

export const PLAYER_DETAILS: Record<string, PlayerDetail> = {
  'erling-haaland': {
    slug: 'erling-haaland', name: 'Erling Haaland', initials: 'EH', team: 'mci', nationality: 'Norway', position: 'Striker', positionTag: 'Forward',
    shirt: 9, age: 26, height: '194 cm', foot: 'Left',
    season: [
      { value: '16', label: 'Goals', hot: true }, { value: '3', label: 'Assists' }, { value: '18', label: 'Appearances' },
      { value: '4.1', label: 'Shots per match' }, { value: '55%', label: 'Shots on target' }, { value: '7.9', label: 'Average rating' },
    ],
    form: [
      { opponent: 'Leeds', venue: 'H', result: 'W 3-0', goals: 2, assists: 0, rating: 9.1, date: '21 Dec' },
      { opponent: 'Newcastle', venue: 'A', result: 'W 2-1', goals: 1, assists: 0, rating: 7.6, date: '17 Dec' },
      { opponent: 'Chelsea', venue: 'H', result: 'D 1-1', goals: 0, assists: 0, rating: 6.9, date: '13 Dec' },
      { opponent: 'Tottenham', venue: 'A', result: 'W 3-2', goals: 1, assists: 1, rating: 7.8, date: '9 Dec' },
      { opponent: 'Aston Villa', venue: 'H', result: 'W 4-1', goals: 2, assists: 0, rating: 8.4, date: '5 Dec' },
    ],
    competitions: [
      { name: 'Premier League', apps: 18, min: 1562, goals: 16, assists: 3, shots: 74, onTarget: 41 },
      { name: 'Champions League', apps: 6, min: 498, goals: 5, assists: 1, shots: 28, onTarget: 15 },
      { name: 'League Cup', apps: 1, min: 61, goals: 1, assists: 0, shots: 3, onTarget: 2 },
    ],
    attributes: [['Finishing', 94], ['Positioning', 92], ['Pace', 86], ['Physical', 90], ['Passing', 72], ['Dribbling', 78]],
  },
};

/** Every player that can be linked to, merged from the scorers list and the match line-ups */
export const PLAYERS: Record<string, PlayerBasic> = {};
SCORERS.forEach((s) => {
  PLAYERS[s.slug] = { slug: s.slug, name: s.name, team: s.team, pos: s.pos, goals: s.goals, assists: s.assists, apps: s.apps };
});
const addMatchPlayers = (rows: MatchDetail['homeStats'], team: string) =>
  rows.forEach((r) => {
    const slug = playerSlugFromMatchName(r[1]);
    if (PLAYERS[slug]) { PLAYERS[slug].shirt = r[0]; return; }
    PLAYERS[slug] = { slug, name: r[1], team, pos: r[2], shirt: r[0] };
  });
addMatchPlayers(HOME_STATS, 'mci');
addMatchPlayers(AWAY_STATS, 'ars');
PLAYERS['erling-haaland'].name = 'Erling Haaland';
export const getPlayer = (slug: string) => PLAYERS[slug];
export const getPlayerDetail = (slug: string) => PLAYER_DETAILS[slug];
