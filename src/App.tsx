
import { useState } from 'react';
import {
  brand,
  hero,
  nav,
  sides,
  steps,
  type AccountCode
} from './content/site';

import LiveCampaign from './components/LiveCampaign';
import Waitlist from './components/Waitlist';

export default function App() {
  const [type, setType] = useState<AccountCode | null>(null);

  const logo = (
    <>
      {brand.prefix}
      <span>{brand.suffix}</span>
    </>
  );

  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <a className="logo" href="#top" aria-label="RainAds home">
            {logo}
          </a>

          <nav aria-label="Main navigation">
            {nav.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>

          <a className="btn small nav-cta" href="#waitlist">
            Get early access <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main id="top">

       
        <section className="hero">
          <div className="wrap">
            <div className="hero-panel">

              <div className="hero-copy">
                <span className="eyebrow">
                  <span className="eyebrow-dot" />
                  A different kind of creator marketplace
                </span>

                <h1>{hero.title}</h1>

                <p className="lede">{hero.lede}</p>

                <div className="actions">
                  <a className="btn" href="#waitlist">
                    {hero.primary}
                    <span aria-hidden="true">↗</span>
                  </a>

                  <a className="btn ghost" href="#how">
                    {hero.secondary}
                  </a>
                </div>

                <div className="hero-note">
                  <span className="hero-note-line" />
                  <p>For the people creating influence and the brands putting it to work.</p>
                </div>
              </div>

              <div className="hero-visual">
                <div className="visual-orbit orbit-one" />
                <div className="visual-orbit orbit-two" />

                <div className="visual-caption caption-top">
                  <span className="caption-dot" />
                  Campaign activity
                </div>

                <div className="campaign-window">
                  <LiveCampaign />
                </div>

                <div className="visual-note note-bottom">
                  <span className="note-symbol">↗</span>
                  <div>
                    <strong>From creator to campaign</strong>
                    <small>One connected marketplace</small>
                  </div>
                </div>
              </div>

              <span className="hero-decoration decoration-one" />
              <span className="hero-decoration decoration-two" />
            </div>
          </div>
        </section>

       
        <section id="how" className="section how-section">
          <div className="wrap">

            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  HOW IT WORKS
                </span>
                <h2>Good campaigns don't happen by accident.</h2>
              </div>

              <p>
                A simpler way to bring creators and brands together,
                get campaigns moving and see the results.
              </p>
            </div>

            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <div className="step-top">
                    <span className="num">
                      0{i + 1}
                    </span>
                    <span className="step-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </div>

                  <div className="step-content">
                    <h3>{s.title}</h3>
                    <p>{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>

          </div>
        </section>

       
        <section id="sides" className="section marketplace-section">
          <div className="wrap">

            <div className="section-heading marketplace-heading">
              <div>
                <span className="eyebrow">
                  THE MARKETPLACE
                </span>
                <h2>Two sides. One place to make things happen.</h2>
              </div>

              <p>
                Whether you're building your audience or building
                a campaign, there's a place for you here.
              </p>
            </div>

            <div className="sides">
              {sides.map((s, i) => (
                <article
                  key={s.code}
                  className={`side ${s.dark ? 'dark' : ''} side-${i + 1}`}
                >
                  <div className="side-top">
                    <span className="side-index">
                      0{i + 1}
                    </span>

                    <span className="side-mark" aria-hidden="true">
                      {i === 0 ? '✳' : '↗'}
                    </span>
                  </div>

                  <p className="label">{s.label}</p>

                  <h3>{s.title}</h3>

                  <p className="side-body">{s.body}</p>

                  <ul>
                    {s.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>

                  <a
                    className="btn"
                    href="#waitlist"
                    onClick={() => setType(s.code)}
                  >
                    {s.cta}
                    <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>

          </div>
        </section>

       
        <section id="waitlist" className="waitlist-section">
          <div className="wrap">
            <div className="waitlist-panel">
              <div className="waitlist-intro">
                <span className="eyebrow">
                  GET IN EARLY
                </span>

                <h2>Be part of what's next.</h2>

                <p>
                  Get on the list and be among the first to experience
                  a better way to run creator campaigns.
                </p>

                <span className="waitlist-decoration" aria-hidden="true">
                  R.
                </span>
              </div>

              <div className="waitlist-form">
                <Waitlist preferred={type} />
              </div>
            </div>
          </div>
        </section>

      </main>

      
      <footer className="footer">
        <div className="wrap footer-in">
          <a className="logo" href="#top">
            {logo}
          </a>

          <span>{brand.tagline}</span>

          <span>© 2026 RainAds. All rights reserved.</span>
        </div>
      </footer>
    </>
  );
}
