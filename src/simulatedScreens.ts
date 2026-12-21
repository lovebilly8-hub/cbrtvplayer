/**
 * Simulated TV & Mobile UI Screens
 * Engineered with strict overflow prevention, flexible container-adaptive typography,
 * and pristine element spacing to ensure crisp, non-colliding display across all viewport sizes.
 */

export const homeScreenHtml = `
<div class="top" style="display:flex;align-items:center;justify-content:space-between;padding:2cqw 3cqw;background:linear-gradient(180deg,rgba(0,0,0,0.7),transparent);">
  <div style="display:flex;align-items:center;gap:1.5cqw;">
    <div class="logo"><i></i></div>
    <b class="t" style="letter-spacing:-0.02em;">CBR TV</b>
    <div class="tabs" style="display:flex;gap:1.8cqw;margin-left:2cqw;">
      <span class="on">Home</span>
      <span>Live TV</span>
      <span>Movies</span>
      <span>Series</span>
      <span>Guide</span>
      <span>Favourites</span>
    </div>
  </div>
  <span class="clock">20:45</span>
</div>

<div class="hero-card" style="margin:0.5cqw 3cqw 1.5cqw;padding:2cqw;border-radius:1.5cqw;background:linear-gradient(100deg,rgba(0,0,0,0.85) 30%,rgba(0,0,0,0.2) 80%),linear-gradient(135deg,#7f1d1d,#d97706);display:flex;flex-direction:column;justify-content:flex-end;gap:0.6cqw;">
  <span class="badge">Welcome to CBR TV</span>
  <b style="font-size:3.2cqw;line-height:1.15;letter-spacing:-0.02em;">Premier League Night</b>
  <span class="s">Live now · Sky Sports 1 HD · 1080p 60fps</span>
</div>

<div class="row-h" style="padding:0 3cqw;margin:1cqw 0 0.6cqw;font-size:2cqw;font-weight:700;">Continue watching</div>
<div class="rail" style="display:flex;gap:1.2cqw;padding:0 3cqw;overflow:hidden;">
  <div class="card g1 focus" style="flex:0 0 18cqw;height:9.5cqw;"><span>BBC One HD</span></div>
  <div class="card g2" style="flex:0 0 18cqw;height:9.5cqw;"><span>Sky Cinema Action</span></div>
  <div class="card g3" style="flex:0 0 18cqw;height:9.5cqw;"><span>Planet Earth S03E04</span></div>
  <div class="card g4" style="flex:0 0 18cqw;height:9.5cqw;"><span>Discovery Channel</span></div>
</div>

<div class="row-h" style="padding:0 3cqw;margin:1.4cqw 0 0.6cqw;font-size:2cqw;font-weight:700;">Featured Movies</div>
<div class="rail" style="display:flex;gap:1.2cqw;padding:0 3cqw;overflow:hidden;">
  <div class="card p g1 focus" style="flex:0 0 12cqw;height:16cqw;"><span>Gladiator II</span></div>
  <div class="card p g2" style="flex:0 0 12cqw;height:16cqw;"><span>Dune: Part Two</span></div>
  <div class="card p g3" style="flex:0 0 12cqw;height:16cqw;"><span>Oppenheimer</span></div>
  <div class="card p g4" style="flex:0 0 12cqw;height:16cqw;"><span>Civil War</span></div>
  <div class="card p g5" style="flex:0 0 12cqw;height:16cqw;"><span>Furiosa</span></div>
</div>
`;

export const guideScreenHtml = `
<div class="top" style="display:flex;align-items:center;justify-content:space-between;padding:2cqw 3cqw;background:linear-gradient(180deg,rgba(0,0,0,0.7),transparent);">
  <div style="display:flex;align-items:center;gap:1.5cqw;">
    <div class="logo"><i></i></div>
    <b class="t">CBR TV</b>
    <div class="tabs" style="display:flex;gap:1.8cqw;margin-left:2cqw;">
      <span>Home</span>
      <span>Live TV</span>
      <span>Movies</span>
      <span>Series</span>
      <span class="on">Guide</span>
      <span>Favourites</span>
    </div>
  </div>
  <span class="clock">20:45</span>
</div>

<div class="guide" style="padding:0 3cqw;display:flex;flex-direction:column;gap:0.8cqw;">
  <div class="s" style="margin-bottom:0.4cqw;font-size:1.6cqw;font-weight:600;display:flex;justify-content:space-between;">
    <span>Today · 20:00 – 23:00 (EPG)</span>
    <span style="color:var(--gold);">All Channels</span>
  </div>

  <div class="grow" style="display:flex;align-items:center;gap:0.8cqw;">
    <div class="ch" style="width:24%;flex-shrink:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1cqw 1.2cqw;background:#1b1f27;border-radius:0.8cqw;border-left:3px solid var(--gold);font-weight:600;font-size:1.5cqw;">
      1 · BBC One HD
    </div>
    <div class="prog" style="flex:1;display:flex;gap:0.6cqw;min-width:0;">
      <div class="now" style="flex:1.4;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1cqw 1.2cqw;border-radius:0.8cqw;font-size:1.4cqw;">
        News at Ten (Live)
      </div>
      <div style="flex:1.8;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1cqw 1.2cqw;background:#232834;border-radius:0.8cqw;font-size:1.4cqw;color:#9aa4b2;">
        Match of the Day
      </div>
      <div style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1cqw 1.2cqw;background:#232834;border-radius:0.8cqw;font-size:1.4cqw;color:#9aa4b2;">
        Weather
      </div>
    </div>
  </div>

  <div class="grow" style="display:flex;align-items:center;gap:0.8cqw;">
    <div class="ch" style="width:24%;flex-shrink:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1cqw 1.2cqw;background:#1b1f27;border-radius:0.8cqw;border-left:3px solid var(--gold);font-weight:600;font-size:1.5cqw;">
      2 · Sky Sports Live
    </div>
    <div class="prog" style="flex:1;display:flex;gap:0.6cqw;min-width:0;">
      <div class="now" style="flex:2.5;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1cqw 1.2cqw;border-radius:0.8cqw;font-size:1.4cqw;">
        Premier League: Chelsea vs Arsenal
      </div>
      <div style="flex:1.2;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1cqw 1.2cqw;background:#232834;border-radius:0.8cqw;font-size:1.4cqw;color:#9aa4b2;">
        Post-Match Analysis
      </div>
    </div>
  </div>

  <div class="grow" style="display:flex;align-items:center;gap:0.8cqw;">
    <div class="ch" style="width:24%;flex-shrink:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1cqw 1.2cqw;background:#1b1f27;border-radius:0.8cqw;border-left:3px solid var(--gold);font-weight:600;font-size:1.5cqw;">
      3 · Sky Cinema Premiere
    </div>
    <div class="prog" style="flex:1;display:flex;gap:0.6cqw;min-width:0;">
      <div class="now" style="flex:2.2;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1cqw 1.2cqw;border-radius:0.8cqw;font-size:1.4cqw;">
        Mission: Impossible - Dead Reckoning
      </div>
      <div style="flex:1.5;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1cqw 1.2cqw;background:#232834;border-radius:0.8cqw;font-size:1.4cqw;color:#9aa4b2;">
        The Late Movie
      </div>
    </div>
  </div>

  <div class="grow" style="display:flex;align-items:center;gap:0.8cqw;">
    <div class="ch" style="width:24%;flex-shrink:0;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1cqw 1.2cqw;background:#1b1f27;border-radius:0.8cqw;border-left:3px solid var(--gold);font-weight:600;font-size:1.5cqw;">
      4 · Discovery HD
    </div>
    <div class="prog" style="flex:1;display:flex;gap:0.6cqw;min-width:0;">
      <div class="now" style="flex:1.8;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1cqw 1.2cqw;border-radius:0.8cqw;font-size:1.4cqw;">
        Planet Earth III: Deep Oceans
      </div>
      <div style="flex:1.8;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:1cqw 1.2cqw;background:#232834;border-radius:0.8cqw;font-size:1.4cqw;color:#9aa4b2;">
        MythBusters Mega Marathon
      </div>
    </div>
  </div>
</div>
`;

export const playScreenHtml = `
<div class="osd-top" style="display:flex;align-items:center;justify-content:space-between;padding:2cqw 3cqw;background:linear-gradient(180deg,rgba(0,0,0,0.85),transparent);">
  <div style="display:flex;align-items:center;gap:1.4cqw;min-width:0;">
    <span class="live" style="background:#e50914;padding:0.3cqw 1cqw;border-radius:0.5cqw;font-weight:700;font-size:1.3cqw;">LIVE</span>
    <b class="t" style="font-size:2.2cqw;white-space:nowrap;">Premier League Live: Arsenal vs Chelsea</b>
    <span class="s" style="font-size:1.6cqw;white-space:nowrap;color:#9aa4b2;">Sky Sports Main Event · 1080p 60fps</span>
  </div>
  <span class="clock" style="font-size:1.8cqw;font-weight:600;color:#eef1f5;">20:45</span>
</div>

<div class="osd-bot" style="position:absolute;bottom:0;left:0;right:0;padding:2.5cqw 3cqw;background:linear-gradient(transparent,rgba(0,0,0,0.92));">
  <div style="display:flex;align-items:center;justify-content:space-between;font-size:1.6cqw;color:#9aa4b2;margin-bottom:0.6cqw;">
    <span style="color:#fff;font-weight:600;">Matchday 14 · Stamford Bridge</span>
    <span style="color:var(--gold);font-weight:600;">Live Feed (Direct TS)</span>
  </div>
  
  <div class="bar" style="height:0.6cqw;background:rgba(255,255,255,0.25);border-radius:99px;margin:1cqw 0;overflow:hidden;">
    <b style="display:block;height:100%;width:68%;background:var(--gold);border-radius:99px;"></b>
  </div>

  <div class="chips" style="display:flex;flex-wrap:wrap;gap:1cqw;margin-top:1.2cqw;">
    <span class="chip" style="padding:0.6cqw 1.4cqw;border-radius:99px;background:rgba(255,255,255,0.16);font-size:1.4cqw;font-weight:500;">Audio: English 5.1</span>
    <span class="chip" style="padding:0.6cqw 1.4cqw;border-radius:99px;background:rgba(255,255,255,0.16);font-size:1.4cqw;font-weight:500;">Subtitles: EN</span>
    <span class="chip" style="padding:0.6cqw 1.4cqw;border-radius:99px;background:rgba(255,255,255,0.16);font-size:1.4cqw;font-weight:500;">Aspect: 16:9 Fit</span>
    <span class="chip" style="padding:0.6cqw 1.4cqw;border-radius:99px;background:rgba(255,255,255,0.16);font-size:1.4cqw;font-weight:500;">Sleep Timer: Off</span>
    <span class="chip rec" style="padding:0.6cqw 1.4cqw;border-radius:99px;background:rgba(229,9,20,0.9);color:#fff;font-size:1.4cqw;font-weight:600;">● Record Live</span>
  </div>
</div>
`;

export const matchScreenHtml = `
<div class="top" style="display:flex;align-items:center;justify-content:space-between;padding:2cqw 3cqw;background:linear-gradient(180deg,rgba(0,0,0,0.7),transparent);">
  <div style="display:flex;align-items:center;gap:1.5cqw;">
    <div class="logo"><i></i></div>
    <b class="t">CBR TV</b>
    <div class="tabs" style="display:flex;gap:1.8cqw;margin-left:2cqw;">
      <span class="on">Home</span>
      <span>Live TV</span>
      <span>Movies</span>
      <span>Series</span>
      <span>Guide</span>
      <span>Favourites</span>
    </div>
  </div>
  <span class="clock">20:45</span>
</div>

<div class="row-h" style="padding:0 3cqw;margin:0.8cqw 0 1.2cqw;font-size:2.2cqw;font-weight:700;display:flex;align-items:center;gap:1cqw;">
  <span>Match Center</span>
  <span class="badge" style="background:rgba(229,9,20,0.2);color:#ff5f57;border:1px solid rgba(229,9,20,0.4);">3 Matches Live</span>
</div>

<div class="match" style="display:grid;grid-template-columns:1fr 14cqw 1fr;align-items:center;background:#1b1f27;border-radius:1.2cqw;padding:1.4cqw 2cqw;margin:0 3cqw 1.2cqw;border:1px solid rgba(255,255,255,0.08);">
  <div style="min-width:0;overflow:hidden;text-overflow:ellipsis;">
    <div style="font-size:1.9cqw;font-weight:700;">Arsenal</div>
    <small style="font-size:1.3cqw;color:#9aa4b2;">Premier League · Emirates</small>
  </div>
  <div class="sc" style="text-align:center;font:700 2.8cqw Outfit,Inter,sans-serif;color:var(--gold);">
    2 – 1
    <small class="live-dot" style="display:block;font-size:1.3cqw;color:#ff4d4f;font-weight:700;">● 67' Live</small>
  </div>
  <div class="r" style="text-align:right;min-width:0;overflow:hidden;text-overflow:ellipsis;">
    <div style="font-size:1.9cqw;font-weight:700;">Chelsea</div>
    <small style="font-size:1.3cqw;color:#9aa4b2;">Click to Stream</small>
  </div>
</div>

<div class="match" style="display:grid;grid-template-columns:1fr 14cqw 1fr;align-items:center;background:#1b1f27;border-radius:1.2cqw;padding:1.4cqw 2cqw;margin:0 3cqw 1.2cqw;border:1px solid rgba(255,255,255,0.08);">
  <div style="min-width:0;overflow:hidden;text-overflow:ellipsis;">
    <div style="font-size:1.9cqw;font-weight:700;">Real Madrid</div>
    <small style="font-size:1.3cqw;color:#9aa4b2;">LaLiga · Bernabéu</small>
  </div>
  <div class="sc" style="text-align:center;font:700 2.8cqw Outfit,Inter,sans-serif;color:var(--gold);">
    0 – 0
    <small class="live-dot" style="display:block;font-size:1.3cqw;color:#ff4d4f;font-weight:700;">● 12' Live</small>
  </div>
  <div class="r" style="text-align:right;min-width:0;overflow:hidden;text-overflow:ellipsis;">
    <div style="font-size:1.9cqw;font-weight:700;">Sevilla</div>
    <small style="font-size:1.3cqw;color:#9aa4b2;">Click to Stream</small>
  </div>
</div>

<div class="match" style="display:grid;grid-template-columns:1fr 14cqw 1fr;align-items:center;background:#1b1f27;border-radius:1.2cqw;padding:1.4cqw 2cqw;margin:0 3cqw 1.2cqw;border:1px solid rgba(255,255,255,0.08);">
  <div style="min-width:0;overflow:hidden;text-overflow:ellipsis;">
    <div style="font-size:1.9cqw;font-weight:700;">Inter Milan</div>
    <small style="font-size:1.3cqw;color:#9aa4b2;">Serie A · San Siro</small>
  </div>
  <div class="sc" style="text-align:center;font:700 2.4cqw Outfit,Inter,sans-serif;color:#9aa4b2;">
    21:00
    <small style="display:block;font-size:1.3cqw;color:#9aa4b2;font-weight:400;">Upcoming</small>
  </div>
  <div class="r" style="text-align:right;min-width:0;overflow:hidden;text-overflow:ellipsis;">
    <div style="font-size:1.9cqw;font-weight:700;">AC Milan</div>
    <small style="font-size:1.3cqw;color:#9aa4b2;">Derby della Madonnina</small>
  </div>
</div>
`;

export const phoneScreenHtml = `
<div style="padding:4cqw 4cqw 2cqw;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #1f2530;">
  <div style="display:flex;align-items:center;gap:2cqw;">
    <div class="logo" style="width:7cqw;height:7cqw;border-radius:1.8cqw;background:#15181d;border:1px solid #333;display:grid;place-items:center;">
      <i style="border-left:2.5cqw solid var(--gold);border-top:1.6cqw solid transparent;border-bottom:1.6cqw solid transparent;margin-left:0.5cqw;"></i>
    </div>
    <b class="t" style="font-size:5.5cqw;">CBR TV</b>
  </div>
  <span style="font-size:3.8cqw;font-weight:600;color:var(--gold);">Mobile</span>
</div>

<div class="p-card g1" style="margin:3.5cqw 3.5cqw 2cqw;height:32cqw;border-radius:2.5cqw;display:flex;align-items:flex-end;padding:3cqw;position:relative;overflow:hidden;">
  <span style="position:relative;z-index:1;font-weight:700;font-size:4.2cqw;line-height:1.2;">Premier League Live<br/><small style="font-size:3.2cqw;font-weight:400;color:#ffcf70;">Sky Sports 1 HD</small></span>
</div>

<div class="s" style="padding:2cqw 4cqw 1cqw;font-weight:700;color:#fff;font-size:3.8cqw;">Continue watching</div>
<div class="row2" style="display:flex;gap:2cqw;padding:0 3.5cqw;">
  <div class="g2" style="flex:1;height:20cqw;border-radius:2cqw;display:flex;align-items:flex-end;padding:2cqw;font-size:2.8cqw;font-weight:600;"><span>BBC One</span></div>
  <div class="g3" style="flex:1;height:20cqw;border-radius:2cqw;display:flex;align-items:flex-end;padding:2cqw;font-size:2.8cqw;font-weight:600;"><span>Sky Cinema</span></div>
  <div class="g4" style="flex:1;height:20cqw;border-radius:2cqw;display:flex;align-items:flex-end;padding:2cqw;font-size:2.8cqw;font-weight:600;"><span>Kids Zone</span></div>
</div>

<div class="s" style="padding:3cqw 4cqw 1cqw;font-weight:700;color:#fff;font-size:3.8cqw;">Top Movies &amp; Series</div>
<div class="row2" style="display:flex;gap:2cqw;padding:0 3.5cqw;">
  <div class="g5" style="flex:1;height:20cqw;border-radius:2cqw;display:flex;align-items:flex-end;padding:2cqw;font-size:2.8cqw;font-weight:600;"><span>Gladiator II</span></div>
  <div class="g6" style="flex:1;height:20cqw;border-radius:2cqw;display:flex;align-items:flex-end;padding:2cqw;font-size:2.8cqw;font-weight:600;"><span>Dune II</span></div>
  <div class="g1" style="flex:1;height:20cqw;border-radius:2cqw;display:flex;align-items:flex-end;padding:2cqw;font-size:2.8cqw;font-weight:600;"><span>Oppenheimer</span></div>
</div>

<div class="nav" style="position:absolute;bottom:0;left:0;right:0;display:flex;justify-content:space-around;padding:3cqw 0;background:#10131a;border-top:1px solid #262c36;font-size:3.4cqw;color:#9aa4b2;">
  <span class="on" style="color:var(--gold);font-weight:700;">Home</span>
  <span>Live</span>
  <span>Movies</span>
  <span>Series</span>
  <span>Guide</span>
</div>
`;
