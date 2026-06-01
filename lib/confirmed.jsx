/* confirmed.jsx — Screen 2: confirmation + live 3-step status tracker.
   Exports: ConfirmedScreen */

function StepDot({ state }) {
  // state: 'done' | 'active' | 'pending'
  if (state === 'done') {
    return (
      <div style={{ width: 28, height: 28, borderRadius: 999, background: '#FFB500', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l4.5 4.5L19 7" /></svg>
      </div>
    );
  }
  if (state === 'active') {
    return (
      <div style={{ width: 28, height: 28, borderRadius: 999, position: 'relative', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 0 0 2.5px #FFB500' }}>
        <span className="qa-pulse" style={{ width: 11, height: 11, borderRadius: 999, background: '#FFB500' }} />
      </div>
    );
  }
  return <div style={{ width: 28, height: 28, borderRadius: 999, boxShadow: 'inset 0 0 0 2px #3A3A3A', flexShrink: 0 }} />;
}

function Step({ state, title, sub, last }) {
  const dim = state === 'pending';
  return (
    <div style={{ display: 'flex', gap: 14 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
        <StepDot state={state} />
        {!last && <div style={{ width: 2, flex: 1, minHeight: 26, marginTop: 4, marginBottom: 4, background: state === 'done' ? '#FFB500' : '#2B2C2D', borderRadius: 2, transition: 'background .4s' }} />}
      </div>
      <div style={{ paddingBottom: last ? 0 : 18 }}>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 16, fontWeight: 600, color: dim ? '#6b6b6b' : '#fff' }}>{title}</div>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: state === 'active' ? '#FFB500' : (dim ? '#5a5a5a' : '#8A8A8A'), marginTop: 3 }}>{sub}</div>
      </div>
    </div>
  );
}

function ConfirmedScreen({ booking, category, zone, onBack, onAnother }) {
  const [phase, setPhase] = React.useState(0); // 0 en route, 1 checking in, 2 handled
  React.useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 4500);
    const t2 = setTimeout(() => setPhase(2), 9500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const s2 = phase === 0 ? 'active' : 'done';
  const s3 = phase < 1 ? 'pending' : (phase === 1 ? 'active' : 'done');
  const zl = zone ? zoneLabel(zone.r, zone.c) : null;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#000' }}>
      {/* back-only header */}
      <div style={{ flexShrink: 0, paddingTop: 56, paddingBottom: 6, padding: '56px 8px 6px' }}>
        <button onClick={onBack} style={{ width: 48, height: 48, borderRadius: 999, border: 'none', background: 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <Icon name="arrowLeft" size={24} color="#fff" />
        </button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '6px 16px 16px' }}>
        {/* success hero */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '10px 8px 26px' }}>
          <div className="qa-pop" style={{ position: 'relative', width: 78, height: 78, marginBottom: 18 }}>
            <span style={{ position: 'absolute', inset: 0, borderRadius: 999, background: 'rgba(255,181,0,0.14)' }} />
            <span style={{ position: 'absolute', inset: 9, borderRadius: 999, boxShadow: 'inset 0 0 0 2.5px #FFB500', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#FFB500" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l4.5 4.5L19 7" /></svg>
            </span>
          </div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 26, color: '#fff', margin: 0, letterSpacing: '-0.01em' }}>
            {phase < 2 ? 'A host is on the way' : 'All handled — thank you'}
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 14.5, color: '#C1C1C1', margin: '9px 0 0', lineHeight: 1.45, maxWidth: 290 }}>
            {phase < 2 ? 'Thanks for the heads-up. Sit back — we’ll take it from here.' : 'Hope the rest of your film is perfect.'}
          </p>
        </div>

        {/* status tracker */}
        <div style={{ background: '#151515', borderRadius: 16, padding: '20px 18px', boxShadow: 'inset 0 0 0 1px #2B2C2D' }}>
          <Step state="done" title="Alert received" sub="Just now" />
          <Step state={s2} title="A host is heading over" sub={phase === 0 ? 'Notified · arriving in ~4 min' : 'On their way'} />
          <Step state={s3} last
            title="Issue handled"
            sub={phase < 1 ? 'We’ll update this here' : (phase === 1 ? 'A host is checking in now' : 'Resolved discreetly · no one was removed')} />
        </div>

        {/* location confirmation — only if a zone was shared */}
        {zl && (
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 12, padding: '14px 15px', borderRadius: 12, background: '#1F1F1F' }}>
            <Icon name="mapPin" size={20} color="#FFB500" />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: '#8A8A8A' }}>Location shared with staff</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: 15.5, fontWeight: 600, color: '#fff', marginTop: 2 }}>{zl} of {booking.hall}</div>
            </div>
          </div>
        )}

        {/* anonymity reassurance */}
        <div style={{ marginTop: 12, display: 'flex', gap: 13, padding: 15, borderRadius: 12, background: 'rgba(255,181,0,0.07)', boxShadow: 'inset 0 0 0 1px rgba(255,181,0,0.22)' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFB500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 1 }}>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" /><path d="M9 12l2 2 4-4" />
          </svg>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 13.5, color: '#C1C1C1', lineHeight: 1.45 }}>
            <b style={{ color: '#fff' }}>Your identity stays protected.</b> Staff only know there’s a disturbance{zl ? ' nearby' : ''} — never who flagged it. No one gets removed over a single alert.
          </div>
        </div>
      </div>

      {/* footer */}
      <div style={{ flexShrink: 0, padding: '12px 16px calc(20px + env(safe-area-inset-bottom))', display: 'flex', flexDirection: 'column', gap: 4 }}>
        <Button variant="default" onClick={onBack}>Back to my ticket</Button>
        <Button variant="tertiary" onClick={onAnother} style={{ color: '#8A8A8A', height: 48 }}>Flag something else</Button>
      </div>
    </div>
  );
}

Object.assign(window, { ConfirmedScreen });
