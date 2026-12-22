import { useMemo, useState } from 'react';

/** A real (small) HyperLogLog: count distinct users, compare with the truth and with a plain set. */
const SIZES = [16, 256, 4096, 16384];
const STEPS = [100, 1_000, 10_000, 100_000, 500_000];

/** splitmix-style 32-bit mixer: turns 0, 1, 2… into well-spread hashes. */
function mix(n: number) {
	let h = (n + 0x9e3779b9) | 0;
	h = Math.imul(h ^ (h >>> 16), 0x21f0aaad);
	h = Math.imul(h ^ (h >>> 15), 0x735a2d97);
	return (h ^ (h >>> 15)) >>> 0;
}

function estimate(count: number, m: number, from: number) {
	const reg = new Uint8Array(m);
	const b = Math.log2(m);
	for (let i = from; i < from + count; i++) {
		const h = mix(i);
		const bucket = h >>> (32 - b);
		const rest = (h << b) >>> 0;
		const rank = Math.min(Math.clz32(rest) + 1, 33 - b);
		if (rank > reg[bucket]) reg[bucket] = rank;
	}
	const alpha = m === 16 ? 0.673 : 0.7213 / (1 + 1.079 / m);
	let sum = 0;
	let empty = 0;
	for (const r of reg) {
		sum += 2 ** -r;
		if (r === 0) empty++;
	}
	const raw = (alpha * m * m) / sum;
	return { reg, est: raw <= 2.5 * m && empty ? m * Math.log(m / empty) : raw };
}

const bytes = (b: number) => (b >= 1e6 ? `${(b / 1e6).toFixed(1)} MB` : b >= 1000 ? `${(b / 1000).toFixed(1)} KB` : `${Math.round(b)} bytes`);

export default function HyperLogLogViz() {
	const [m, setM] = useState(256);
	const [count, setCount] = useState(10_000);
	const [day, setDay] = useState(0);
	const { reg, est } = useMemo(() => estimate(count, m, day * 1_000_000), [count, m, day]);
	const err = ((est - count) / count) * 100;
	const shown = Array.from(reg.slice(0, 64));

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>HyperLogLog · counting distinct visitors</span>
				<span>{m.toLocaleString('en-US')} buckets</span>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: '1rem' }}>
				<div className="row">
					<span className="hint">Distinct visitors</span>
					{STEPS.map((c) => <button key={c} className={c === count ? 'primary' : ''} onClick={() => setCount(c)}>{c.toLocaleString('en-US')}</button>)}
				</div>
				<div className="row">
					<span className="hint">Buckets</span>
					{SIZES.map((s) => <button key={s} className={s === m ? 'primary' : ''} onClick={() => setM(s)}>{s.toLocaleString('en-US')}</button>)}
				</div>
				<div>
					<div className="hint" style={{ marginBottom: 6 }}>Longest run of leading zeros (+1) seen in each bucket{m > 64 ? ', first 64 buckets' : ''}</div>
					<div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 64 }}>
						{shown.map((r, i) => <span key={i} title={`bucket ${i}: ${r}`} style={{ flex: 1, height: `${(r / 20) * 100}%`, minHeight: 1, background: 'var(--sd-accent)', borderRadius: 1 }} />)}
					</div>
				</div>
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem' }}>
					{[
						['Estimate', Math.round(est).toLocaleString('en-US'), `truth ${count.toLocaleString('en-US')}`],
						['Error', `${err >= 0 ? '+' : ''}${err.toFixed(1)}%`, `typical ±${(104 / Math.sqrt(m)).toFixed(1)}%`],
						['Memory', bytes((m * 6) / 8), `a set of 8-byte IDs: ${bytes(count * 8)}+`],
					].map(([l, v, h]) => (
						<div key={l}>
							<div className="hint">{l}</div>
							<div style={{ fontFamily: 'var(--sl-font-mono)', fontSize: 20, color: 'var(--sd-white)' }}>{v}</div>
							<div className="hint">{h}</div>
						</div>
					))}
				</div>
			</div>
			<div className="viz-foot">
				<div className="flow-main">
					<span className="flow-caption" style={{ fontSize: '0.88rem' }}>Memory depends on the number of buckets, not on the number of visitors. More buckets, smaller error. Redis uses 16,384 buckets: 12 KB, about 0.8% error.</span>
					<div className="row flow-controls"><button className="primary" onClick={() => setDay((d) => (d + 1) % 50)}>Different visitors</button></div>
				</div>
			</div>
		</div>
	);
}
