/* app.jsx — Quiet Alert orchestrator: state, navigation, persistence, Tweaks. */

const { useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakToggle, TweakButton } = window;

const BOOKING = {
  film: 'Disney Snow White (OV)',
  cinema: 'Pathé City',
  hall: 'Zaal 4',
  row: 'Row 3',
  seat: 'Seat 12',
  date: 'Thursday 20/03 · 13:00',
  endTime: '15:09',
};

const STORE = 'quietAlert.v1';
function loadState() {
  try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
}
function saveState(s) {
  try { localStorage.setItem(STORE, JSON.stringify(s)); } catch (e) {}
}

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "zoneMapStyle": "perspective",
  "simulateAlerted": false
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const persisted = React.useRef(loadState()).current;

  const [screen, setScreen] = React.useState('ticket');
  const [category, setCategory] = React.useState(null);
  const [zone, setZone] = React.useState(null);
  const [sent, setSent] = React.useState(persisted.sent || null); // {category, zone}
  const [reentry, setReentry] = React.useState(false);

  // Tweak: simulate "already alerted this screening"
  React.useEffect(() => {
    if (t.simulateAlerted && !sent) setSent({ category: 'talking', zone: { r: 2, c: 0 } });
    if (!t.simulateAlerted && persisted.sent == null && sent && screen === 'ticket') {
      // only auto-clear the simulated one, never a real send mid-flow
    }
  }, [t.simulateAlerted]);

  const alertActive = !!sent;

  const persist = (next) => { saveState({ sent: next }); };

  const openReport = () => {
    if (alertActive) { setScreen('confirmed'); return; } // re-entry → live status
    setCategory(null); setZone(null); setReentry(false); setScreen('report');
  };
  const flagAnother = () => { setCategory(null); setZone(null); setReentry(true); setScreen('report'); };

  const handleSend = () => {
    const payload = { category, zone };
    setSent(payload); persist(payload); setScreen('confirmed');
  };
  const backToTicket = () => setScreen('ticket');

  const resetDemo = () => {
    setSent(null); setCategory(null); setZone(null); setReentry(false);
    saveState({ sent: null }); setTweak('simulateAlerted', false); setScreen('ticket');
  };

  const entryBooking = { ...BOOKING, _zone: alertActive && sent.zone ? zoneLabel(sent.zone.r, sent.zone.c) : null };

  let body;
  if (screen === 'ticket') {
    body = <TicketScreen booking={entryBooking} alertActive={alertActive} onOpenAlert={openReport} tab="tickets" onTab={() => {}} />;
  } else if (screen === 'report') {
    body = <ReportScreen booking={BOOKING} alreadyReported={reentry} variant={t.zoneMapStyle}
      category={category} setCategory={setCategory} zone={zone} setZone={setZone}
      onBack={backToTicket} onSend={handleSend} />;
  } else {
    body = <ConfirmedScreen booking={BOOKING} category={sent && sent.category} zone={sent && sent.zone}
      onBack={backToTicket} onAnother={flagAnother} />;
  }

  // scale the fixed 402×874 device to fit the viewport
  const [scale, setScale] = React.useState(1);
  React.useLayoutEffect(() => {
    const fit = () => {
      const s = Math.min((window.innerWidth - 24) / 402, (window.innerHeight - 24) / 874, 1);
      setScale(s > 0 ? s : 1);
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}>
      <IOSDevice dark>
        <div key={screen} className="qa-screen" style={{ height: '100%' }}>{body}</div>
      </IOSDevice>
      </div>

      <TweaksPanel>
        <TweakSection label="Theatre zone map" />
        <TweakRadio label="Map style" value={t.zoneMapStyle}
          options={['grid', 'perspective', 'seats']}
          onChange={(v) => setTweak('zoneMapStyle', v)} />
        <TweakSection label="Edge cases" />
        <TweakToggle label="Already alerted this screening" value={t.simulateAlerted}
          onChange={(v) => setTweak('simulateAlerted', v)} />
        <TweakButton label="Reset demo" onClick={resetDemo} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
