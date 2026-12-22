import { useState } from 'react';

/** Availability of a request path: parts in a chain multiply; copies of a part cover for each other. */
type Part = { name: string; pct: number; copies: number };
const START: Part[] = [
	{ name: 'Load balancer', pct: 99.99, copies: 1 },
	{ name: 'App server', pct: 99.5, copies: 1 },
	{ name: 'Database', pct: 99.9, copies: 1 },
];
const LEVELS = [99, 99.5, 99.9, 99.95, 99.99];

const partAvail = (p: Part) => 1 - (1 - p.pct / 100) ** p.copies;
function downtime(a: number) {
	const min = (1 - a) * 365 * 24 * 60;
	if (min >= 2880) return `${(min / 1440).toFixed(1)} days`;
	if (min >= 90) return `${(min / 60).toFixed(1)} hours`;
	if (min >= 1) return `${min.toFixed(0)} minutes`;
	return `${(min * 60).toFixed(0)} seconds`;
}
const pct = (a: number) => {
	const nines = Math.min(6, Math.max(2, Math.ceil(-Math.log10(Math.max(1 - a, 1e-9)))));
	return `${(Math.floor(a * 100 * 10 ** nines) / 10 ** nines).toFixed(nines)}%`;
};

export default function AvailabilityCalc() {
	const [parts, setParts] = useState(START);
	const set = (i: number, patch: Partial<Part>) => setParts((ps) => ps.map((p, k) => (k === i ? { ...p, ...patch } : p)));
	const total = parts.reduce((a, p) => a * partAvail(p), 1);
	const weakest = parts.reduce((w, p) => (partAvail(p) < partAvail(w) ? p : w));

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>How available is the whole path?</span>
				<span>a request needs every part</span>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: '0.75rem' }}>
				{parts.map((p, i) => (
					<div key={p.name} className="av-row" style={{ borderColor: p === weakest ? 'var(--sd-amber)' : 'var(--sd-line)' }}>
						<strong>{p.name}</strong>
						<label>each is up{' '}
							<select value={p.pct} onChange={(e) => set(i, { pct: +e.target.value })}>
								{LEVELS.map((l) => <option key={l} value={l}>{l}%</option>)}
							</select>
						</label>
						<span className="row" style={{ gap: 6 }}>
							<button aria-label={`Fewer copies of ${p.name}`} disabled={p.copies === 1} onClick={() => set(i, { copies: p.copies - 1 })}>−</button>
							<span style={{ fontFamily: 'var(--sl-font-mono)' }}>{p.copies}×</span>
							<button aria-label={`More copies of ${p.name}`} disabled={p.copies === 4} onClick={() => set(i, { copies: p.copies + 1 })}>+</button>
						</span>
						<span style={{ fontFamily: 'var(--sl-font-mono)', textAlign: 'right' }}>{pct(partAvail(p))}</span>
					</div>
				))}
			</div>
			<div className="viz-foot">
				<div className="flow-main">
					<span className="flow-caption">
						Whole path: <strong style={{ color: 'var(--sd-green)' }}>{pct(total)}</strong>, about <strong>{downtime(total)}</strong> down per year. Weakest part: {weakest.name}.
						<span className="hint" style={{ display: 'block', marginTop: 4 }}>Assumes copies fail independently and failover is instant. Real copies share deploys, config and power, so real numbers are lower.</span>
					</span>
					<div className="row flow-controls"><button onClick={() => setParts(START)}>Reset</button></div>
				</div>
			</div>
		</div>
	);
}
