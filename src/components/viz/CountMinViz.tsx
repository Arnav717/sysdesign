import { useState } from 'react';

/** Count-min sketch: 3 rows × 8 counters, with the true counts next to the estimates. */
const D = 3;
const W = 8;
const TAGS = ['#cricket', '#ipl', '#diwali', '#monsoon', '#chai', '#mumbai', '#exams', '#music', '#startup', '#travel', '#food', '#cats'];
const WEIGHT = [40, 22, 10, 7, 5, 4, 3, 3, 2, 2, 1, 1];

function hash(s: string, row: number) {
	let h = 0x811c9dc5 ^ Math.imul(row + 1, 0x9e3779b9);
	for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
	h ^= h >>> 13;
	h = Math.imul(h, 0x5bd1e995);
	return ((h ^ (h >>> 15)) >>> 0) % W;
}
const CELLS = Object.fromEntries(TAGS.map((t) => [t, Array.from({ length: D }, (_, r) => hash(t, r))]));
const zero = () => Array.from({ length: D }, () => Array(W).fill(0) as number[]);

export default function CountMinViz() {
	const [grid, setGrid] = useState(zero);
	const [real, setReal] = useState<Record<string, number>>({});
	const [sel, setSel] = useState('#cricket');

	const add = (tags: string[]) => {
		setGrid((g) => {
			const next = g.map((r) => [...r]);
			for (const t of tags) CELLS[t].forEach((c, r) => next[r][c]++);
			return next;
		});
		setReal((m) => {
			const next = { ...m };
			for (const t of tags) next[t] = (next[t] ?? 0) + 1;
			return next;
		});
	};
	const random = () => {
		const sum = WEIGHT.reduce((a, b) => a + b, 0);
		add(Array.from({ length: 100 }, () => {
			let r = Math.random() * sum;
			return TAGS[Math.max(0, WEIGHT.findIndex((w) => (r -= w) < 0))];
		}));
	};
	const vals = CELLS[sel].map((c, r) => grid[r][c]);
	const est = Math.min(...vals);
	const truth = real[sel] ?? 0;

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>Count-min sketch · {D} rows × {W} counters</span>
				<span>pick a hashtag</span>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: '1rem' }}>
				<div className="row">
					{TAGS.map((t) => (
						<button key={t} className={t === sel ? 'primary' : ''} onClick={() => setSel(t)}>{t}</button>
					))}
				</div>
				<div style={{ display: 'grid', gap: 6 }}>
					{grid.map((row, r) => (
						<div key={r} style={{ display: 'grid', gridTemplateColumns: `3.2rem repeat(${W}, 1fr)`, gap: 4, alignItems: 'center' }}>
							<span className="hint">hash {r + 1}</span>
							{row.map((v, c) => {
								const mine = CELLS[sel][r] === c;
								const min = mine && v === est;
								return (
									<span key={c} style={{ textAlign: 'center', padding: '0.35rem 0', borderRadius: 4, fontFamily: 'var(--sl-font-mono)', fontSize: 13, border: `1.5px solid ${min ? 'var(--sd-green)' : mine ? 'var(--sd-accent)' : 'var(--sd-line)'}`, color: mine ? 'var(--sd-white)' : 'var(--sd-faint)', background: 'var(--sd-bg)' }}>{v}</span>
								);
							})}
						</div>
					))}
				</div>
			</div>
			<div className="viz-foot">
				<div className="flow-main">
					<span className="flow-caption" style={{ fontSize: '0.88rem' }}>
						<strong>{sel}</strong>: counters {vals.join(', ')} → take the smallest: <strong style={{ color: 'var(--sd-green)' }}>{est}</strong>. True count: <strong>{truth}</strong>.{' '}
						{est > truth ? `Over by ${est - truth}: other hashtags share all of its counters.` : 'Exact this time: at least one counter is not shared.'}
					</span>
					<div className="row flow-controls">
						<button onClick={() => { setGrid(zero()); setReal({}); }}>Reset</button>
						<button onClick={() => add([sel])}>+1 {sel}</button>
						<button className="primary" onClick={random}>+100 posts</button>
					</div>
				</div>
			</div>
		</div>
	);
}
