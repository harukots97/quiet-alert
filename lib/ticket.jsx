/* ticket.jsx — Entry point: active "My Tickets" screen with contextual alert row.
   Exports: TicketScreen */

const { Icon: _Icon } = window;

// Deterministic QR-ish module grid (decorative)
function QrCode({ size = 132 }) {
  const n = 21;
  const cells = [];
  let seed = 7;
  const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  const finder = (x, y) => (x < 7 && y < 7) || (x > n - 8 && y < 7) || (x < 7 && y > n - 8);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    if (finder(x, y)) continue;
    if (rnd() > 0.52) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
  }
  const Finder = ({ x, y }) => (
    <g>
      <rect x={x} y={y} width="7" height="7" rx="1.4" fill="#000" />
      <rect x={x + 1} y={y + 1} width="5" height="5" rx="0.8" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" rx="0.4" fill="#000" />
    </g>
  );
  return (
    <div style={{ width: size, height: size, background: '#fff', borderRadius: 12, padding: 11, boxSizing: 'border-box' }}>
      <svg viewBox={`0 0 ${n} ${n}`} width="100%" height="100%" shapeRendering="crispEdges" fill="#000">
        {cells}
        <Finder x={0} y={0} /><Finder x={n - 7} y={0} /><Finder x={0} y={n - 7} />
      </svg>
    </div>
  );
}

function MetaRow({ left, right, last }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '14px 0', borderBottom: last ? 'none' : '1px solid #363636',
    }}>
      <span style={{ fontFamily: 'var(--font-body)', fontSize: 16, color: '#fff', fontWeight: 500 }}>{left}</span>
      <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#8A8A8A' }}>{right}</span>
    </div>
  );
}

function AlertEntry({ active, booking, onOpen }) {
  const [press, setPress] = React.useState(false);
  return (
    <button
      onClick={onOpen}
      onPointerDown={() => setPress(true)} onPointerUp={() => setPress(false)} onPointerLeave={() => setPress(false)}
      style={{
        width: '100%', textAlign: 'left', cursor: 'pointer', border: 'none',
        background: active ? 'rgba(255,181,0,0.10)' : '#1F1F1F',
        boxShadow: active ? 'inset 0 0 0 1.5px rgba(255,181,0,0.55)' : 'inset 0 0 0 1px #363636',
        borderRadius: 14, padding: 16, display: 'flex', alignItems: 'center', gap: 14,
        transform: press ? 'scale(0.99)' : 'scale(1)', transition: 'transform .08s ease',
      }}>
      <div style={{
        width: 46, height: 46, flexShrink: 0, borderRadius: 12,
        background: active ? '#FFB500' : 'rgba(255,181,0,0.14)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <ShieldGlyph color={active ? '#000' : '#FFB500'} />
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 600, color: '#fff', lineHeight: 1.25 }}>
          {active ? 'A host is on the way' : 'Something disturbing your film?'}
        </div>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: active ? '#FFB500' : '#8A8A8A', marginTop: 3 }}>
          {active ? `Notified · ~4 min${booking._zone ? ' · ' + booking._zone : ''}` : 'Quietly alert staff — you stay anonymous'}
        </div>
      </div>
      <Icon name="chevronRight" size={20} color="#8A8A8A" />
    </button>
  );
}

function ShieldGlyph({ color }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

function TicketScreen({ booking, alertActive, onOpenAlert, onTab, tab }) {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#000' }}>
      {/* scroll area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '64px 16px 16px' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 24, color: '#fff', margin: '0 0 18px', letterSpacing: '-0.01em' }}>
          My Tickets (1)
        </h1>

        {/* Ticket card */}
        <div style={{ borderRadius: 16, overflow: 'hidden', background: '#1F1F1F' }}>
          {/* poster + QR */}
          <div style={{
            position: 'relative',
            backgroundImage: 'url(assets/snow-white.png)',
            backgroundSize: 'cover',
            backgroundPosition: '60% 20%',
            backgroundColor: '#0a161b',
          }}>
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.38) 0%, rgba(0,0,0,0.28) 42%, rgba(0,0,0,0.74) 100%)' }} />
            {/* live indicator — in flow, above the QR */}
            <div style={{ position: 'relative', display: 'flex', padding: '14px 14px 0' }}>
              <div style={{
                display: 'inline-flex', alignItems: 'center', gap: 7,
                background: 'rgba(0,0,0,0.5)', padding: '6px 11px', borderRadius: 999,
                backdropFilter: 'blur(6px)', WebkitBackdropFilter: 'blur(6px)',
              }}>
                <span className="qa-pulse" style={{ width: 7, height: 7, borderRadius: 999, background: '#FFB500' }} />
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, color: '#fff', letterSpacing: '0.02em' }}>
                  Now playing · ends {booking.endTime}
                </span>
              </div>
            </div>
            <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', padding: '16px 0 26px' }}><QrCode /></div>
          </div>
          {/* details */}
          <div style={{ padding: '18px 16px 6px' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 24, color: '#fff', letterSpacing: '-0.01em', lineHeight: 1.1 }}>
              {booking.film}
            </div>
            <div style={{ marginTop: 12 }}>
              <MetaRow left={booking.date} right="OV" />
              <MetaRow left={booking.cinema} right={`${booking.hall} · ${booking.seat}`} last />
            </div>
          </div>
        </div>

        {/* Contextual alert entry — visible only during the active screening window */}
        <div style={{ marginTop: 14 }}>
          <AlertEntry active={alertActive} booking={booking} onOpen={onOpenAlert} />
        </div>

        {/* Standard ticket actions */}
        <div style={{ marginTop: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <Button variant="default" icon="ticket">Details of your reservation</Button>
          <Button variant="tertiary" style={{ color: '#C1C1C1' }}>Cancel your reservation</Button>
        </div>
      </div>

      {/* Tab bar */}
      <TabBar active={tab} onChange={onTab} ticketCount={1} />
    </div>
  );
}

Object.assign(window, { TicketScreen });
