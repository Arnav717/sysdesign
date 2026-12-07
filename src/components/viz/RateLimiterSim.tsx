import { useMemo, useState } from 'react';

type Algo = 'Fixed window' | 'Sliding window log' | 'Sliding window counter' | 'Token bucket';
const ALGOS: Algo[] = ['Fixed window', 'Sliding window log', 'Sliding window counter', 'Token bucket'];

const LIMIT = 5; // requests
const WINDOW = 10; // seconds
const SPAN = 25; // seconds shown

const range = (from: number, n: number, gap: number) => Array.from({ length: n }, (_, k) => +(from + k * gap).toFixed(2));

const PRESETS: Record<string, number[]> = {
	Steady: range(0.5, 20, 1.2),
	Burst: [...range(1, 10, 0.4), ...range(7, 6, 3)],
	'Window edge': [...range(8.2, 5, 0.4), ...range(10.1, 5, 0.4), ...range(18, 4, 2)],
	'Burst, pause, burst': [...range(1, 7, 0.4), ...range(13, 7, 0.4), ...range(22, 3, 1)],
};

const ABOUT: Record<Algo, string> = {
	'Fixed window':
		'Count requests per clock window (0–10 s, 10–20 s…). Cheapest: one counter per user. But a burst straddling the boundary gets up to 2× the limit in a short time. Try "Window edge".',
	'Sliding window log':
		'Keep the timestamp of every accepted request; allow a new one only if fewer than 5 happened in the last 10 s. Exact, but stores one entry per request per user, which is expensive at scale.',
	'Sliding window counter':
		'Approximate the sliding window with two counters: this window + the previous one, weighted by how much of it still overlaps. Almost as smooth as the log, as cheap as fixed windows. Popular in production.',
	'Token bucket':
		'A bucket holds up to 5 tokens and refills at 0.5 tokens/s. Each request spends one. Allows short bursts up to the bucket size, then a steady rate. Used by AWS, Stripe and most API gateways.',
};

function run(algo: Algo, times: number[]): boolean[] {
	const out: boolean[] = [];
	if (algo === 'Fixed window') {
		const count: Record<number, number> = {};
		for (const t of times) {
			const w = Math.floor(t / WINDOW);
			const ok = (count[w] ?? 0) < LIMIT;
			if (ok) count[w] = (count[w] ?? 0) + 1;
			out.push(ok);
		}
	} else if (algo === 'Sliding window log') {
		const log: number[] = [];
		for (const t of times) {
			while (log.length && log[0] <= t - WINDOW) log.shift();
			const ok = log.length < LIMIT;
			if (ok) log.push(t);
			out.push(ok);
		}
	} else if (algo === 'Sliding window counter') {
		const count: Record<number, number> = {};
		for (const t of times) {
			const w = Math.floor(t / WINDOW);
			const overlap = 1 - (t - w * WINDOW) / WINDOW;
			const est = (count[w - 1] ?? 0) * overlap + (count[w] ?? 0);
			const ok = est < LIMIT;
			if (ok) count[w] = (count[w] ?? 0) + 1;
			out.push(ok);
		}
	} else {
		let tokens = LIMIT;
		let last = 0;
		const rate = LIMIT / WINDOW;
		for (const t of times) {
			tokens = Math.min(LIMIT, tokens + (t - last) * rate);
			last = t;
			const ok = tokens >= 1;
			if (ok) tokens -= 1;
			out.push(ok);
		}
	}
	return out;
}

const W = 640;
const PAD = 12;
const ROW = 46;
const x = (t: number) => PAD + (t / SPAN) * (W - 2 * PAD);

export default function RateLimiterSim() {
	const [preset, setPreset] = useState('Window edge');
	const [sel, setSel] = useState<Algo>('Fixed window');
	const times = PRESETS[preset];
	const results = useMemo(() => Object.fromEntries(ALGOS.map((a) => [a, run(a, times)])) as Record<Algo, boolean[]>, [times]);
	const H = ALGOS.length * ROW + 28;

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>Rate limiter · limit 5 requests per 10 s · same traffic, four algorithms</span>
				<span>click a row</span>
			</div>
			<div className="row" style={{ padding: '0.75rem 1rem 0', gap: '0.4rem' }}>
				{Object.keys(PRESETS).map((p) => (
					<button key={p} className={p === preset ? 'primary' : ''} onClick={() => setPreset(p)}>
						{p}
					</button>
				))}
			</div>
			<div className="viz-body" style={{ overflowX: 'auto' }}>
				<svg viewBox={`0 0 ${W + 150} ${H}`} style={{ width: '100%', minWidth: 560, display: 'block' }}>
					{[0, 10, 20].map((t) => (
						<g key={t}>
							<line x1={150 + x(t)} x2={150 + x(t)} y1={0} y2={H - 20} stroke="#262626" strokeDasharray={t === 0 ? undefined : '3 3'} />
							<text x={150 + x(t)} y={H - 6} fill="#737373" fontSize={10} textAnchor="middle" fontFamily="var(--sl-font-mono)">
								{t}s
							</text>
						</g>
					))}
					{ALGOS.map((a, r) => {
						const y = r * ROW + ROW / 2;
						const ok = results[a].filter(Boolean).length;
						const active = a === sel;
						return (
							<g key={a} onClick={() => setSel(a)} style={{ cursor: 'pointer' }}>
								<rect x={0} y={r * ROW + 2} width={W + 150} height={ROW - 4} rx={6} fill={active ? '#151515' : 'transparent'} />
								<text x={8} y={y - 3} fill={active ? '#ededed' : '#a1a1a1'} fontSize={12} fontWeight={500}>
									{a}
								</text>
								<text x={8} y={y + 13} fill="#737373" fontSize={10.5} fontFamily="var(--sl-font-mono)">
									{ok} allowed · {times.length - ok} blocked
								</text>
								<line x1={150 + x(0)} x2={150 + x(SPAN)} y1={y} y2={y} stroke="#262626" />
								{times.map((t, k) => (
									<circle
										key={k}
										cx={150 + x(t)}
										cy={y}
										r={4}
										fill={results[a][k] ? '#45c46b' : 'transparent'}
										stroke={results[a][k] ? '#45c46b' : '#ff6166'}
										strokeWidth={1.5}
									/>
								))}
							</g>
						);
					})}
				</svg>
				<div className="hint" style={{ marginTop: 6 }}>
					Filled green = allowed. Red ring = blocked with <code>429 Too Many Requests</code>. Dashed lines = fixed window boundaries.
				</div>
			</div>
			<div className="viz-foot">
				<strong style={{ color: 'var(--sd-white)' }}>{sel}.</strong> {ABOUT[sel]}
			</div>
		</div>
	);
}
