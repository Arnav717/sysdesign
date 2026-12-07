import { useRef, useState } from 'react';

/** Twitter-style Snowflake: 1 sign bit, 41 bits ms since a custom epoch, 10 bits machine, 12 bits sequence. */
const EPOCH = 1735689600000n; // 2025-01-01T00:00:00Z, our custom epoch
const PARTS = [
	{ name: 'sign', bits: 1, color: '#3d3d3d' },
	{ name: 'timestamp (ms since epoch)', bits: 41, color: '#52a8ff' },
	{ name: 'machine', bits: 10, color: '#f5a524' },
	{ name: 'sequence', bits: 12, color: '#45c46b' },
];

type Gen = { id: bigint; ts: bigint; machine: number; seq: number };

const base62 = (n: bigint) => {
	const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
	let s = '';
	while (n > 0n) {
		s = chars[Number(n % 62n)] + s;
		n /= 62n;
	}
	return s || '0';
};

export default function SnowflakeViz() {
	const [machine, setMachine] = useState(7);
	const [ids, setIds] = useState<Gen[]>([]);
	const state = useRef({ lastTs: -1n, seq: 0 });

	const gen = (count: number) => {
		const out: Gen[] = [];
		for (let k = 0; k < count; k++) {
			const ts = BigInt(Date.now()) - EPOCH;
			if (ts === state.current.lastTs) {
				state.current.seq = (state.current.seq + 1) & 4095;
			} else {
				state.current.seq = 0;
				state.current.lastTs = ts;
			}
			const seq = state.current.seq;
			const id = (ts << 22n) | (BigInt(machine) << 12n) | BigInt(seq);
			out.push({ id, ts, machine, seq });
		}
		setIds((prev) => [...out.reverse(), ...prev].slice(0, 6));
	};

	const latest = ids[0];
	const bits = latest ? latest.id.toString(2).padStart(64, '0') : '0'.repeat(64);
	let offset = 0;

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>Snowflake ID generator · 64 bits</span>
				<span>{latest ? 'newest first' : 'press Generate'}</span>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: '0.9rem' }}>
				<div style={{ display: 'flex', flexWrap: 'wrap', gap: 1, fontFamily: 'var(--sl-font-mono)', fontSize: 11 }}>
					{PARTS.map((p) => {
						const seg = bits.slice(offset, offset + p.bits);
						offset += p.bits;
						return (
							<span key={p.name} title={p.name} style={{ color: p.color, wordBreak: 'break-all' }}>
								{seg}
							</span>
						);
					})}
				</div>
				<div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', fontSize: 12 }}>
					{PARTS.map((p) => (
						<span key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--sd-dim)' }}>
							<span style={{ width: 10, height: 10, borderRadius: 2, background: p.color }} />
							{p.name} · {p.bits} bits
						</span>
					))}
				</div>
				{ids.length > 0 && (
					<table style={{ width: '100%', fontSize: 12.5, fontFamily: 'var(--sl-font-mono)', borderCollapse: 'collapse' }}>
						<thead>
							<tr style={{ color: 'var(--sd-faint)', textAlign: 'left' }}>
								<th style={{ fontWeight: 400, padding: '0.25rem 0' }}>id</th>
								<th style={{ fontWeight: 400 }}>base62</th>
								<th style={{ fontWeight: 400, color: '#52a8ff' }}>ms</th>
								<th style={{ fontWeight: 400, color: '#f5a524' }}>machine</th>
								<th style={{ fontWeight: 400, color: '#45c46b' }}>seq</th>
							</tr>
						</thead>
						<tbody>
							{ids.map((g) => (
								<tr key={g.id.toString()} style={{ borderTop: '1px solid var(--sd-line)' }}>
									<td style={{ padding: '0.3rem 0', color: 'var(--sd-white)' }}>{g.id.toString()}</td>
									<td>{base62(g.id)}</td>
									<td>{g.ts.toString()}</td>
									<td>{g.machine}</td>
									<td>{g.seq}</td>
								</tr>
							))}
						</tbody>
					</table>
				)}
			</div>
			<div className="viz-foot">
				<div style={{ display: 'flex', gap: '1rem', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
					<span style={{ fontSize: '0.88rem' }}>
						IDs from the same millisecond differ only in the sequence. A later millisecond always gives a bigger number, so IDs sort by time.
					</span>
					<div className="row">
						<label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
							machine
							<select value={machine} onChange={(e) => setMachine(Number(e.target.value))}>
								{[1, 7, 42, 513, 1023].map((m) => (
									<option key={m} value={m}>
										{m}
									</option>
								))}
							</select>
						</label>
						<button onClick={() => gen(3)}>Generate 3 fast</button>
						<button className="primary" onClick={() => gen(1)}>
							Generate
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
