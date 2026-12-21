/**
 * Simulated TV & Mobile UI Screens
 * Faithful clean markup matching the original extracted_index.html previews.
 * Styled exclusively via container-query (cqw) CSS rules in src/index.css.
 */

const rail = (items: string[], portrait = false) =>
  `<div class="rail">${items
    .map(
      (label, i) =>
        `<div class="card ${portrait ? 'p ' : ''}g${(i % 6) + 1}${i === 0 ? ' focus' : ''}"><span>${label}</span></div>`
    )
    .join('')}</div>`;

const topbar = (active: string) =>
  `<div class="top"><div class="logo"><i></i></div><b class="t">CBR TV</b><div class="tabs">${[
    'Home',
    'Live TV',
    'Movies',
    'Series',
    'Guide',
    'Favourites',
  ]
    .map((tab) => `<span class="${tab === active ? 'on' : ''}">${tab}</span>`)
    .join('')}</div><span class="clock">20:45</span></div>`;

export const homeScreenHtml = `${topbar('Home')}
<div class="hero-card">
  <span class="badge">Welcome to CBR TV</span>
  <b>Premier League Night</b>
  <span class="s">Live now · Sports 1 · 20:45</span>
</div>
<div class="row-h">Continue watching</div>
${rail(['BBC One', 'Sky Cinema', 'Documentary S2E4', 'Kids Zone'])}
<div class="row-h">Movies</div>
${rail(['Action', 'Comedy', 'Drama', 'Sci-Fi', 'Thriller'], true)}`;

const guideRow = (channel: string, slots: Array<[string, number, number]>) =>
  `<div class="grow"><div class="ch">${channel}</div><div class="prog">${slots
    .map(([title, isNow, flex]) => `<div class="${isNow ? 'now' : ''}" style="flex:${flex}">${title}</div>`)
    .join('')}</div></div>`;

export const guideScreenHtml = `${topbar('Guide')}
<div class="guide">
  <div class="s" style="margin-bottom:1cqw">Today · 20:00 – 23:00</div>
  ${guideRow('1 · BBC One', [['News at Ten', 1, 1], ['Match of the Day', 0, 2], ['Weather', 0, 1]])}
  ${guideRow('2 · Sky Sports', [['Premier League Live', 1, 3], ['Post-match', 0, 1]])}
  ${guideRow('3 · Sky Cinema', [['Action Movie', 1, 2], ['Late Show', 0, 2]])}
  ${guideRow('4 · Kids', [['Cartoons', 1, 1], ['Bedtime', 0, 1], ['Quiz', 0, 2]])}
  ${guideRow('5 · Docs', [['Planet Earth', 1, 2], ['Ocean', 0, 2]])}
</div>`;

export const playScreenHtml = `<div class="osd-top">
  <span class="live">LIVE</span>
  <b class="t">Premier League Live</b>
  <span class="s">Sky Sports · 1080p</span>
  <span class="clock" style="margin-left:auto">20:45</span>
</div>
<div class="osd-bot">
  <div class="s">Premier League · Matchday 14</div>
  <div class="bar"><b></b></div>
  <div class="chips">
    <span class="chip">Audio: English</span>
    <span class="chip">Subtitles</span>
    <span class="chip">Picture: Fit</span>
    <span class="chip">Sleep timer</span>
    <span class="chip">Mini player</span>
    <span class="chip rec">● Record</span>
  </div>
</div>`;

export const matchScreenHtml = `${topbar('Home')}
<div class="row-h">Match Center</div>
<div class="match">
  <div>Arsenal<small>Premier League</small></div>
  <div class="sc">2 – 1<small class="live-dot">● 67'</small></div>
  <div class="r">Chelsea</div>
</div>
<div class="match">
  <div>Real Madrid<small>LaLiga</small></div>
  <div class="sc">0 – 0<small class="live-dot">● 12'</small></div>
  <div class="r">Sevilla</div>
</div>
<div class="match">
  <div>Inter<small>Serie A</small></div>
  <div class="sc" style="color:#9aa4b2">21:00</div>
  <div class="r">Milan</div>
</div>`;

export const phoneScreenHtml = `<div class="top" style="padding:4cqw">
  <div class="logo" style="width:8cqw;height:8cqw"><i style="border-left-width:3cqw;border-top-width:2cqw;border-bottom-width:2cqw"></i></div>
  <b class="t">CBR TV</b>
</div>
<div class="p-card g1"><span>Premier League Live</span></div>
<div class="s" style="padding:0 4cqw 2cqw;font-weight:600;color:#fff">Continue watching</div>
<div class="row2"><div class="g2"></div><div class="g3"></div><div class="g4"></div></div>
<div class="s" style="padding:4cqw 4cqw 2cqw;font-weight:600;color:#fff">Movies</div>
<div class="row2"><div class="g5"></div><div class="g6"></div><div class="g1"></div></div>
<div class="nav"><span class="on">Home</span><span>Live</span><span>Movies</span><span>Series</span><span>Guide</span></div>`;
