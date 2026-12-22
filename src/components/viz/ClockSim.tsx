import { useState } from 'react';

/** Two writes to the same key on two servers. Skew B's clock and compare how four schemes order them. */
const T_A = 100;
const T_B = 120;
const x = (t: number) => 80 + ((t - 80) / 70) * 320;

export default function ClockSim() {
	const [skew, setSkew] = useState(-40);
	const [saw, setSaw] = useState(true);
	const tsB = T_B + skew;
	const lwwLosesB = tsB < T_A;
	const tie = tsB === T_A;
	// Hybrid logical clock: physical time, but never behind anything already seen. The second part is a counter.
	const hlcB: [number, number] = saw && tsB <= T_A ? [T_A, 1] : [tsB, 0];
	const hlcLosesB = hlcB[0] < T_A;

	const rows: { name: string; a: string; b: string; good: boolean | null; verdict: string }[] = [
		{
			name: 'Wall clock (last write wins)',
			a: `${T_A}`,
			b: `${tsB}`,
			good: tie ? null : !lwwLosesB,
			verdict: tie ? 'Same timestamp: an arbitrary rule picks one.' : lwwLosesB ? "Keeps A. B's later write is silently lost." : 'Keeps B. Correct, thanks to lucky clocks.',
		},
		{
			name: 'Lamport counter',
			a: '1',
			b: saw ? '2' : '1',
			good: saw ? true : null,
			verdict: saw ? 'B saw 1, so it uses 2. B is after A, whatever the clocks say.' : 'A tie, broken by server name. It cannot tell you the writes were concurrent.',
		},
		{
			name: 'Vector clock [A, B]',
			a: '[1,0]',
			b: saw ? '[1,1]' : '[0,1]',
			good: true,
			verdict: saw ? '[1,1] covers [1,0], so B replaces A.' : 'Neither covers the other: CONCURRENT. Keep both and merge.',
		},
		{
			name: 'Hybrid logical clock',
			a: `(${T_A}, 0)`,
			b: `(${hlcB[0]}, ${hlcB[1]})`,
			good: hlcLosesB ? null : true,
			verdict: saw ? (hlcB[1] ? 'B never goes behind what it saw: same time, counter +1. B is after A.' : 'B is after A.') : hlcLosesB ? 'Unrelated writes: ordered by clock, so skew still decides.' : 'Unrelated writes, ordered by clock.',
		},
	];

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>Two writes, two clocks: who is last?</span>
				<span>drag the skew</span>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: '1rem' }}>
				<svg viewBox="0 0 430 170" width="100%" style={{ maxWidth: 620, margin: '0 auto' }} role="img" aria-label="Timeline of a write on server A at 100 ms and a later write on server B at 120 ms">
					<defs>
						<marker id="clk-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
							<path d="M0,0 L10,5 L0,10 z" fill="#8f8f8f" />
						</marker>
					</defs>
					{[['A', 45], ['B', 125]].map(([n, y]) => (
						<g key={n}>
							<text x={12} y={+y + 4} fill="#ededed" fontSize={13} fontWeight={600}>Server {n}</text>
							<line x1={78} x2={418} y1={+y} y2={+y} stroke="#363636" />
						</g>
					))}
					{saw && <line x1={x(T_A) + 6} y1={52} x2={x(T_B) - 8} y2={117} stroke="#8f8f8f" strokeDasharray="4 4" markerEnd="url(#clk-arrow)" />}
					<circle cx={x(T_A)} cy={45} r={8} fill="#52a8ff" />
					<text x={x(T_A)} y={25} fill="#d4d4d4" fontSize={12} textAnchor="middle">x = 1 · stamped {T_A}</text>
					<circle cx={x(T_B)} cy={125} r={8} fill="#a78bfa" />
					<text x={x(T_B)} y={152} fill="#d4d4d4" fontSize={12} textAnchor="middle">x = 2 · stamped {tsB}</text>
					<text x={418} y={90} fill="#737373" fontSize={11} textAnchor="end">real time →</text>
				</svg>
				<div className="row" style={{ gap: '0.75rem 1.25rem' }}>
					<label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
						B's clock is off by
						<input type="range" min={-50} max={50} step={5} value={skew} onChange={(e) => setSkew(+e.target.value)} />
						<span style={{ fontFamily: 'var(--sl-font-mono)', width: '4.5rem' }}>{skew > 0 ? '+' : ''}{skew} ms</span>
					</label>
					<button className={saw ? 'primary' : ''} onClick={() => setSaw(true)}>B had seen A's write</button>
					<button className={saw ? '' : 'primary'} onClick={() => setSaw(false)}>B had not seen it</button>
				</div>
				<div className="ck-rows">
					{rows.map((r) => (
						<div key={r.name} className="ck-row">
							<strong>{r.name}</strong>
							<span className="ck-stamp">A {r.a} · B {r.b}</span>
							<span style={{ color: r.good === null ? 'var(--sd-amber)' : r.good ? 'var(--sd-green)' : 'var(--sd-red)' }}>{r.verdict}</span>
						</div>
					))}
				</div>
			</div>
			<div className="viz-foot" style={{ fontSize: '0.88rem' }}>
				In real time B always writes 20 ms <strong>after</strong> A. Anything that keeps A's value has thrown away the newer write.
			</div>
		</div>
	);
}
