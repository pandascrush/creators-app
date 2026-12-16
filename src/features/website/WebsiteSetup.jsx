import { CreditCard, Image as ImageIcon, LinkSimple } from '@phosphor-icons/react';
import { useLayoutEffect, useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useApp } from '../../state/AppState.jsx';
import { SITE_COLORS, SITE_FONTS } from '../../state/data.js';
import SitePreview from './SitePreview.jsx';
import './website.css';

const fontVar = (f) => (f === 'Geist' ? 'var(--font-sans)' : `'${f}', var(--font-sans)`);

// 3g — Your Website (Preview + Customize)
export default function WebsiteSetup() {
  const nav = useNavigate();
  const { state, update } = useApp();
  const [accent, setAccent] = useState(state.site.accent);
  const [font, setFont] = useState(state.site.font);
  const wrap = useRef(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => setScale(Math.min(1, el.clientWidth / 800)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  if (!state.signedIn) return <Navigate to="/signin" replace />;

  const u = state.user;
  const name = [u.firstName, u.lastName].filter(Boolean).join(' ') || 'Maya Chen';
  const url = `creators.app/${u.username || 'aanya'}`;

  const finish = (dest) => {
    update({ site: { accent, font } });
    nav(dest);
  };

  return (
    <main className="ws-page">
      <header className="ws-head">
        <h1>Here&apos;s your website</h1>
        <p>Preview and customize the look — you can always change this later.</p>
      </header>

      <div className="ws-grid">
        <div className="ws-left">
          <div className="ws-preview-wrap" ref={wrap} style={{ height: 763 * scale }}>
            <div className="ws-preview-scale" style={{ transform: `scale(${scale})` }}>
              <SitePreview accent={accent} font={font} url={url} name={name} />
            </div>
          </div>
          <div className="ws-actions">
            <button type="button" className="ws-primary" style={{ background: accent }} onClick={() => finish('/bookings')}>
              Complete Building the Website
            </button>
            <button type="button" className="ws-secondary" onClick={() => finish('/home')}>Skip to Dashboard</button>
          </div>
        </div>

        <aside className="ws-right">
          <section className="ws-panel ws-customize" aria-labelledby="mk">
            <h2 id="mk">Make it yours</h2>
            <p className="ws-muted">Pick a look for your site. You can change this anytime.</p>

            <p className="ws-label">Color</p>
            <div className="ws-swatches" role="radiogroup" aria-label="Color">
              {SITE_COLORS.map((c) => (
                <button key={c.hex} type="button" role="radio" aria-checked={accent === c.hex} className="ws-swatch" onClick={() => setAccent(c.hex)}>
                  <span className={`ring ${accent === c.hex ? 'on' : ''}`}><span className="dot" style={{ background: c.hex }} /></span>
                  <span className="nm">{c.name}</span>
                </button>
              ))}
            </div>

            <p className="ws-label">Font</p>
            <div className="ws-fonts" role="radiogroup" aria-label="Font">
              {SITE_FONTS.map((f) => (
                <button key={f} type="button" role="radio" aria-checked={font === f} className={`ws-font ${font === f ? 'on' : ''}`} onClick={() => setFont(f)}>
                  <span className="aa" style={{ fontFamily: fontVar(f) }}>Aa</span>
                  <span className="fn">{f}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="ws-panel ws-perks">
            <p><ImageIcon size={19} color="var(--icon-primary)" /> Post exclusive content for your subscribers</p>
            <p><CreditCard size={19} color="var(--icon-primary)" /> Sell memberships &amp; one-off unlocks</p>
            <p><LinkSimple size={19} color="var(--icon-primary)" /> Replace every other bio link with this one</p>
          </section>
        </aside>
      </div>
    </main>
  );
}
