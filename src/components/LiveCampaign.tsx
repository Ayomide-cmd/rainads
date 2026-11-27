
import { useEffect, useState } from 'react';
import { campaign, stages } from '../content/site';

const n = (v: number) => v.toLocaleString('en-US');
const last = stages.length;

export default function LiveCampaign() {
  const [step, setStep] = useState(1);
  const [running, setRunning] = useState(
    () =>
      typeof window !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (!running || last <= 1) return;

    const timer = window.setTimeout(
      () => setStep((s) => (s >= last ? 1 : s + 1)),
      step >= last ? 3500 : 2000
    );

    return () => clearTimeout(timer);
  }, [running, step]);

  const s = stages[step - 1];

  if (!s) return null;

  const stats = [
    { value: s.creators, label: 'Creators joined', icon: '01' },
    { value: s.posts, label: 'Posts published', icon: '02' },
    { value: s.reach, label: 'Total reach', icon: '03' },
    { value: s.engagements, label: 'Engagements', icon: '04' },
  ];

  return (
    <div className="live" aria-label="Live example of a campaign">

      <div className="live-head">
        <div className="campaign-identity">
          <span className="campaign-symbol">R</span>
          <div>
            <strong>{campaign.name}</strong>
            <small>{campaign.note}</small>
          </div>
        </div>

        <button
          className="btn ghost small live-toggle"
          type="button"
          onClick={() => setRunning((r) => !r)}
        >
          <span className={`status-dot ${running ? 'active' : ''}`} />
          {running ? 'Pause' : 'Resume'}
        </button>
      </div>

      <div className="live-rule" />

      <div className="live-section-heading">
        <div>
          <span className="live-kicker">CAMPAIGN OVERVIEW</span>
          <h3>Results that keep growing.</h3>
        </div>
        <span className="stage-counter">
          {String(step).padStart(2, '0')} / {String(last).padStart(2, '0')}
        </span>
      </div>

      <div className="stats">
        {stats.map((stat) => (
          <div key={stat.label}>
            <span className="stat-index">{stat.icon}</span>
            <dd>{n(stat.value)}</dd>
            <dt>{stat.label}</dt>
          </div>
        ))}
      </div>

      <div className="budget-section">
        <div className="budget">
          <div>
            <span className="live-kicker">BUDGET TRACKER</span>
            <strong>Campaign budget used</strong>
          </div>
          <b>{s.budgetPct}%</b>
        </div>

        <div
          className="bar"
          role="progressbar"
          aria-label="Campaign budget used"
          aria-valuenow={s.budgetPct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <i
            style={{
              width: `${Math.min(100, Math.max(0, s.budgetPct))}%`,
            }}
          />
        </div>

        <div className="budget-caption">
          <span>Budget deployed</span>
          <span>{100 - s.budgetPct}% remaining</span>
        </div>
      </div>

      <div className="feed-section">
        <div className="feed-heading">
          <div>
            <span className="live-kicker">LIVE UPDATES</span>
            <h3>Campaign activity</h3>
          </div>
          <span className="feed-count">{step} updates</span>
        </div>

        <ul className="feed" aria-live="off">
          {stages.slice(0, step).reverse().map((event, i) => (
            <li
              key={`${event.message}-${event.creators}`}
              style={{ opacity: Math.max(0.45, 1 - i * 0.18) }}
            >
              <span className="feed-marker" />
              <span className="feed-message">
                {event.handle && <b>{event.handle} </b>}
                {event.message}
              </span>
              {i === 0 && <span className="feed-new">NEW</span>}
            </li>
          ))}
        </ul>
      </div>

      <div className="live-bottom">
        <span>POWERED BY <b>RAINADS</b></span>
        <span>CAMPAIGN PREVIEW</span>
      </div>

    </div>
  );
}
