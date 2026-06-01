/* Primitives.jsx — Pathé app building blocks. Exported to window. */

const C = {
  amber: '#FFB500', amberPress: '#E0A000', red: '#E50914',
  bg: '#000', s1: '#151515', s2: '#1F1F1F', s3: '#212223', s3h: '#2B2C2D',
  border: '#363636', fg1: '#fff', fg2: '#C1C1C1', fg3: '#8A8A8A',
  display: "'Archivo', -apple-system, sans-serif",
  body: "-apple-system, BlinkMacSystemFont, 'Hanken Grotesk', sans-serif",
};
window.C = C;

// ---- Button ----------------------------------------------------
function Button({ variant = 'default', icon, children, onClick, full = true, style = {} }) {
  const [press, setPress] = React.useState(false);
  const base = {
    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
    height: 56, width: full ? '100%' : 'auto', padding: full ? 0 : '0 22px',
    borderRadius: 8, border: 'none', cursor: 'pointer',
    fontFamily: C.body, fontWeight: 700, fontSize: 16,
    transition: 'transform .08s ease, background .15s ease',
    transform: press ? 'scale(0.98)' : 'scale(1)', ...style,
  };
  const skins = {
    cta: { background: press ? C.amberPress : C.amber, color: '#000' },
    default: { background: press ? C.s3h : C.s3, color: '#fff' },
    tertiary: { background: 'transparent', color: '#fff' },
    destructive: { background: 'transparent', color: '#fff' },
  };
  return (
    <button onClick={onClick} style={{ ...base, ...skins[variant] }}
      onPointerDown={() => setPress(true)} onPointerUp={() => setPress(false)}
      onPointerLeave={() => setPress(false)}>
      {icon && <Icon name={icon} size={22} stroke={2.2} />}
      {children}
    </button>
  );
}

// ---- Chip (date / filter) -------------------------------------
function Chip({ children, selected, onClick }) {
  return (
    <button onClick={onClick} style={{
      height: 52, padding: '0 22px', borderRadius: 8, flexShrink: 0, cursor: 'pointer',
      background: selected ? 'transparent' : C.s3, color: '#fff',
      border: selected ? '1.5px solid #fff' : '1.5px solid transparent',
      fontFamily: C.body, fontWeight: 500, fontSize: 16, whiteSpace: 'nowrap',
    }}>{children}</button>
  );
}

// ---- Icon button square ---------------------------------------
function IconSquare({ icon, onClick, active, size = 52 }) {
  return (
    <button onClick={onClick} style={{
      width: size, height: size, borderRadius: 8, flexShrink: 0, cursor: 'pointer',
      background: active ? C.amber : C.s3, color: active ? '#000' : '#fff',
      border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}><Icon name={icon} size={22} /></button>
  );
}

// ---- Badges ----------------------------------------------------
function NewBadge() {
  return <span style={{
    background: C.red, color: '#fff', fontFamily: C.body, fontWeight: 800,
    fontSize: 12, letterSpacing: 0.3, padding: '4px 8px', borderRadius: 5,
  }}>NEW</span>;
}
function RatingBadge({ label = '16' }) {
  return <span style={{
    width: 22, height: 22, borderRadius: 999, border: '1.6px solid #fff',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: C.body, fontWeight: 700, fontSize: 11, color: '#fff', flexShrink: 0,
  }}>{label}</span>;
}

// ---- Tab bar ---------------------------------------------------
function TabBar({ active, onChange, ticketCount = 1 }) {
  const tabs = [
    { id: 'movies', icon: 'clapperboard', label: 'Movies' },
    { id: 'cinemas', icon: 'mapPin', label: 'Cinemas' },
    { id: 'search', icon: 'search', label: 'Search' },
    { id: 'tickets', icon: 'ticket', label: 'Tickets' },
    { id: 'account', icon: 'user', label: 'Account' },
  ];
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-around', alignItems: 'flex-start',
      background: '#000', borderTop: `1px solid ${C.border}`,
      padding: '11px 6px 30px', flexShrink: 0,
    }}>
      {tabs.map(t => {
        const on = active === t.id;
        return (
          <button key={t.id} onClick={() => onChange(t.id)} style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5,
            color: on ? C.amber : C.fg2, position: 'relative', padding: '0 4px',
          }}>
            <div style={{ position: 'relative' }}>
              <Icon name={t.icon} size={24} stroke={on ? 2.4 : 2} />
              {t.id === 'tickets' && ticketCount > 0 && (
                <span style={{
                  position: 'absolute', top: -6, right: -9, background: C.red, color: '#fff',
                  fontSize: 10, fontWeight: 700, minWidth: 16, height: 16, borderRadius: 999,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px',
                  fontFamily: C.body,
                }}>{ticketCount}</span>
              )}
            </div>
            <span style={{ fontFamily: C.body, fontSize: 11, fontWeight: 500 }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ---- Section / screen scaffolding -----------------------------
function ScreenTitle({ children, style = {} }) {
  return <h1 style={{
    fontFamily: C.display, fontWeight: 700, fontSize: 24, color: '#fff',
    letterSpacing: '-0.01em', margin: 0, ...style,
  }}>{children}</h1>;
}

Object.assign(window, { Button, Chip, IconSquare, NewBadge, RatingBadge, TabBar, ScreenTitle });
