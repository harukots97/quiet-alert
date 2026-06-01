/* zonemap.jsx — Optional theatre zone picker. 3 switchable variants.
   Exports: ZoneMap, ZONE_ROWS, ZONE_COLS, zoneLabel, USER_SEAT */

const ZONE_ROWS = ['Front', 'Mid', 'Back'];
const ZONE_COLS = ['left', 'centre', 'right'];
const USER_SEAT = { r: 0, c: 1 }; // Front · centre — matches Row 3, Seat 12

function zoneLabel(r, c) {
  if (r == null || c == null) return null;
  return `${ZONE_ROWS[r]} ${ZONE_COLS[c]}`;
}

// Shared SCREEN indicator — curved bright bar showing where the screen is
function ScreenBar() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, marginBottom: 14 }}>
      <div style={{
        width: '72%', height: 6, borderRadius: '0 0 40px 40px',
        background: 'linear-gradient(180deg, rgba(255,181,0,0.55), rgba(255,181,0,0.06))',
        boxShadow: '0 6px 16px rgba(255,181,0,0.12)',
      }} />
      <span style={{
        fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 600,
        letterSpacing: '0.22em', color: '#8A8A8A',
      }}>SCREEN</span>
    </div>
  );
}

function ColLegend() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8, marginBottom: 6 }}>
      {ZONE_COLS.map(c => (
        <span key={c} style={{
          textAlign: 'center', fontFamily: 'var(--font-body)', fontSize: 11,
          fontWeight: 600, letterSpacing: '0.04em', color: '#8A8A8A', textTransform: 'capitalize',
        }}>{c}</span>
      ))}
    </div>
  );
}

// ── Variant A: abstract grid ─────────────────────────────────
function GridZones({ value, onSelect }) {
  return (
    <div>
      <ScreenBar />
      <ColLegend />
      <div style={{ display: 'flex', gap: 8 }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-around', width: 38 }}>
          {ZONE_ROWS.map(r => (
            <span key={r} style={{
              fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600,
              color: '#8A8A8A', writingMode: 'vertical-rl', transform: 'rotate(180deg)',
              textAlign: 'center', letterSpacing: '0.04em',
            }}>{r}</span>
          ))}
        </div>
        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gridTemplateRows: 'repeat(3,1fr)', gap: 8 }}>
          {ZONE_ROWS.map((_, r) => ZONE_COLS.map((_, c) => {
            const sel = value && value.r === r && value.c === c;
            const you = USER_SEAT.r === r && USER_SEAT.c === c;
            return (
              <button key={`${r}-${c}`} onClick={() => onSelect(r, c)} style={{
                position: 'relative', height: 60, borderRadius: 10, cursor: 'pointer',
                background: sel ? 'rgba(255,181,0,0.16)' : '#212223',
                border: sel ? '1.5px solid #FFB500' : '1.5px solid transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background .15s, border-color .15s',
              }}>
                {you ? (
                  <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                    <span style={{ width: 9, height: 9, borderRadius: 999, background: '#FFB500', boxShadow: '0 0 8px rgba(255,181,0,0.6)' }} />
                    <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 700, color: '#FFB500' }}>You</span>
                  </span>
                ) : (
                  <span style={{
                    fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500,
                    color: sel ? '#FFB500' : '#C1C1C1',
                  }}>{ZONE_COLS[c]}</span>
                )}
              </button>
            );
          }))}
        </div>
      </div>
    </div>
  );
}

// ── Variant B: raked perspective ─────────────────────────────
function PerspectiveZones({ value, onSelect }) {
  return (
    <div>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, marginBottom: 18 }}>
        <div style={{
          width: '60%', height: 10, borderRadius: '0 0 60px 60px',
          background: 'linear-gradient(180deg, rgba(255,181,0,0.7), rgba(255,181,0,0.04))',
          boxShadow: '0 10px 26px rgba(255,181,0,0.22)',
        }} />
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 600, letterSpacing: '0.22em', color: '#8A8A8A' }}>SCREEN</span>
      </div>
      <div style={{ perspective: 900, perspectiveOrigin: '50% 0%', padding: '0 8px' }}>
        <div style={{
          width: '84%', margin: '0 auto',
          transform: 'rotateX(23deg)', transformOrigin: '50% 0%',
          display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gridTemplateRows: 'repeat(3,1fr)',
          gap: 8, paddingBottom: 6,
        }}>
          {ZONE_ROWS.map((_, r) => ZONE_COLS.map((_, c) => {
            const sel = value && value.r === r && value.c === c;
            const you = USER_SEAT.r === r && USER_SEAT.c === c;
            return (
              <button key={`${r}-${c}`} onClick={() => onSelect(r, c)} style={{
                position: 'relative', height: 50, borderRadius: 8, cursor: 'pointer',
                background: sel ? 'rgba(255,181,0,0.22)' : '#1F1F1F',
                border: sel ? '1.6px solid #FFB500' : '1.6px solid #2B2C2D',
                boxShadow: sel ? '0 6px 18px rgba(255,181,0,0.18)' : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'background .15s, border-color .15s',
              }}>
                {you && <span style={{ width: 10, height: 10, borderRadius: 999, background: '#FFB500', boxShadow: '0 0 10px rgba(255,181,0,0.7)' }} />}
                {sel && !you && <span style={{ width: 8, height: 8, borderRadius: 999, background: '#FFB500' }} />}
              </button>
            );
          }))}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14, padding: '0 2px' }}>
        <Legend dot label="Your seat" />
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: '#8A8A8A' }}>Tap where it's coming from</span>
      </div>
    </div>
  );
}

// ── Variant C: literal seat clusters ─────────────────────────
function SeatZones({ value, onSelect }) {
  return (
    <div>
      <ScreenBar />
      <ColLegend />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gridTemplateRows: 'repeat(3,1fr)', gap: 8 }}>
        {ZONE_ROWS.map((_, r) => ZONE_COLS.map((_, c) => {
          const sel = value && value.r === r && value.c === c;
          const you = USER_SEAT.r === r && USER_SEAT.c === c;
          return (
            <button key={`${r}-${c}`} onClick={() => onSelect(r, c)} style={{
              position: 'relative', height: 62, borderRadius: 10, cursor: 'pointer', padding: 9,
              background: sel ? 'rgba(255,181,0,0.14)' : '#1B1B1B',
              border: sel ? '1.5px solid #FFB500' : '1.5px solid #2B2C2D',
              display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gridTemplateRows: 'repeat(2,1fr)',
              gap: 4, alignItems: 'center', justifyItems: 'center',
              transition: 'background .15s, border-color .15s',
            }}>
              {Array.from({ length: 8 }).map((_, i) => {
                const isYou = you && i === 5;
                return <span key={i} style={{
                  width: '100%', height: 8, borderRadius: 3,
                  background: isYou ? '#FFB500' : (sel ? 'rgba(255,181,0,0.5)' : '#3A3A3A'),
                  boxShadow: isYou ? '0 0 7px rgba(255,181,0,0.7)' : 'none',
                }} />;
              })}
            </button>
          );
        }))}
      </div>
      <div style={{ display: 'flex', gap: 18, marginTop: 12, padding: '0 2px' }}>
        <Legend dot label="Your seat" />
        <Legend label="Tap a seating block" />
      </div>
    </div>
  );
}

function Legend({ dot, label }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
      {dot && <span style={{ width: 9, height: 9, borderRadius: 999, background: '#FFB500', boxShadow: '0 0 7px rgba(255,181,0,0.6)' }} />}
      <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: '#8A8A8A' }}>{label}</span>
    </span>
  );
}

function ZoneMap({ variant = 'grid', value, onSelect }) {
  if (variant === 'perspective') return <PerspectiveZones value={value} onSelect={onSelect} />;
  if (variant === 'seats') return <SeatZones value={value} onSelect={onSelect} />;
  return <GridZones value={value} onSelect={onSelect} />;
}

Object.assign(window, { ZoneMap, ZONE_ROWS, ZONE_COLS, zoneLabel, USER_SEAT });
