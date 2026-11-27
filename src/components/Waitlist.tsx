import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { errorMessage, fallbackOptions, fetchOptions, joinWaitlist, referralLink, type JoinResult, type Options } from '../lib/waitlist';
import type { AccountCode } from '../content/site';

const empty = { fullName: '', email: '', countryId: '', accountTypeId: '', platformId: '', website: '' };
type Form = typeof empty;

interface SelectProps { id: keyof Form; label: string; placeholder: string; value: string; items: { id: number; label: string }[]; onChange: (e: ChangeEvent<HTMLSelectElement>) => void; full?: boolean }
function Select({ id, label, placeholder, value, items, onChange, full }: SelectProps) {
  return (
    <div className={full ? 'field full' : 'field'}>
      <label htmlFor={id}>{label}</label>
      <select id={id} className="select" required value={value} onChange={onChange}>
        <option value="">{placeholder}</option>
        {items.map((i) => (<option key={i.id} value={i.id}>{i.label}</option>))}
      </select>
    </div>
  );
}

export default function Waitlist({ preferred }: { preferred: AccountCode | null }) {
  const [opts, setOpts] = useState<Options>(fallbackOptions);
  const [f, setF] = useState<Form>(empty);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<JoinResult | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => { fetchOptions().then(setOpts); }, []);
  useEffect(() => {
    const t = opts.accountTypes.find((a) => a.code === preferred);
    if (t) setF((p) => ({ ...p, accountTypeId: String(t.id) }));
  }, [preferred, opts]);

  const set = (k: keyof Form) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF((p) => ({ ...p, [k]: e.target.value }));

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      setDone(await joinWaitlist({ fullName: f.fullName, email: f.email, countryId: +f.countryId, accountTypeId: +f.accountTypeId, platformId: +f.platformId, website: f.website || undefined }));
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  async function copy(link: string) {
    await navigator.clipboard.writeText(link).catch(() => undefined);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section id="waitlist" className="section">
      <div className="wrap narrow">
        <h2>Join the waitlist</h2>
        <p className="lede">Be among the first to use RainAds when it opens. We will email you launch updates and nothing else.</p>
        {done ? (
          <div className="done" aria-live="polite">
            <h3>You are on the list, {done.firstName}.</h3>
            <p>Share your link to bring friends in with you.</p>
            <div className="ref"><input readOnly value={referralLink(done.referralCode)} aria-label="Your referral link" />
              <button className="btn" type="button" onClick={() => copy(referralLink(done.referralCode))}>{copied ? 'Copied' : 'Copy link'}</button></div>
            <button className="btn ghost" type="button" onClick={() => { setDone(null); setF(empty); }}>Add another person</button>
          </div>
        ) : (
          <form className="form" onSubmit={submit}>
            <div className="field"><label htmlFor="fullName">Full name</label>
              <input id="fullName" required maxLength={150} autoComplete="name" value={f.fullName} onChange={set('fullName')} /></div>
            <div className="field"><label htmlFor="email">Email address</label>
              <input id="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" value={f.email} onChange={set('email')} /></div>
            <Select id="countryId" label="Country" placeholder="Select your country" value={f.countryId} onChange={set('countryId')} items={opts.countries.map((c) => ({ id: c.id, label: c.name }))} />
            <Select id="accountTypeId" label="I am joining as" placeholder="Choose one" value={f.accountTypeId} onChange={set('accountTypeId')} items={opts.accountTypes} />
            <Select id="platformId" label="Main social platform" placeholder="Select a platform" value={f.platformId} onChange={set('platformId')} items={opts.platforms} full />
            <div className="hp" aria-hidden="true"><input tabIndex={-1} autoComplete="off" name="website" value={f.website} onChange={set('website')} /></div>
            {error && <p className="error" role="alert">{error}</p>}
            <div className="form-foot"><button className="btn" type="submit" disabled={busy}>{busy ? 'Joining' : 'Join the waitlist'}</button></div>
          </form>
        )}
      </div>
    </section>
  );
}
