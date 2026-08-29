/* A short, celebratory discovery card for a child exploring the brain. */

function SelectionCard({ node, color, catLabel, description, related, onSelect, onRelated, onFocus, onIsolate, onClose, isolated, focused, onClearIsolate, mobile }) {
  if (!node) return null;
  const [moreHelpers, setMoreHelpers] = React.useState(false);
  const sideLabel = node.side === 'median' ? 'Middle' : (node.side === 'left' ? 'Left side' : 'Right side');
  const team = {
    cortex: { emoji: '💡', label: 'idea team' }, white_matter: { emoji: '⚡', label: 'message team' },
    deep_grey: { emoji: '🎯', label: 'action team' }, diencephalon: { emoji: '📮', label: 'message team' },
    ventricles: { emoji: '💧', label: 'cozy water room' }, brainstem: { emoji: '🌱', label: 'always-on helper' },
    cerebellum: { emoji: '🕺', label: 'balance team' }, arteries: { emoji: '❤️', label: 'brain fuel team' },
    cranial_nerves: { emoji: '✨', label: 'senses team' }, meninges_dura: { emoji: '🛡️', label: 'protection team' },
  }[node.category] || { emoji: '🧠', label: 'brain helper' };
  const noriNote = {
    cortex: `${node.label} is one tiny spot in your brain’s wrinkly thinking blanket. It works with nearby helpers to help you notice, understand, and wonder about the world.`,
    white_matter: `${node.label} is part of your brain’s speedy message-path team. It helps different brain helpers stay in touch.`,
    tracts: `${node.label} is like a tiny superhighway for brain messages, helping far-away helpers work together.`,
    deep_grey: `${node.label} is tucked deep inside your brain. It helps your brain choose, start, and shape actions.`,
    diencephalon: `${node.label} is part of a cozy message station deep inside. It helps information get to the team that needs it.`,
    ventricles: `${node.label} is part of your brain’s squishy water-room system. Its special fluid helps keep your brain comfy and protected.`,
    brainstem: `${node.label} is one of your always-on helpers. It supports important jobs while you play, rest, and sleep.`,
    cerebellum: `${node.label} helps your moves feel smoother, whether you are drawing, dancing, or balancing.`,
    arteries: `${node.label} brings your brain the oxygen and energy it needs for all its amazing work.`,
    veins_sinuses: `${node.label} is part of your brain’s clean-up and travel-route team.`,
    cranial_nerves: `${node.label} carries messages between your brain and the world you see, hear, taste, and feel.`,
    meninges_dura: `${node.label} is part of your brain’s protective wrapping — a strong, caring shield.`,
  }[node.category] || description || 'This is one of the amazing helpers in your brain.';
  const cardStyle = mobile
    ? { position: 'absolute', left: 10, right: 10, bottom: 10, maxHeight: '56vh', overflowY: 'auto', padding: '14px', zIndex: 45 }
    : { position: 'absolute', right: 18, top: 112, width: 278, maxWidth: 'min(278px, calc(100vw - 32px))', padding: '13px', zIndex: 30 };

  return (
    <div className="glass glass-top-hi pop scroll kid-discovery-card" key={node.id} style={{ ...cardStyle, border: '2px solid ' + color + '88' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 9 }}>
        <span style={{ width: 35, height: 35, borderRadius: 13, background: color + '33', display: 'grid', placeItems: 'center', fontSize: 19, flex: '0 0 auto' }}>{team.emoji}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 9.5, fontWeight: 800, letterSpacing: '.1em', textTransform: 'uppercase', color }}>You found an amazing {team.label}!</div>
          <h2 style={{ margin: '2px 0 0', fontSize: 19, lineHeight: 1.08, fontWeight: 800, letterSpacing: '-0.02em', color: '#40304f', textWrap: 'pretty' }}>{node.label}</h2>
        </div>
        <IconBtn name="x" title="Close" onClick={onClose} dim={28} size={15} />
      </div>

      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, padding: '4px 8px', marginBottom: 8, borderRadius: 99, background: color + '1f', color: '#655271', fontSize: 10.5, fontWeight: 800 }}>{sideLabel} · {catLabel}</div>
      <div style={{ marginBottom: 6, fontSize: 10, fontWeight: 800, color: '#9a7591', letterSpacing: '.08em', textTransform: 'uppercase' }}>Nori’s note</div>
      <p style={{ margin: '0 0 11px', fontSize: 12.5, lineHeight: 1.45, color: '#5d5168', textWrap: 'pretty' }}>{noriNote}</p>

      {related && related.length > 0 && (
        <div style={{ marginBottom: 11 }}>
          <button onClick={() => setMoreHelpers(v => !v)} style={{ border: 'none', background: 'transparent', padding: 0, color: '#745a86', fontSize: 11.5, fontWeight: 800, cursor: 'pointer' }}>{moreHelpers ? 'Hide nearby helpers' : '✨ Meet nearby helpers'}</button>
          {moreHelpers && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 7 }}>
            {related.slice(0, 4).map(r => (
              <button key={r.id} onClick={() => (onRelated || onSelect)(r.id)} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '5px 8px', borderRadius: 9, cursor: 'pointer', border: '1px solid ' + color + '33', background: '#fff', color: '#665470', fontFamily: 'var(--font)', fontSize: 10.5, fontWeight: 700 }}>
                <Dot color={color} size={6} />{r.label}
              </button>
            ))}
          </div>}
        </div>
      )}

      <div style={{ display: 'flex', gap: 7 }}>
        <button onClick={() => onFocus(node.id)} style={actBtn(!focused, focused)}>
          <Icon name={focused ? 'reset' : 'target'} size={14} /> {focused ? 'Zoom out' : 'Zoom closer'}
        </button>
        <button onClick={() => isolated ? onClearIsolate() : onIsolate(node.id)} style={actBtn(false, isolated)}>
          <Icon name={isolated ? 'eye' : 'isolate'} size={14} /> {isolated ? 'Show all' : 'Spotlight'}
        </button>
      </div>
    </div>
  );
}

function actBtn(primary, active) {
  return {
    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, padding: '8px 6px',
    borderRadius: 11, cursor: 'pointer', fontFamily: 'var(--font)', fontSize: 10.5, fontWeight: 800,
    border: '1px solid ' + (primary || active ? 'transparent' : 'var(--hair)'),
    background: primary ? 'linear-gradient(135deg,#7c5cff,#ff7faa)' : (active ? '#554160' : 'rgba(255,255,255,0.7)'),
    color: primary || active ? '#fff' : '#665470',
  };
}

Object.assign(window, { SelectionCard });
