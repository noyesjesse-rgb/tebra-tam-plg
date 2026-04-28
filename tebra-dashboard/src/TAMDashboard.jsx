import React, { useState, useMemo } from 'react';

const TAM_DATA = [
  {tebra_segment: "Chiropractic", size_class: "Fewer than 5", establishments: 29118},
  {tebra_segment: "Chiropractic", size_class: "5 to 9", establishments: 7603},
  {tebra_segment: "Chiropractic", size_class: "10 to 19", establishments: 1917},
  {tebra_segment: "Chiropractic", size_class: "20 to 49", establishments: 298},
  {tebra_segment: "Chiropractic", size_class: "50 to 99", establishments: 31},
  {tebra_segment: "Chiropractic", size_class: "100 to 249", establishments: 10},
  {tebra_segment: "Out of ICP", size_class: "Fewer than 5", establishments: 99183},
  {tebra_segment: "Out of ICP", size_class: "5 to 9", establishments: 63376},
  {tebra_segment: "Out of ICP", size_class: "10 to 19", establishments: 42549},
  {tebra_segment: "Out of ICP", size_class: "20 to 49", establishments: 22060},
  {tebra_segment: "Out of ICP", size_class: "50 to 99", establishments: 7018},
  {tebra_segment: "Out of ICP", size_class: "100 to 249", establishments: 3921},
  {tebra_segment: "Out of ICP", size_class: "250 to 499", establishments: 951},
  {tebra_segment: "Out of ICP", size_class: "500 to 999", establishments: 384},
  {tebra_segment: "Out of ICP", size_class: "1000 or more", establishments: 159},
  {tebra_segment: "Mental Health", size_class: "Fewer than 5", establishments: 25951},
  {tebra_segment: "Mental Health", size_class: "5 to 9", establishments: 5657},
  {tebra_segment: "Mental Health", size_class: "10 to 19", establishments: 4452},
  {tebra_segment: "Mental Health", size_class: "20 to 49", establishments: 3619},
  {tebra_segment: "Mental Health", size_class: "50 to 99", establishments: 1138},
  {tebra_segment: "Mental Health", size_class: "100 to 249", establishments: 548},
  {tebra_segment: "Mental Health", size_class: "250 to 499", establishments: 22},
  {tebra_segment: "Optometry", size_class: "Fewer than 5", establishments: 10229},
  {tebra_segment: "Optometry", size_class: "5 to 9", establishments: 6178},
  {tebra_segment: "Optometry", size_class: "10 to 19", establishments: 3196},
  {tebra_segment: "Optometry", size_class: "20 to 49", establishments: 948},
  {tebra_segment: "Optometry", size_class: "50 to 99", establishments: 120},
  {tebra_segment: "Optometry", size_class: "100 to 249", establishments: 24},
  {tebra_segment: "Other Practitioners", size_class: "Fewer than 5", establishments: 21139},
  {tebra_segment: "Other Practitioners", size_class: "5 to 9", establishments: 2923},
  {tebra_segment: "Other Practitioners", size_class: "10 to 19", establishments: 1470},
  {tebra_segment: "Other Practitioners", size_class: "20 to 49", establishments: 897},
  {tebra_segment: "Other Practitioners", size_class: "50 to 99", establishments: 183},
  {tebra_segment: "Other Practitioners", size_class: "100 to 249", establishments: 50},
  {tebra_segment: "Other Practitioners", size_class: "500 to 999", establishments: 4},
  {tebra_segment: "Physical/Speech Therapy", size_class: "Fewer than 5", establishments: 23843},
  {tebra_segment: "Physical/Speech Therapy", size_class: "5 to 9", establishments: 9769},
  {tebra_segment: "Physical/Speech Therapy", size_class: "10 to 19", establishments: 5739},
  {tebra_segment: "Physical/Speech Therapy", size_class: "20 to 49", establishments: 2593},
  {tebra_segment: "Physical/Speech Therapy", size_class: "50 to 99", establishments: 679},
  {tebra_segment: "Physical/Speech Therapy", size_class: "100 to 249", establishments: 330},
  {tebra_segment: "Physical/Speech Therapy", size_class: "250 to 499", establishments: 80},
  {tebra_segment: "Physical/Speech Therapy", size_class: "500 to 999", establishments: 24},
  {tebra_segment: "Physical/Speech Therapy", size_class: "1000 or more", establishments: 4},
  {tebra_segment: "Podiatry", size_class: "Fewer than 5", establishments: 4506},
  {tebra_segment: "Podiatry", size_class: "5 to 9", establishments: 1642},
  {tebra_segment: "Podiatry", size_class: "10 to 19", establishments: 545},
  {tebra_segment: "Podiatry", size_class: "20 to 49", establishments: 175},
  {tebra_segment: "Podiatry", size_class: "50 to 99", establishments: 13},
  {tebra_segment: "Podiatry", size_class: "100 to 249", establishments: 5},
  {tebra_segment: "Primary Care & Specialty Physicians", size_class: "5 to 9", establishments: 39901},
  {tebra_segment: "Primary Care & Specialty Physicians", size_class: "10 to 19", establishments: 27945},
  {tebra_segment: "Primary Care & Specialty Physicians", size_class: "20 to 49", establishments: 18616},
  {tebra_segment: "Primary Care & Specialty Physicians", size_class: "50 to 99", establishments: 5320},
  {tebra_segment: "Primary Care & Specialty Physicians", size_class: "100 to 249", establishments: 2497},
  {tebra_segment: "Primary Care & Specialty Physicians", size_class: "1000 or more", establishments: 93},
];

const WIN_LOSS = {
  "Mental Health": {
    opps: 3794, wins: 1062, losses: 2274, winRate: 28.0, bookings: 5352958, mqls: 10249,
    specialties: [
      {name: "Psychiatric Nurse Practitioner", opps: 1219, wins: 547, winRate: 50.2, bookings: 2123387},
      {name: "Mental Health Therapist", opps: 1126, wins: 222, winRate: 22.6, bookings: 1588579},
      {name: "Psychiatrist", opps: 773, wins: 207, winRate: 31.0, bookings: 1233913},
      {name: "Social Worker (LCSW)", opps: 353, wins: 48, winRate: 15.6, bookings: 183379},
      {name: "Psychologist", opps: 300, wins: 37, winRate: 13.8, bookings: 215124},
      {name: "Counselor", opps: 23, wins: 1, winRate: 5.0, bookings: 8576},
    ],
  },
  "Primary Care & Specialty Physicians": {
    opps: 7352, wins: 2320, losses: 4084, winRate: 31.6, bookings: 13060644, mqls: 17242,
    specialties: [
      {name: "Family Medicine Practitioner", opps: 1583, wins: 597, winRate: 43.7, bookings: 2913427},
      {name: "Nurse Practitioner", opps: 892, wins: 389, winRate: 49.4, bookings: 1502013},
      {name: "Primary Care Provider", opps: 667, wins: 236, winRate: 40.8, bookings: 1353953},
      {name: "Internist", opps: 450, wins: 127, winRate: 33.2, bookings: 682855},
      {name: "General Practitioner", opps: 376, wins: 135, winRate: 39.7, bookings: 618122},
      {name: "Medical Clinic", opps: 244, wins: 66, winRate: 31.3, bookings: 450842},
      {name: "Pain Management Specialist", opps: 234, wins: 65, winRate: 32.3, bookings: 649983},
      {name: "Urgent Care Specialist", opps: 229, wins: 73, winRate: 38.6, bookings: 653368},
      {name: "Concierge Medicine", opps: 196, wins: 56, winRate: 32.6, bookings: 262966},
      {name: "Obstetrician and Gynecologist", opps: 191, wins: 45, winRate: 26.8, bookings: 399918},
      {name: "Pediatrician", opps: 190, wins: 39, winRate: 24.1, bookings: 266176},
      {name: "Dermatologist", opps: 121, wins: 16, winRate: 15.5, bookings: 78938},
      {name: "Cardiologist", opps: 104, wins: 15, winRate: 16.3, bookings: 109001},
      {name: "Other specialists (37 more)", opps: 1675, wins: 461, winRate: 27.5, bookings: 2918782},
    ],
  },
  "Physical/Speech Therapy": {
    opps: 468, wins: 69, losses: 330, winRate: 14.7, bookings: 302248, mqls: 1670,
    specialties: [
      {name: "Physical Therapist", opps: 262, wins: 42, winRate: 18.5, bookings: 149117},
      {name: "Speech Therapist", opps: 106, wins: 10, winRate: 11.1, bookings: 37581},
      {name: "Occupational Therapist", opps: 84, wins: 15, winRate: 21.7, bookings: 108853},
      {name: "Audiologist", opps: 16, wins: 2, winRate: 15.4, bookings: 6697},
    ],
  },
  "Other Practitioners": {
    opps: 675, wins: 109, losses: 493, winRate: 16.1, bookings: 450957, mqls: 2265,
    specialties: [
      {name: "Med Spa Practitioner", opps: 547, wins: 83, winRate: 17.0, bookings: 337020},
      {name: "Acupuncturist", opps: 67, wins: 13, winRate: 21.3, bookings: 73663},
      {name: "Nutritionist", opps: 48, wins: 13, winRate: 31.0, bookings: 40274},
      {name: "Registered Dietician", opps: 13, wins: 0, winRate: 0.0, bookings: 0},
    ],
  },
  "Podiatry": {
    opps: 202, wins: 37, losses: 142, winRate: 18.3, bookings: 309573, mqls: 393,
    specialties: [{name: "Podiatrist", opps: 202, wins: 37, winRate: 20.7, bookings: 309573}],
  },
  "Chiropractic": {
    opps: 249, wins: 23, losses: 202, winRate: 9.2, bookings: 115380, mqls: 905,
    specialties: [{name: "Chiropractor", opps: 249, wins: 23, winRate: 10.2, bookings: 115380}],
  },
  "Optometry": {
    opps: 13, wins: 0, losses: 11, winRate: 0.0, bookings: 0, mqls: 178,
    specialties: [{name: "Optometrist", opps: 13, wins: 0, winRate: 0.0, bookings: 0}],
  },
  "Out of ICP": {
    opps: 2080, wins: 681, winRate: 32.7, bookings: 5747042, mqls: 6718,
    specialties: [],
  },
};

const SIZE_ORDER = ["Fewer than 5", "5 to 9", "10 to 19", "20 to 49", "50 to 99", "100 to 249", "250 to 499", "500 to 999", "1000 or more"];
const SIZE_TO_PROVIDER = {
  "Fewer than 5": "~1 provider",
  "5 to 9": "~2-3 providers",
  "10 to 19": "~4-10 providers",
  "20 to 49": "~10-25 providers",
  "50 to 99": "~25-50 providers",
  "100 to 249": "50+ providers",
  "250 to 499": "50+ providers",
  "500 to 999": "50+ providers",
  "1000 or more": "50+ providers",
};
const SWEET_SPOT_SIZES = ["Fewer than 5", "5 to 9"];

const SEGMENT_ORDER = [
  "Primary Care & Specialty Physicians",
  "Mental Health",
  "Chiropractic",
  "Physical/Speech Therapy",
  "Optometry",
  "Other Practitioners",
  "Podiatry",
  "Out of ICP",
];

const fmt = (n) => n == null ? "—" : n.toLocaleString();
const fmtK = (n) => {
  if (n == null) return "—";
  if (n >= 1000) return (n/1000).toFixed(n >= 10000 ? 0 : 1) + "K";
  return n.toString();
};
const fmtMoney = (n) => {
  if (n == null || n === 0) return "—";
  if (n >= 1000000) return "$" + (n/1000000).toFixed(1) + "M";
  if (n >= 1000) return "$" + Math.round(n/1000) + "K";
  return "$" + n;
};

export default function TAMDashboard() {
  const [hoveredCell, setHoveredCell] = useState(null);
  const [highlightSweetSpot, setHighlightSweetSpot] = useState(true);
  const [expandedSegment, setExpandedSegment] = useState("Mental Health");

  const matrix = useMemo(() => {
    const m = {};
    SEGMENT_ORDER.forEach(seg => {
      m[seg] = {};
      SIZE_ORDER.forEach(size => { m[seg][size] = 0; });
    });
    TAM_DATA.forEach(row => {
      m[row.tebra_segment][row.size_class] = row.establishments;
    });
    return m;
  }, []);

  const segmentTotals = useMemo(() => {
    const t = {};
    SEGMENT_ORDER.forEach(seg => {
      t[seg] = SIZE_ORDER.reduce((sum, size) => sum + (matrix[seg][size] || 0), 0);
    });
    return t;
  }, [matrix]);

  const sizeTotals = useMemo(() => {
    const t = {};
    SIZE_ORDER.forEach(size => {
      t[size] = SEGMENT_ORDER.reduce((sum, seg) => sum + (matrix[seg][size] || 0), 0);
    });
    return t;
  }, [matrix]);

  const grandTotal = Object.values(segmentTotals).reduce((a,b) => a+b, 0);
  const icpTotal = SEGMENT_ORDER.filter(s => s !== "Out of ICP").reduce((sum, seg) => sum + segmentTotals[seg], 0);
  const sweetSpotTotal = SEGMENT_ORDER.filter(s => s !== "Out of ICP").reduce((sum, seg) => {
    return sum + SWEET_SPOT_SIZES.reduce((s2, sz) => s2 + matrix[seg][sz], 0);
  }, 0);
  const totalTrackedOpps = SEGMENT_ORDER.filter(s => s !== "Out of ICP").reduce((sum, seg) => sum + (WIN_LOSS[seg]?.opps || 0), 0);

  const maxICPCell = useMemo(() => {
    let max = 0;
    SEGMENT_ORDER.forEach(seg => {
      if (seg === "Out of ICP") return;
      SIZE_ORDER.forEach(size => {
        if (matrix[seg][size] > max) max = matrix[seg][size];
      });
    });
    return max;
  }, [matrix]);

  const cellColor = (segment, size, value) => {
    if (segment === "Out of ICP") {
      if (value === 0) return "#f5f3ee";
      const intensity = Math.min(1, Math.sqrt(value / maxICPCell));
      const grey = Math.round(220 - intensity * 60);
      return `rgb(${grey}, ${grey}, ${grey})`;
    }
    if (value === 0) return "#f5f3ee";
    const intensity = Math.min(1, Math.sqrt(value / maxICPCell));
    const r = Math.round(230 - intensity * 230);
    const g = Math.round(230 - intensity * 172);
    const b = Math.round(220 - intensity * 153);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const cellTextColor = (segment, value) => {
    if (value === 0) return "#c8c2b5";
    const intensity = Math.min(1, Math.sqrt(value / maxICPCell));
    if (segment === "Out of ICP") return intensity > 0.5 ? "#fff" : "#6b6356";
    return intensity > 0.45 ? "#fff" : "#003A43";
  };

  const bubbleData = useMemo(() => {
    return SEGMENT_ORDER.filter(s => s !== "Out of ICP").map(seg => {
      const sweetSpot = SWEET_SPOT_SIZES.reduce((s, sz) => s + matrix[seg][sz], 0);
      const wl = WIN_LOSS[seg];
      return {
        segment: seg,
        sweetSpot,
        total: segmentTotals[seg],
        winRate: wl?.winRate ?? null,
        opps: wl?.opps ?? 0,
        bookings: wl?.bookings ?? 0,
      };
    });
  }, [matrix, segmentTotals]);

  return (
    <div style={{
      minHeight: '100vh',
      background: '#faf7f0',
      fontFamily: '"IBM Plex Sans", -apple-system, sans-serif',
      color: '#1a1a1a',
      padding: '40px 32px 80px',
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@400;500;600;700&family=IBM+Plex+Sans:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');
        body { margin: 0; }
        .heat-cell:hover { outline: 2px solid #FF8D6E; outline-offset: -2px; cursor: pointer; z-index: 5; position: relative; }
        .sweet-spot-cell { position: relative; }
        .sweet-spot-cell::after { content: ""; position: absolute; inset: 0; border: 2px solid #FF8D6E; pointer-events: none; z-index: 2; }
        .seg-row:hover { background: rgba(0, 58, 67, 0.03); }
        .toggle-btn { background: transparent; border: 1px solid #003A43; color: #003A43; padding: 8px 16px; font-size: 12px; font-family: "IBM Plex Mono", monospace; letter-spacing: 0.5px; text-transform: uppercase; cursor: pointer; transition: all 0.2s; }
        .toggle-btn.active { background: #003A43; color: #faf7f0; }
        .toggle-btn:hover:not(.active) { background: rgba(0, 58, 67, 0.08); }
        .quad-bubble:hover { transform: translate(-50%, -50%) scale(1.08); cursor: pointer; }
        .seg-clickable { cursor: pointer; transition: background 0.15s; }
        .seg-clickable:hover { background: rgba(255,141,110,0.05) !important; }
      `}</style>

      <div style={{maxWidth: 1240, margin: '0 auto'}}>

        {/* HEADER */}
        <div style={{borderBottom: '1px solid #003A43', paddingBottom: 28, marginBottom: 36}}>
          <div style={{fontFamily: '"IBM Plex Mono", monospace', fontSize: 11, letterSpacing: '2px', color: '#FF8D6E', textTransform: 'uppercase', marginBottom: 12}}>
            PLG Strategy · Market Sizing · Confidential
          </div>
          <h1 style={{fontFamily: '"Fraunces", serif', fontWeight: 500, fontSize: 52, lineHeight: 1.05, color: '#003A43', margin: '0 0 20px', letterSpacing: '-0.02em'}}>
            Where we win <em style={{color: '#FF8D6E', fontStyle: 'italic'}}>vs.</em> where the market is.
          </h1>
          <p style={{fontSize: 17, lineHeight: 1.6, color: '#3a3a3a', maxWidth: 820, margin: 0}}>
            The U.S. ambulatory healthcare market contains <strong style={{color: '#003A43'}}>{fmt(grandTotal)} establishments</strong>. Within Tebra's serviceable market, <strong style={{color: '#003A43'}}>{fmt(sweetSpotTotal)} sit in the small-practice zone</strong> where PLG economics work — that's <strong>{Math.round(sweetSpotTotal/icpTotal*100)}% of our ICP</strong>. The dashboard maps that opportunity against current win-rate evidence so leadership can see where to expand the PLG bet beyond Phase 1.
          </p>
        </div>

        {/* HEADLINE STATS */}
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, background: '#003A43', marginBottom: 48, border: '1px solid #003A43'}}>
          {[
            { label: 'Total US Healthcare Market', value: fmt(grandTotal), unit: 'establishments', sub: 'BLS QCEW · 21 NAICS codes' },
            { label: 'Tebra ICP', value: fmt(icpTotal), unit: 'establishments', sub: `${Math.round(icpTotal/grandTotal*100)}% of total market`, highlight: true },
            { label: 'PLG Sweet Spot', value: fmt(sweetSpotTotal), unit: '<10 employees', sub: `${Math.round(sweetSpotTotal/icpTotal*100)}% of Tebra ICP`, highlight: true },
            { label: 'Win/Loss Tracked', value: fmt(totalTrackedOpps), unit: 'ICP opportunities', sub: 'FY25–Mar 2026' },
          ].map((stat, i) => (
            <div key={i} style={{background: stat.highlight ? '#003A43' : '#faf7f0', color: stat.highlight ? '#faf7f0' : '#1a1a1a', padding: '24px 22px'}}>
              <div style={{fontFamily: '"IBM Plex Mono", monospace', fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase', color: stat.highlight ? '#FF8D6E' : '#6b6356', marginBottom: 10}}>{stat.label}</div>
              <div style={{fontFamily: '"Fraunces", serif', fontSize: 38, fontWeight: 500, lineHeight: 1, marginBottom: 6, color: stat.highlight ? '#faf7f0' : '#003A43'}}>{stat.value}</div>
              <div style={{fontSize: 12, color: stat.highlight ? '#FF8D6E' : '#6b6356', marginBottom: 4}}>{stat.unit}</div>
              <div style={{fontSize: 12, color: stat.highlight ? '#a8c4c8' : '#8a8276', fontStyle: 'italic'}}>{stat.sub}</div>
            </div>
          ))}
        </div>

        {/* OPPORTUNITY QUADRANT */}
        <div style={{marginBottom: 56}}>
          <h2 style={{fontFamily: '"Fraunces", serif', fontWeight: 500, fontSize: 28, color: '#003A43', margin: '0 0 8px', letterSpacing: '-0.01em'}}>The strategic question, in one chart.</h2>
          <p style={{fontSize: 14, color: '#6b6356', margin: '0 0 24px', maxWidth: 720, lineHeight: 1.55}}>
            Each segment plotted by sweet-spot market size (x-axis) against current win rate (y-axis). Bubble size = opportunity volume. Upper-right is where we're winning AND where the market is.
          </p>

          <div style={{background: '#fff', border: '1px solid #003A43', padding: '40px 60px 56px', position: 'relative', height: 540}}>
            <div style={{position: 'relative', width: '100%', height: '100%'}}>
              <div style={{position: 'absolute', left: -36, top: '50%', transform: 'rotate(-90deg) translateX(50%)', transformOrigin: 'left center', fontFamily: '"IBM Plex Mono", monospace', fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6356', whiteSpace: 'nowrap'}}>Win Rate (%) →</div>
              <div style={{position: 'absolute', bottom: -36, left: '50%', transform: 'translateX(-50%)', fontFamily: '"IBM Plex Mono", monospace', fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#6b6356'}}>Sweet Spot Market Size →</div>

              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0}}>
                <line x1="50" y1="0" x2="50" y2="100" stroke="#e8e2d4" strokeWidth="0.2" strokeDasharray="1,1"/>
                <line x1="0" y1="50" x2="100" y2="50" stroke="#e8e2d4" strokeWidth="0.2" strokeDasharray="1,1"/>
                <line x1="0" y1={100 - (34/60*90 + 5)} x2="100" y2={100 - (34/60*90 + 5)} stroke="#FF8D6E" strokeWidth="0.3" strokeDasharray="2,1" opacity="0.5"/>
              </svg>

              <div style={{position: 'absolute', top: 8, right: 12, fontSize: 10, color: '#003A43', fontFamily: '"IBM Plex Mono", monospace', letterSpacing: '1px', opacity: 0.7}}>★ HIGH WR · BIG MARKET</div>
              <div style={{position: 'absolute', top: 8, left: 12, fontSize: 10, color: '#6b6356', fontFamily: '"IBM Plex Mono", monospace', letterSpacing: '1px', opacity: 0.7}}>HIGH WR · SMALL MARKET</div>
              <div style={{position: 'absolute', bottom: 8, right: 12, fontSize: 10, color: '#c9543a', fontFamily: '"IBM Plex Mono", monospace', letterSpacing: '1px', opacity: 0.7}}>⚠ LOW WR · BIG MARKET</div>
              <div style={{position: 'absolute', bottom: 8, left: 12, fontSize: 10, color: '#6b6356', fontFamily: '"IBM Plex Mono", monospace', letterSpacing: '1px', opacity: 0.7}}>LOW WR · SMALL MARKET</div>

              {bubbleData.map(d => {
                const maxSweet = Math.max(...bubbleData.map(b => b.sweetSpot));
                const xPct = (d.sweetSpot / maxSweet) * 88 + 6;
                const yPct = d.winRate != null ? 100 - ((d.winRate / 60) * 88 + 6) : 94;
                const maxOpps = Math.max(...bubbleData.map(b => b.opps));
                const bubbleSize = d.opps > 0 ? Math.max(24, Math.sqrt(d.opps/maxOpps) * 100) : 18;
                const isPhase1 = d.segment === "Mental Health";
                const noData = d.winRate == null || d.opps < 50;
                const isPC = d.segment === "Primary Care & Specialty Physicians";

                return (
                  <React.Fragment key={d.segment}>
                    <div className="quad-bubble"
                      style={{
                        position: 'absolute', left: `${xPct}%`, top: `${yPct}%`,
                        width: bubbleSize, height: bubbleSize, borderRadius: '50%',
                        background: isPhase1 ? '#FF8D6E' : (isPC ? '#003A43' : (noData ? 'rgba(168, 161, 147, 0.4)' : 'rgba(0, 58, 67, 0.6)')),
                        border: isPhase1 ? '2px solid #003A43' : (isPC ? '2px solid #FF8D6E' : '1px solid rgba(0, 58, 67, 0.3)'),
                        transform: 'translate(-50%, -50%)', transition: 'transform 0.2s',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: '#fff', fontSize: 10, fontWeight: 600, fontFamily: '"IBM Plex Mono", monospace',
                      }}
                      title={`${d.segment}\n${fmt(d.sweetSpot)} sweet-spot establishments\n${d.winRate != null ? d.winRate + '% win rate' : 'No win/loss data'}\n${fmt(d.opps)} opps tracked\n${fmtMoney(d.bookings)} bookings`}
                    >
                      {d.winRate != null ? `${d.winRate.toFixed(0)}%` : ''}
                    </div>
                    <div style={{
                      position: 'absolute',
                      left: `calc(${xPct}% + ${bubbleSize/2 + 6}px)`,
                      top: `${yPct}%`,
                      transform: 'translateY(-50%)',
                      fontSize: 11,
                      fontWeight: (isPhase1 || isPC) ? 600 : 500,
                      color: isPhase1 ? '#FF8D6E' : (isPC ? '#003A43' : '#003A43'),
                      pointerEvents: 'none',
                      whiteSpace: 'nowrap',
                    }}>
                      {d.segment}{isPhase1 ? ' ★' : ''}{isPC ? ' ●' : ''}
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
            <div style={{position: 'absolute', top: 16, right: 24, fontSize: 10, fontFamily: '"IBM Plex Mono", monospace', color: '#FF8D6E', letterSpacing: '0.5px'}}>⋯⋯ Co. avg win rate (34%)</div>
          </div>

          <div style={{marginTop: 16, padding: '16px 20px', background: '#003A43', color: '#faf7f0', fontSize: 13, lineHeight: 1.6}}>
            <strong style={{color: '#FF8D6E', fontFamily: '"IBM Plex Mono", monospace', fontSize: 11, letterSpacing: '1px', textTransform: 'uppercase'}}>The read:</strong> Primary Care (●) sits in the upper-right — large market, above-average win rate, $13M in tracked bookings. <strong style={{color: '#fff'}}>It's the natural Phase 2 candidate.</strong> Mental Health (★, Phase 1) is below company average overall — but Psych NPs alone convert at 50.2%. Chiropractic, Optometry, and PT sit in the lower-left where we're not currently winning.
          </div>
        </div>

        {/* HEATMAP */}
        <div style={{marginBottom: 56}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 18, gap: 24, flexWrap: 'wrap'}}>
            <div style={{flex: '1 1 500px'}}>
              <h2 style={{fontFamily: '"Fraunces", serif', fontWeight: 500, fontSize: 28, color: '#003A43', margin: '0 0 8px', letterSpacing: '-0.01em'}}>The market, mapped.</h2>
              <p style={{fontSize: 14, color: '#6b6356', margin: 0, maxWidth: 640, lineHeight: 1.55}}>Establishment count by specialty and size. The coral-outlined zone is Tebra's PLG sweet spot. Hover for detail.</p>
            </div>
            <button className={`toggle-btn ${highlightSweetSpot ? 'active' : ''}`} onClick={() => setHighlightSweetSpot(!highlightSweetSpot)}>
              {highlightSweetSpot ? '✓ Sweet Spot Highlight ON' : 'Sweet Spot Highlight OFF'}
            </button>
          </div>

          <div style={{background: '#fff', border: '1px solid #003A43', overflow: 'auto'}}>
            <table style={{borderCollapse: 'collapse', width: '100%', minWidth: 900}}>
              <thead>
                <tr>
                  <th style={{background: '#003A43', color: '#faf7f0', padding: '14px 16px', textAlign: 'left', fontFamily: '"IBM Plex Mono", monospace', fontSize: 10, letterSpacing: '1.5px', textTransform: 'uppercase', fontWeight: 500, borderRight: '1px solid #1a4f57', minWidth: 240}}>Specialty Segment</th>
                  {SIZE_ORDER.map(size => (
                    <th key={size} style={{background: '#003A43', padding: '10px 8px', fontFamily: '"IBM Plex Mono", monospace', fontSize: 10, letterSpacing: '0.5px', fontWeight: 500, borderRight: '1px solid #1a4f57', minWidth: 70, textAlign: 'center', color: SWEET_SPOT_SIZES.includes(size) && highlightSweetSpot ? '#FF8D6E' : '#faf7f0'}}>
                      <div>{size}</div>
                      <div style={{fontSize: 9, color: '#a8c4c8', marginTop: 2, fontWeight: 400}}>{SIZE_TO_PROVIDER[size]}</div>
                    </th>
                  ))}
                  <th style={{background: '#003A43', color: '#FF8D6E', padding: '10px 12px', fontFamily: '"IBM Plex Mono", monospace', fontSize: 10, letterSpacing: '1.5px', fontWeight: 600, textAlign: 'right', minWidth: 90}}>Total</th>
                </tr>
              </thead>
              <tbody>
                {SEGMENT_ORDER.map(segment => (
                  <tr key={segment} className="seg-row" style={{opacity: segment === "Out of ICP" ? 0.6 : 1}}>
                    <td style={{padding: '12px 16px', fontSize: 13, fontWeight: 500, color: segment === "Out of ICP" ? '#8a8276' : '#003A43', fontStyle: segment === "Out of ICP" ? 'italic' : 'normal', borderRight: '1px solid #e8e2d4', borderBottom: '1px solid #e8e2d4'}}>
                      {segment}
                      {segment === "Out of ICP" && <div style={{fontSize: 10, color: '#a8a193', marginTop: 2}}>Dental, labs, ambulance, home health, etc.</div>}
                      {segment === "Mental Health" && <div style={{fontSize: 10, color: '#FF8D6E', marginTop: 2, fontFamily: '"IBM Plex Mono", monospace', letterSpacing: '0.5px'}}>★ PHASE 1 TARGET</div>}
                      {segment === "Primary Care & Specialty Physicians" && <div style={{fontSize: 10, color: '#FF8D6E', marginTop: 2, fontFamily: '"IBM Plex Mono", monospace', letterSpacing: '0.5px'}}>● PHASE 2 CANDIDATE</div>}
                    </td>
                    {SIZE_ORDER.map(size => {
                      const value = matrix[segment][size];
                      const isSweetSpot = SWEET_SPOT_SIZES.includes(size) && segment !== "Out of ICP";
                      return (
                        <td key={size} className={`heat-cell ${isSweetSpot && highlightSweetSpot ? 'sweet-spot-cell' : ''}`}
                          onMouseEnter={() => setHoveredCell({segment, size, value})}
                          onMouseLeave={() => setHoveredCell(null)}
                          style={{background: cellColor(segment, size, value), color: cellTextColor(segment, value), padding: '12px 6px', textAlign: 'center', fontSize: 12, fontFamily: '"IBM Plex Mono", monospace', fontWeight: 500, borderRight: '1px solid rgba(255,255,255,0.4)', borderBottom: '1px solid rgba(255,255,255,0.4)', minWidth: 70}}>
                          {value === 0 ? '·' : fmtK(value)}
                        </td>
                      );
                    })}
                    <td style={{padding: '12px 14px', textAlign: 'right', fontFamily: '"IBM Plex Mono", monospace', fontSize: 13, fontWeight: 600, color: '#003A43', borderBottom: '1px solid #e8e2d4', background: '#f5f1e6'}}>{fmt(segmentTotals[segment])}</td>
                  </tr>
                ))}
                <tr style={{borderTop: '2px solid #003A43'}}>
                  <td style={{padding: '14px 16px', fontFamily: '"IBM Plex Mono", monospace', fontSize: 11, letterSpacing: '1px', textTransform: 'uppercase', color: '#003A43', fontWeight: 600, background: '#f5f1e6', borderRight: '1px solid #003A43'}}>Column Total</td>
                  {SIZE_ORDER.map(size => (
                    <td key={size} style={{padding: '14px 6px', textAlign: 'center', fontFamily: '"IBM Plex Mono", monospace', fontSize: 12, fontWeight: 600, color: SWEET_SPOT_SIZES.includes(size) ? '#FF8D6E' : '#003A43', background: '#f5f1e6', borderRight: '1px solid #e8e2d4'}}>{fmtK(sizeTotals[size])}</td>
                  ))}
                  <td style={{padding: '14px', textAlign: 'right', fontFamily: '"IBM Plex Mono", monospace', fontSize: 13, fontWeight: 700, background: '#003A43', color: '#FF8D6E'}}>{fmt(grandTotal)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {hoveredCell && (
            <div style={{marginTop: 12, padding: '10px 14px', background: '#003A43', color: '#faf7f0', fontSize: 13, fontFamily: '"IBM Plex Mono", monospace', display: 'inline-block'}}>
              {hoveredCell.segment} · {hoveredCell.size} ({SIZE_TO_PROVIDER[hoveredCell.size]}) · <span style={{color: '#FF8D6E', fontWeight: 600}}>{fmt(hoveredCell.value)} establishments</span>
            </div>
          )}
        </div>

        {/* DETAIL TABLE WITH DRILL-DOWN */}
        <div style={{marginBottom: 56}}>
          <h2 style={{fontFamily: '"Fraunces", serif', fontWeight: 500, fontSize: 28, color: '#003A43', margin: '0 0 8px'}}>Segment detail.</h2>
          <p style={{fontSize: 14, color: '#6b6356', margin: '0 0 24px', maxWidth: 720, lineHeight: 1.55}}>
            Click any segment to expand sub-specialty win/loss detail. Within-segment variation matters: Mental Health overall is 28%, but Psych NPs alone are 50.2%.
          </p>

          <div style={{background: '#fff', border: '1px solid #003A43'}}>
            <div style={{display: 'grid', gridTemplateColumns: '40px 1.7fr 1fr 1fr 0.9fr 0.9fr 1fr', background: '#003A43', color: '#faf7f0', padding: '12px 0', fontFamily: '"IBM Plex Mono", monospace', fontSize: 10, letterSpacing: '1px', textTransform: 'uppercase', fontWeight: 500}}>
              <div></div>
              <div style={{padding: '0 16px'}}>Segment / Sub-specialty</div>
              <div style={{padding: '0 16px', textAlign: 'right'}}>Total Mkt</div>
              <div style={{padding: '0 16px', textAlign: 'right'}}>Sweet Spot</div>
              <div style={{padding: '0 16px', textAlign: 'right'}}>Opps</div>
              <div style={{padding: '0 16px', textAlign: 'right'}}>Win Rate</div>
              <div style={{padding: '0 16px', textAlign: 'right'}}>Bookings</div>
            </div>

            {SEGMENT_ORDER.filter(s => s !== "Out of ICP").map((seg, i) => {
              const sweet = SWEET_SPOT_SIZES.reduce((s, sz) => s + matrix[seg][sz], 0);
              const wl = WIN_LOSS[seg];
              const isExpanded = expandedSegment === seg;
              const isPhase1 = seg === "Mental Health";
              const isPC = seg === "Primary Care & Specialty Physicians";
              const hasSubs = wl?.specialties?.length > 1;

              return (
                <div key={seg}>
                  <div className={hasSubs ? "seg-clickable" : ""}
                    onClick={() => hasSubs && setExpandedSegment(isExpanded ? null : seg)}
                    style={{display: 'grid', gridTemplateColumns: '40px 1.7fr 1fr 1fr 0.9fr 0.9fr 1fr', padding: '14px 0', borderBottom: '1px solid #e8e2d4', background: i%2 ? '#faf7f0' : '#fff', alignItems: 'center'}}>
                    <div style={{textAlign: 'center', color: '#FF8D6E', fontFamily: '"IBM Plex Mono", monospace', fontSize: 16, fontWeight: 600}}>
                      {hasSubs ? (isExpanded ? '−' : '+') : ''}
                    </div>
                    <div style={{padding: '0 16px', fontSize: 14, color: '#003A43', fontWeight: 500}}>
                      {seg}
                      {isPhase1 && <span style={{marginLeft: 8, fontSize: 9, fontFamily: '"IBM Plex Mono", monospace', letterSpacing: '1px', color: '#FF8D6E', background: 'rgba(255,141,110,0.12)', padding: '2px 6px'}}>★ PHASE 1</span>}
                      {isPC && <span style={{marginLeft: 8, fontSize: 9, fontFamily: '"IBM Plex Mono", monospace', letterSpacing: '1px', color: '#FF8D6E', background: 'rgba(255,141,110,0.12)', padding: '2px 6px'}}>● PHASE 2</span>}
                    </div>
                    <div style={{padding: '0 16px', textAlign: 'right', fontFamily: '"IBM Plex Mono", monospace', fontSize: 13, color: '#003A43'}}>{fmt(segmentTotals[seg])}</div>
                    <div style={{padding: '0 16px', textAlign: 'right', fontFamily: '"IBM Plex Mono", monospace', fontSize: 13, color: '#003A43', fontWeight: 600}}>{fmt(sweet)}</div>
                    <div style={{padding: '0 16px', textAlign: 'right', fontFamily: '"IBM Plex Mono", monospace', fontSize: 13, color: '#003A43'}}>{fmt(wl?.opps)}</div>
                    <div style={{padding: '0 16px', textAlign: 'right', fontFamily: '"IBM Plex Mono", monospace', fontSize: 14, fontWeight: 600, color: !wl?.opps ? '#a8a193' : (wl.winRate >= 34 ? '#2d7a4f' : (wl.winRate >= 20 ? '#003A43' : '#c9543a'))}}>
                      {wl?.opps ? `${wl.winRate}%` : 'n/a'}
                    </div>
                    <div style={{padding: '0 16px', textAlign: 'right', fontFamily: '"IBM Plex Mono", monospace', fontSize: 13, color: '#003A43'}}>{fmtMoney(wl?.bookings)}</div>
                  </div>

                  {isExpanded && wl?.specialties?.map((sp, j) => (
                    <div key={sp.name} style={{display: 'grid', gridTemplateColumns: '40px 1.7fr 1fr 1fr 0.9fr 0.9fr 1fr', padding: '10px 0', borderBottom: '1px solid #1a4f57', background: '#003A43', color: '#faf7f0', alignItems: 'center'}}>
                      <div></div>
                      <div style={{padding: '0 16px 0 36px', fontSize: 12, color: '#a8c4c8', fontStyle: 'italic'}}>↳ {sp.name}</div>
                      <div style={{padding: '0 16px', textAlign: 'right', fontSize: 11, color: '#6b8a8e'}}>—</div>
                      <div style={{padding: '0 16px', textAlign: 'right', fontSize: 11, color: '#6b8a8e'}}>—</div>
                      <div style={{padding: '0 16px', textAlign: 'right', fontFamily: '"IBM Plex Mono", monospace', fontSize: 12, color: '#faf7f0'}}>{fmt(sp.opps)}</div>
                      <div style={{padding: '0 16px', textAlign: 'right', fontFamily: '"IBM Plex Mono", monospace', fontSize: 13, fontWeight: 600, color: sp.winRate >= 34 ? '#7fc99c' : (sp.winRate >= 20 ? '#FF8D6E' : '#e88c7a')}}>{sp.winRate}%</div>
                      <div style={{padding: '0 16px', textAlign: 'right', fontFamily: '"IBM Plex Mono", monospace', fontSize: 12, color: '#faf7f0'}}>{fmtMoney(sp.bookings)}</div>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>

        {/* STRATEGIC READ */}
        <div style={{background: '#003A43', color: '#faf7f0', padding: '40px 36px', marginBottom: 48}}>
          <div style={{fontFamily: '"IBM Plex Mono", monospace', fontSize: 11, letterSpacing: '2px', color: '#FF8D6E', textTransform: 'uppercase', marginBottom: 14}}>The Strategic Read</div>
          <h2 style={{fontFamily: '"Fraunces", serif', fontWeight: 500, fontSize: 30, margin: '0 0 24px', lineHeight: 1.2, letterSpacing: '-0.01em'}}>Phase 1 starts in MH. Phase 2 should go to Primary Care.</h2>

          <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 36, fontSize: 14, lineHeight: 1.65}}>
            <div>
              <div style={{fontFamily: '"IBM Plex Mono", monospace', fontSize: 10, letterSpacing: '1.5px', color: '#FF8D6E', marginBottom: 10}}>01 · PHASE 1: MENTAL HEALTH ★</div>
              <p style={{margin: 0, color: '#e8dfd0'}}>
                <strong style={{color: '#fff'}}>41,387 establishments. 28% segment WR — but Psych NPs alone convert at 50.2%.</strong> Phase 1 PLG should target Psych NPs specifically, where product-fit is proven and the Headway/Blueprint price ceiling forces a self-serve motion. Therapists and social workers underperform — investigate before broadening.
              </p>
            </div>
            <div>
              <div style={{fontFamily: '"IBM Plex Mono", monospace', fontSize: 10, letterSpacing: '1.5px', color: '#FF8D6E', marginBottom: 10}}>02 · PHASE 2: PRIMARY CARE ●</div>
              <p style={{margin: 0, color: '#e8dfd0'}}>
                <strong style={{color: '#fff'}}>94,372 establishments. 31.6% WR. $13M tracked bookings.</strong> Family Medicine wins at 43.7%. NPs at 49.4%. Largest, healthiest segment by every measure — and the natural expansion if Phase 1 validates the motion.
              </p>
            </div>
            <div>
              <div style={{fontFamily: '"IBM Plex Mono", monospace', fontSize: 10, letterSpacing: '1.5px', color: '#FF8D6E', marginBottom: 10}}>03 · DEFER OR DROP</div>
              <p style={{margin: 0, color: '#e8dfd0'}}>
                <strong style={{color: '#fff'}}>Chiropractic (9.2%), Optometry (0%), PT (14.7%), Med Spa (17%) underperform.</strong> Either fix product-fit before launching PLG to these segments, or deprioritize. Aesthetics in particular has a clear product-market gap.
              </p>
            </div>
          </div>
        </div>

        {/* METHODOLOGY */}
        <div style={{marginTop: 56, paddingTop: 28, borderTop: '1px solid #003A43', fontSize: 12, color: '#6b6356', lineHeight: 1.7}}>
          <div style={{fontFamily: '"IBM Plex Mono", monospace', fontSize: 10, letterSpacing: '1.5px', color: '#003A43', textTransform: 'uppercase', marginBottom: 12, fontWeight: 600}}>Methodology · Read Before Citing</div>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, maxWidth: 1100}}>
            <div>
              <p style={{margin: '0 0 10px'}}><strong style={{color: '#003A43'}}>TAM source.</strong> US Bureau of Labor Statistics, Quarterly Census of Employment and Wages (QCEW). Establishment counts as of Q1 2021. Sector 621 (Ambulatory Health Care Services).</p>
              <p style={{margin: '0 0 10px'}}><strong style={{color: '#003A43'}}>Size mapping is an estimate.</strong> BLS reports size by employee count, not provider count. Provider estimates shown are directional approximations — confirm with the team before citing in commitments.</p>
              <p style={{margin: 0}}><strong style={{color: '#003A43'}}>NAICS grouping.</strong> Mental Health combines NAICS 621112 + 621330 + 621420. Primary Care & Specialty Physicians is NAICS 621111 (includes all medical specialists). Dental (621210) is excluded from ICP per current targeting.</p>
            </div>
            <div>
              <p style={{margin: '0 0 10px'}}><strong style={{color: '#003A43'}}>Win-rate source.</strong> Tebra Specialty Win/Loss Analysis, FY25–Mar 2026. 78 specialty values mapped to 8 segments using Tebra's NAICS-aligned grouping logic.</p>
              <p style={{margin: '0 0 10px'}}><strong style={{color: '#003A43'}}>"Sweet Spot"</strong> = establishments under 10 employees (estimated 1-3 providers) within Tebra ICP. Reflects the segment where PLG economics work without sales assist.</p>
              <p style={{margin: 0}}><strong style={{color: '#003A43'}}>Caveats.</strong> Win/loss is on Tebra's <em>current</em> sales-led pipeline — not a direct PLG predictor. Use directionally: high WR signals product-fit; low WR signals fit gap or pricing mismatch.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
