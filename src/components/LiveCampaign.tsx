import { useEffect, useState } from 'react';
import { campaign, stages } from '../content/site';

const n = (v: number) => v.toLocaleString('en-US');
const last = stages.length;

export default function LiveCampaign() {
  const [step, setStep] = useState(1);
  const [running, setRunning] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setStep((s) => (s >= last ? 1 : s + 1)), step >= last ? 3500 : 1900);
    return () => clearTimeout(t);
  }, [running, step]);

  const s = stages[step - 1];
  const stats: [string, string][] = [
    [String(s.creators), 'Creators joined'], [String(s.posts), 'Posts published'],
    [n(s.reach), 'Reach'], [n(s.engagements), 'Engagements'],
  ];

  return (
    <div className="live" aria-label="Live example of a campaign">
      <div className="live-head">
        <div><strong>{campaign.name}</strong><small>{campaign.note}</small></div>
        <button className="btn ghost small" type="button" onClick={() => setRunning((r) => !r)}>{running ? 'Pause' : 'Play'}</button>
      </div>
      <dl className="stats">
        {stats.map(([v, l]) => (<div key={l}><dd>{v}</dd><dt>{l}</dt></div>))}
      </dl>
      <div className="budget"><span>Budget used</span><b>{s.budgetPct}%</b></div>
      <div className="bar"><i style={{ width: `${s.budgetPct}%` }} /></div>
      <ul className="feed" aria-live="off">
        {stages.slice(0, step).reverse().map((e, i) => (
          <li key={e.message + e.creators} style={{ opacity: 1 - i * 0.2 }}>{e.handle && <b>{e.handle} </b>}{e.message}</li>
        ))}
      </ul>
    </div>
  );
}
