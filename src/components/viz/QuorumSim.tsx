import { useState } from 'react';

type Node = { up: boolean; ver: number };
type Last = { kind: 'write' | 'read'; ids: number[]; ok: boolean; ver?: number; stale?: boolean; text: string };

const pickRandom = (ids: number[], k: number) => {
	const a = [...ids];
	for (let i = a.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1));
		[a[i], a[j]] = [a[j], a[i]];
	}
	return a.slice(0, k).sort((x, y) => x - y);
};

export default function QuorumSim() {
	const [n, setN] = useState(5);
	const [w, setW] = useState(2);
	const [r, setR] = useState(2);
	const [nodes, setNodes] = useState<Node[]>(() => Array.from({ length: 5 }, () => ({ up: true, ver: 1 })));
	const [latest, setLatest] = useState(1);
	const [last, setLast] = useState<Last | null>(null);
	const [stats, setStats] = useState({ reads: 0, stale: 0 });

	const resize = (k: number) => {
		setN(k);
		setW((v) => Math.min(v, k));
		setR((v) => Math.min(v, k));
		setNodes(Array.from({ length: k }, () => ({ up: true, ver: 1 })));
		setLatest(1);
		setLast(null);
		setStats({ reads: 0, stale: 0 });
	};

	const alive = nodes.map((x, i) => (x.up ? i : -1)).filter((i) => i >= 0);

	const write = () => {
		if (alive.length < w) {
			setLast({ kind: 'write', ids: [], ok: false, text: `Write FAILED: only ${alive.length} replicas are up, but W = ${w} must confirm. The system chose consistency over availability.` });
			return;
		}
		const ids = pickRandom(alive, w);
		const ver = latest + 1;
		setLatest(ver);
		setNodes((ns) => ns.map((x, i) => (ids.includes(i) ? { ...x, ver } : x)));
		setLast({
			kind: 'write',
			ids,
			ok: true,
			ver,
			text: `Wrote v${ver}. ${w} replica${w > 1 ? 's' : ''} confirmed (${ids.map((i) => `#${i + 1}`).join(', ')}), so the client got "OK". The other replicas still hold older versions until background sync catches up.`,
		});
	};

	const read = () => {
		if (alive.length < r) {
			setLast({ kind: 'read', ids: [], ok: false, text: `Read FAILED: only ${alive.length} replicas are up, but R = ${r} must answer.` });
			return;
		}
		const ids = pickRandom(alive, r);
		const ver = Math.max(...ids.map((i) => nodes[i].ver));
		const stale = ver < latest;
		setStats((s) => ({ reads: s.reads + 1, stale: s.stale + (stale ? 1 : 0) }));
		setLast({
			kind: 'read',
			ids,
			ok: true,
			ver,
			stale,
			text: stale
				? `Asked ${ids.map((i) => `#${i + 1}`).join(', ')}. Newest version among them is v${ver}, but v${latest} was already confirmed. STALE READ: none of these replicas got the last write.`
				: `Asked ${ids.map((i) => `#${i + 1}`).join(', ')}. Took the newest version among the answers: v${ver}. Up to date.`,
		});
	};

	const sync = () => {
		setNodes((ns) => ns.map((x) => (x.up ? { ...x, ver: latest } : x)));
		setLast({ kind: 'write', ids: [], ok: true, text: `Background sync (anti-entropy) copied v${latest} to every replica that is up.` });
	};

	const toggle = (i: number) => {
		setNodes((ns) => ns.map((x, k) => (k === i ? { ...x, up: !x.up } : x)));
	};

	const strong = r + w > n;

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>Quorum reads and writes · N = {n}</span>
				<span>click a replica to kill / revive it</span>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: '1rem' }}>
				<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
					{nodes.map((x, i) => {
						const touched = last?.ids.includes(i);
						const border = !x.up
							? '#3d3d3d'
							: touched
								? last!.kind === 'write'
									? 'var(--sd-accent)'
									: last!.stale
										? 'var(--sd-red)'
										: 'var(--sd-green)'
								: 'var(--sd-line-strong)';
						return (
							<button
								key={i}
								onClick={() => toggle(i)}
								title={x.up ? 'Kill this replica' : 'Revive this replica'}
								style={{
									width: 76,
									padding: '0.6rem 0',
									display: 'grid',
									gap: 2,
									justifyItems: 'center',
									borderColor: border,
									borderWidth: touched ? 2 : 1,
									opacity: x.up ? 1 : 0.45,
									background: x.up ? 'var(--sd-bg)' : 'repeating-linear-gradient(135deg, #141414 0 6px, #0a0a0a 6px 12px)',
								}}
							>
								<span style={{ fontSize: 11, color: 'var(--sd-faint)' }}>replica #{i + 1}</span>
								<span style={{ fontFamily: 'var(--sl-font-mono)', fontSize: 17, color: x.up ? (x.ver === latest ? 'var(--sd-white)' : 'var(--sd-amber)') : 'var(--sd-faint)' }}>
									{x.up ? `v${x.ver}` : 'down'}
								</span>
							</button>
						);
					})}
				</div>
				<div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', fontSize: 13 }}>
					<label style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
						N
						<select value={n} onChange={(e) => resize(Number(e.target.value))}>
							<option value={3}>3</option>
							<option value={5}>5</option>
						</select>
					</label>
					<label style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
						W
						<input type="range" min={1} max={n} value={w} onChange={(e) => setW(Number(e.target.value))} />
						<span style={{ fontFamily: 'var(--sl-font-mono)', width: 12 }}>{w}</span>
					</label>
					<label style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
						R
						<input type="range" min={1} max={n} value={r} onChange={(e) => setR(Number(e.target.value))} />
						<span style={{ fontFamily: 'var(--sl-font-mono)', width: 12 }}>{r}</span>
					</label>
					<span style={{ fontFamily: 'var(--sl-font-mono)', color: strong ? 'var(--sd-green)' : 'var(--sd-amber)' }}>
						R + W = {r + w} {strong ? '>' : '≤'} N → {strong ? 'every read overlaps the last write' : 'stale reads possible'}
					</span>
				</div>
			</div>
			<div className="viz-foot">
				<div style={{ display: 'flex', gap: '1rem', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
					<div style={{ flex: '1 1 18rem', fontSize: '0.88rem' }}>
						{last ? (
							<span style={{ color: last.ok ? (last.stale ? 'var(--sd-red)' : 'var(--sd-text)') : 'var(--sd-red)' }}>{last.text}</span>
						) : (
							<span>Write a new version, then read it back. Try R = 2, W = 2 with N = 5 and read a few times. Then raise one of them until R + W &gt; N.</span>
						)}
						{stats.reads > 0 && (
							<div className="hint" style={{ marginTop: 4 }}>
								{stats.stale} stale out of {stats.reads} reads
							</div>
						)}
					</div>
					<div className="row" style={{ flexShrink: 0 }}>
						<button onClick={sync}>Sync replicas</button>
						<button onClick={read}>Read</button>
						<button className="primary" onClick={write}>
							Write
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
