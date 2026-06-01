/* report.jsx — Screen 1: the core alert screen.
   Exports: ReportScreen, CATEGORIES */

const CATEGORIES = [
  { id: 'phone-screen', name: 'Phone screen', desc: 'A bright screen in the dark' },
  { id: 'talking', name: 'Talking', desc: 'Loud chatting or commentary' },
  { id: 'phone-call', name: 'Phone call', desc: 'Someone’s taking a call' },
  { id: 'seat-kicking', name: 'Seat kicking', desc: 'Kicking or shaking your seat' },
  { id: 'other', name: 'Something else', desc: 'Another disturbance' },
];

function CatGlyph({ id, color }) {
  const s = { width: 24, height: 24, fill: 'none', stroke: color, strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' };
  switch (id) {
    case 'phone-screen': return (<svg viewBox="0 0 24 24" {...s}><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M10 7h4M9.5 10.5h5M10 14h4" /></svg>);
    case 'talking': return (<svg viewBox="0 0 24 24" {...s}><path d="M8 10h7M8 13h4" /><path d="M3 18V6a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8l-5 4Z" /></svg>);
    case 'phone-call': return (<svg viewBox="0 0 24 24" {...s}><path d="M15.5 3a6 6 0 0 1 5.5 5.5M14 6a3 3 0 0 1 2.5 2.5" /><path d="M5 4h3l1.5 4.5L7 10a11 11 0 0 0 5 5l1.5-2.5L18 14v3a2 2 0 0 1-2 2A14 14 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>);
    case 'seat-kicking': return (<svg viewBox="0 0 24 24" {...s}><path d="M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3" /><path d="M3 16a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v3" /><path d="M5 19v1M19 19v1" /></svg>);
    default: return (<svg viewBox="0 0 24 24" {...s}><circle cx="5" cy="12" r="1.4" /><circle cx="12" cy="12" r="1.4" /><circle cx="19" cy="12" r="1.4" /></svg>);
  }
}

function Header({ title, onBack }) {
  return (
    <div style={{ flexShrink: 0, paddingTop: 56, paddingBottom: 12, background: '#000', borderBottom: '1px solid #1A1A1A' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '0 8px' }}>
        <button onClick={onBack} style={{
          width: 48, height: 48, borderRadius: 999, border: 'none', background: 'transparent',
          display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0,
        }}>
          <Icon name="arrowLeft" size={24} color="#fff" />
        </button>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 20, color: '#fff', letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>{title}</span>
      </div>
    </div>
  );
}

function AnonymityBanner() {
  return (
    <div style={{
      display: 'flex', gap: 13, padding: 15, borderRadius: 14,
      background: 'rgba(255,181,0,0.09)', boxShadow: 'inset 0 0 0 1px rgba(255,181,0,0.30)',
    }}>
      <div style={{ flexShrink: 0, marginTop: 1 }}>
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FFB500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="M9 12l2 2 4-4" />
        </svg>
      </div>
      <div>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>
          This is completely anonymous
        </div>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 13.5, color: '#C1C1C1', lineHeight: 1.4, marginTop: 4 }}>
          Staff are alerted without ever seeing your name or seat. The person won’t know it was you.
        </div>
      </div>
    </div>
  );
}

function ReentryBanner() {
  return (
    <div style={{
      display: 'flex', gap: 12, padding: '13px 14px', borderRadius: 12,
      background: '#1F1F1F', boxShadow: 'inset 0 0 0 1px #363636',
    }}>
      <span className="qa-pulse" style={{ width: 9, height: 9, borderRadius: 999, background: '#FFB500', marginTop: 5, flexShrink: 0 }} />
      <div style={{ fontFamily: 'var(--font-body)', fontSize: 13.5, color: '#C1C1C1', lineHeight: 1.4 }}>
        <b style={{ color: '#fff' }}>You’ve already alerted staff</b> for this screening — a host is ~4 min away. Send another only if something new is happening.
      </div>
    </div>
  );
}

function ContextStrip({ booking }) {
  return (
    <div style={{ padding: '13px 15px', borderRadius: 12, background: '#151515', boxShadow: 'inset 0 0 0 1px #2B2C2D' }}>
      <div style={{ fontFamily: 'var(--font-body)', fontSize: 10.5, fontWeight: 600, letterSpacing: '0.14em', color: '#8A8A8A', textTransform: 'uppercase', marginBottom: 7 }}>
        Your booking
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap' }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 15, fontWeight: 600, color: '#fff' }}>{booking.film}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 5, color: '#C1C1C1', fontFamily: 'var(--font-body)', fontSize: 13.5 }}>
        <span>{booking.hall}</span><span style={{ color: '#4A4A4A' }}>·</span>
        <span>{booking.row}</span><span style={{ color: '#4A4A4A' }}>·</span>
        <span>{booking.seat}</span>
      </div>
    </div>
  );
}

function CategoryTile({ cat, selected, onSelect }) {
  const [press, setPress] = React.useState(false);
  return (
    <button
      onClick={() => onSelect(cat.id)}
      onPointerDown={() => setPress(true)} onPointerUp={() => setPress(false)} onPointerLeave={() => setPress(false)}
      style={{
        width: '100%', minHeight: 66, textAlign: 'left', cursor: 'pointer', border: 'none',
        background: '#212223',
        boxShadow: selected ? 'inset 0 0 0 1.5px #FFFFFF' : 'inset 0 0 0 1px #373839',
        borderRadius: 12, padding: '11px 14px', display: 'flex', alignItems: 'center', gap: 13,
        transform: press ? 'scale(0.99)' : 'scale(1)', transition: 'transform .07s, background .15s, box-shadow .15s',
      }}>
      <div style={{
        width: 42, height: 42, borderRadius: 10, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: '#2B2C2D',
      }}>
        <CatGlyph id={cat.id} color={selected ? '#FFFFFF' : '#C1C1C1'} />
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 600, color: '#fff' }}>{cat.name}</div>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#8A8A8A', marginTop: 2 }}>{cat.desc}</div>
      </div>
      <div style={{
        width: 24, height: 24, borderRadius: 999, flexShrink: 0,
        border: selected ? 'none' : '2px solid #4A4A4A', background: selected ? '#FFFFFF' : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {selected && <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l4.5 4.5L19 7" /></svg>}
      </div>
    </button>
  );
}

function LocationExpander({ open, onToggle, variant, zone, onSelectZone, onClear }) {
  const accent = zone || open;
  return (
    <div style={{
      borderRadius: 12, overflow: 'hidden',
      background: accent ? 'rgba(255,181,0,0.10)' : '#212223',
      boxShadow: accent ? 'inset 0 0 0 1.5px rgba(255,181,0,0.55)' : 'inset 0 0 0 1px transparent',
    }}>
      <button onClick={onToggle} style={{
        width: '100%', minHeight: 66, border: 'none', background: 'transparent', cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: 13, padding: '11px 14px', textAlign: 'left',
      }}>
        <div style={{
          width: 42, height: 42, borderRadius: 10, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: accent ? 'rgba(255,181,0,0.18)' : '#2B2C2D',
        }}>
          <Icon name="mapPin" size={22} color={accent ? '#FFB500' : '#C1C1C1'} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 600, color: '#fff' }}>Add location</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#8A8A8A' }}>optional</span>
          </div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: zone ? '#FFB500' : '#8A8A8A', marginTop: 2 }}>
            {zone ? `Sharing: ${zoneLabel(zone.r, zone.c)}` : 'Helps staff find them faster'}
          </div>
        </div>
        <span style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform .2s', flexShrink: 0 }}>
          <Icon name="chevronDown" size={22} color="#8A8A8A" />
        </span>
      </button>
      <div style={{ maxHeight: open ? 'none' : 0, overflow: 'hidden' }}>
        {open && (
        <div style={{ padding: '4px 15px 18px' }}>
          <ZoneMap variant={variant} value={zone} onSelect={(r, c) => onSelectZone({ r, c })} />
          {zone && (
            <button onClick={onClear} style={{
              marginTop: 14, width: '100%', height: 44, borderRadius: 8, cursor: 'pointer',
              background: 'transparent', border: '1px solid #363636', color: '#C1C1C1',
              fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 500,
            }}>Clear location</button>
          )}
        </div>
        )}
      </div>
    </div>
  );
}

function SendButton({ enabled, label, onSend }) {
  const [stage, setStage] = React.useState('idle'); // idle | sending | done
  const click = () => {
    if (!enabled || stage !== 'idle') return;
    setStage('sending');
    setTimeout(() => setStage('done'), 520);
    setTimeout(() => onSend(), 1050);
  };
  const bg = !enabled ? '#2B2C2D' : (stage === 'idle' ? '#FFB500' : '#FFB500');
  return (
    <button onClick={click} disabled={!enabled} style={{
      width: '100%', height: 56, borderRadius: 8, border: 'none',
      cursor: enabled && stage === 'idle' ? 'pointer' : 'default',
      background: bg, color: enabled ? '#000' : '#6b6b6b',
      fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: 16,
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
      boxShadow: enabled ? '0 6px 20px rgba(255,181,0,0.18)' : 'none',
      transition: 'background .2s, color .2s, box-shadow .2s',
    }}>
      {stage === 'idle' && <>{label}</>}
      {stage === 'sending' && <span className="qa-spin" style={{ width: 20, height: 20, borderRadius: 999, border: '2.5px solid rgba(0,0,0,0.3)', borderTopColor: '#000' }} />}
      {stage === 'done' && (<><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l4.5 4.5L19 7" /></svg> Sent</>)}
    </button>
  );
}

function ReportScreen({ booking, alreadyReported, variant, category, setCategory, zone, setZone, onBack, onSend }) {
  const [open, setOpen] = React.useState(false);
  const enabled = !!category;
  const label = zone ? `Alert staff — ${zoneLabel(zone.r, zone.c)}` : 'Alert staff now';
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#000' }}>
      <Header title="Quiet alert" onBack={onBack} />
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ padding: '16px 16px 20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <AnonymityBanner />
          {alreadyReported && <ReentryBanner />}
          <ContextStrip booking={booking} />
          <div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600, color: '#C1C1C1', margin: '0 2px 10px' }}>
              What’s happening?
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {CATEGORIES.map(cat => (
                <CategoryTile key={cat.id} cat={cat} selected={category === cat.id} onSelect={setCategory} />
              ))}
            </div>
          </div>
          <LocationExpander
            open={open} onToggle={() => setOpen(o => !o)} variant={variant}
            zone={zone} onSelectZone={setZone} onClear={() => setZone(null)} />
        </div>
      </div>
      {/* Pinned footer CTA */}
      <div style={{ flexShrink: 0, padding: '12px 16px calc(20px + env(safe-area-inset-bottom))', background: 'linear-gradient(180deg, rgba(0,0,0,0), #000 22%)' }}>
        <SendButton enabled={enabled} label={label} onSend={onSend} />
        <div style={{ textAlign: 'center', marginTop: 11, fontFamily: 'var(--font-body)', fontSize: 12.5, color: '#8A8A8A' }}>
          Sent anonymously · the person won’t know it was you
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ReportScreen, CATEGORIES });
