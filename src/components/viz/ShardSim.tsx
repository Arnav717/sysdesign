import { useMemo, useState } from 'react';

/** Send the same 2,000 orders to N shards under different partition keys and compare the load. */
const ORDERS = 2000;
type KeyId = 'user' | 'date' | 'country' | 'seller' | 'salted';

function hash(s: string) {
	let h = 0x811c9dc5;
	for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 0x01000193);
	h ^= h >>> 15;
	h = Math.imul(h, 0x2c1b3c6d);
	return (h ^ (h >>> 12)) >>> 0;
}

const KEYS: Record<KeyId, { label: string; mine: (n: number) => string; note: string }> = {
	user: { label: 'hash(user_id)', mine: () => '1 shard', note: 'Thousands of users spread out evenly, and one user’s orders stay together. The usual right answer for orders.' },
	date: { label: 'range(created_at)', mine: () => 'every shard with past data', note: 'All of today’s orders go to the newest shard while the others sit idle. Adding shards does not help.' },
	country: { label: 'country', mine: () => '1 shard', note: 'Few distinct values, and one of them is huge. The India shard melts, and you cannot split a single value any further.' },
	seller: { label: 'hash(seller_id), one seller goes viral', mine: () => 'all shards', note: 'The hash is fine, but one seller has 40% of the orders. Hashing spreads keys, not the traffic of a single key.' },
	salted: { label: 'hash(seller_id + 0..15)', mine: () => 'all shards', note: 'The viral seller is split into 16 sub-keys, so its writes spread out. The cost: reading that seller’s orders now means asking 16 sub-keys and merging.' },
};

function place(key: KeyId, k: number, n: number) {
	const user = `u${(k * 7919) % 1500}`;
	const seller = hash(`pick${k}`) % 100 < 40 ? 's-viral' : `s${hash(`s${k}`) % 400}`;
	if (key === 'user') return hash(user) % n;
	if (key === 'date') return n - 1;
	if (key === 'country') {
		const r = hash(`c${k}`) % 100;
		return hash(r < 70 ? 'India' : r < 82 ? 'US' : r < 90 ? 'Brazil' : r < 96 ? 'UK' : 'Japan') % n;
	}
	return hash(key === 'seller' ? seller : `${seller}#${hash(`salt${k}`) % 16}`) % n;
}

export default function ShardSim() {
	const [key, setKey] = useState<KeyId>('user');
	const [n, setN] = useState(6);
	const load = useMemo(() => {
		const out = Array(n).fill(0) as number[];
		for (let k = 0; k < ORDERS; k++) out[place(key, k, n)]++;
		return out;
	}, [key, n]);
	const ideal = ORDERS / n;
	const worst = Math.max(...load) / ideal;

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>Pick a partition key for an orders table</span>
				<span>{ORDERS.toLocaleString('en-US')} new orders, {n} shards</span>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: '1rem' }}>
				<div className="row">
					{(Object.keys(KEYS) as KeyId[]).map((k) => (
						<button key={k} className={k === key ? 'primary' : ''} onClick={() => setKey(k)}>{KEYS[k].label}</button>
					))}
				</div>
				<div style={{ display: 'grid', gap: 6 }}>
					{load.map((v, i) => {
						const r = v / ideal;
						return (
							<div key={i} className="kf-row">
								<span className="kf-p">S{i + 1}</span>
								<div style={{ background: 'var(--sd-bg)', borderRadius: 4, height: 16, overflow: 'hidden' }}>
									<div style={{ width: `${(v / ORDERS) * 100}%`, height: '100%', background: r > 1.8 ? 'var(--sd-red)' : 'var(--sd-accent)', transition: 'width 0.4s' }} />
								</div>
								<span>{Math.round((v / ORDERS) * 100)}%</span>
							</div>
						);
					})}
				</div>
				<label className="row" style={{ fontSize: 13 }}>
					Shards <input type="range" min={2} max={10} value={n} onChange={(e) => setN(+e.target.value)} /> <b>{n}</b>
				</label>
			</div>
			<div className="viz-foot" style={{ fontSize: '0.88rem' }}>
				<strong style={{ color: worst > 1.8 ? 'var(--sd-red)' : 'var(--sd-green)' }}>Busiest shard: {worst.toFixed(1)}× its fair share.</strong>{' '}
				“My orders” reads {KEYS[key].mine(n)}. {KEYS[key].note}
			</div>
		</div>
	);
}
