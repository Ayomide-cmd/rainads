import { useState } from 'react';
import { brand, hero, nav, sides, steps, type AccountCode } from './content/site';
import LiveCampaign from './components/LiveCampaign';
import Waitlist from './components/Waitlist';

export default function App() {
  const [type, setType] = useState<AccountCode | null>(null);
  const logo = <>{brand.prefix}<span>{brand.suffix}</span></>;

  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <a className="logo" href="#top">{logo}</a>
          <nav aria-label="Main">{nav.map((l) => (<a key={l.label} href={l.href}>{l.label}</a>))}</nav>
          <a className="btn small" href="#waitlist">Get early access</a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap hero-in">
            <div>
              <h1>{hero.title}</h1>
              <p className="lede">{hero.lede}</p>
              <div className="actions">
                <a className="btn" href="#waitlist">{hero.primary}</a>
                <a className="btn ghost" href="#how">{hero.secondary}</a>
              </div>
            </div>
            <LiveCampaign />
          </div>
        </section>

        <section id="how" className="section tint">
          <div className="wrap">
            <h2>How a campaign runs</h2>
            <ol className="steps">
              {steps.map((s, i) => (<li key={s.title}><span className="num">{i + 1}</span><h3>{s.title}</h3><p>{s.body}</p></li>))}
            </ol>
          </div>
        </section>

        <section id="sides" className="section">
          <div className="wrap">
            <h2>One marketplace, two ways to use it</h2>
            <div className="sides">
              {sides.map((s) => (
                <article key={s.code} className={s.dark ? 'side dark' : 'side'}>
                  <p className="label">{s.label}</p>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <ul>{s.bullets.map((b) => (<li key={b}>{b}</li>))}</ul>
                  <a className="btn" href="#waitlist" onClick={() => setType(s.code)}>{s.cta}</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <Waitlist preferred={type} />
      </main>

      <footer className="footer">
        <div className="wrap footer-in">
          <a className="logo" href="#top">{logo}</a>
          <span>{brand.tagline}</span>
          <span>© 2026 RainAds. All rights reserved.</span>
        </div>
      </footer>
    </>
  );
}
