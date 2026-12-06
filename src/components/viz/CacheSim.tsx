import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

type Policy = 'LRU' | 'LFU' | 'FIFO';
type Frame = { slots: string[]; counts: Record<string, number>; hit: boolean; evicted?: string; note: string };

function simulate(policy: Policy, seq: string[], cap: number): Frame[] {
	let slots: string[] = []; // LRU: most-recent first. FIFO: oldest last. LFU: shown by count.
	const counts: Record<string, number> = {};
	const lastUsed: Record<string, number> = {};
	const frames: Frame[] = [];
	seq.forEach((key, t) => {
		const hit = slots.includes(key);
		let evicted: string | undefined;
		let note = '';
		if (hit) {
			counts[key] = (counts[key] ?? 0) + 1;
			lastUsed[key] = t;
			if (policy === 'LRU') {
				slots = [key, ...slots.filter((s) => s !== key)];
				note = `Hit. ${key} moves to the front (it is now the most recently used).`;
			} else if (policy === 'LFU') {
				note = `Hit. ${key}'s use count goes up to ${counts[key]}.`;
			} else {
				note = `Hit. FIFO does not care about use, so nothing moves.`;
			}
		} else {
			if (slots.length >= cap) {
				if (policy === 'LRU') {
					evicted = slots[slots.length - 1];
					note = `Miss. Cache is full, so we drop ${evicted}: it was used longest ago.`;
				} else if (policy === 'FIFO') {
					evicted = slots[slots.length - 1];
					note = `Miss. Cache is full, so we drop ${evicted}: it came in first.`;
				} else {
					const min = Math.min(...slots.map((s) => counts[s]));
					const tied = slots.filter((s) => counts[s] === min);
					evicted = tied.sort((a, b) => lastUsed[a] - lastUsed[b])[0];
					note = `Miss. Cache is full, so we drop ${evicted}: it was used the fewest times (${min}).`;
				}
				slots = slots.filter((s) => s !== evicted);
				delete counts[evicted!];
			} else {
				note = `Miss. There is a free slot, so ${key} is loaded from the database and stored.`;
			}
			counts[key] = 1;
			lastUsed[key] = t;
			slots = [key, ...slots];
		}
		const shown = policy === 'LFU' ? [...slots].sort((a, b) => counts[b] - counts[a] || lastUsed[b] - lastUsed[a]) : [...slots];
		frames.push({ slots: shown, counts: { ...counts }, hit, evicted, note });
	});
	return frames;
}

const PRESETS: Record<string, string> = {
	'Mixed': 'A B C A D A E B A C',
	'Hot key': 'A B A C A D A E A F',
	'Scan': 'A B C D E F A B C D',
	'Burst then repeat': 'X Y X Y A B C X Y X',
};

export default function CacheSim() {
	const [text, setText] = useState(PRESETS['Mixed']);
	const [cap, setCap] = useState(3);
	const [t, setT] = useState(-1);
	const [playing, setPlaying] = useState(false);

	const seq = useMemo(
		() => text.toUpperCase().split(/[\s,]+/).filter(Boolean).slice(0, 24),
		[text],
	);
	const policies: Policy[] = ['LRU', 'LFU', 'FIFO'];
	const runs = useMemo(() => Object.fromEntries(policies.map((p) => [p, simulate(p, seq, cap)])) as Record<Policy, Frame[]>, [seq, cap]);

	useEffect(() => setT(-1), [seq, cap]);
	useEffect(() => {
		if (!playing) return;
		if (t >= seq.length - 1) return setPlaying(false);
		const id = setTimeout(() => setT((v) => v + 1), 1100);
		return () => clearTimeout(id);
	}, [playing, t, seq.length]);

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>Eviction simulator: LRU vs LFU vs FIFO</span>
				<span>capacity {cap}</span>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: '1rem' }}>
				<div className="row">
					{Object.keys(PRESETS).map((k) => (
						<button key={k} className={PRESETS[k] === text ? 'primary' : ''} onClick={() => setText(PRESETS[k])}>
							{k}
						</button>
					))}
				</div>
				<div className="row">
					<label className="hint" htmlFor="seq">Requests</label>
					<input id="seq" type="text" value={text} onChange={(e) => setText(e.target.value)} style={{ flex: 1, minWidth: 200, fontFamily: 'var(--sl-font-mono)' }} />
					<label className="hint" htmlFor="cap">Slots</label>
					<input id="cap" type="range" min={2} max={5} value={cap} onChange={(e) => setCap(+e.target.value)} />
				</div>

				<div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', fontFamily: 'var(--sl-font-mono)' }}>
					{seq.map((k, idx) => {
						const f = idx <= t ? runs.LRU[idx] : null;
						return (
							<span
								key={idx}
								onClick={() => setT(idx)}
								style={{
									cursor: 'pointer',
									width: 28,
									height: 28,
									display: 'grid',
									placeItems: 'center',
									borderRadius: 6,
									fontSize: 13,
									border: `1px solid ${idx === t ? 'var(--sd-accent)' : 'var(--sd-line)'}`,
									background: idx === t ? 'var(--sl-color-accent-low)' : idx < t ? 'transparent' : 'var(--sd-panel-2)',
									color: idx < t ? 'var(--sd-dim)' : 'var(--sd-text)',
								}}
								title={f ? 'click to jump' : ''}
							>
								{k}
							</span>
						);
					})}
				</div>

				<div style={{ display: 'grid', gap: '0.75rem' }}>
					{policies.map((p) => {
						const run = runs[p];
						const f = t >= 0 ? run[t] : null;
						const hits = t >= 0 ? run.slice(0, t + 1).filter((x) => x.hit).length : 0;
						return (
							<div key={p} style={{ display: 'grid', gridTemplateColumns: '64px 1fr 90px', gap: '0.75rem', alignItems: 'center' }}>
								<strong style={{ color: '#f2f4f7', fontSize: 14 }}>{p}</strong>
								<div style={{ display: 'flex', gap: 6, minHeight: 44, alignItems: 'center' }}>
									<AnimatePresence mode="popLayout">
										{(f?.slots ?? []).map((s) => {
											const isCur = s === seq[t];
											const color = isCur ? (f!.hit ? 'var(--sd-green)' : 'var(--sd-accent)') : 'var(--sd-line)';
											return (
												<motion.div
													layout
													key={s}
													initial={{ opacity: 0, scale: 0.6 }}
													animate={{ opacity: 1, scale: 1 }}
													exit={{ opacity: 0, scale: 0.6, backgroundColor: '#3a1a1a' }}
													transition={{ duration: 0.3 }}
													style={{
														width: 44,
														height: 40,
														borderRadius: 8,
														border: `1.5px solid ${color}`,
														background: 'var(--sd-panel-2)',
														display: 'grid',
														placeItems: 'center',
														fontFamily: 'var(--sl-font-mono)',
														fontSize: 14,
														position: 'relative',
													}}
												>
													{s}
													{p === 'LFU' && (
														<span style={{ position: 'absolute', bottom: -2, right: 3, fontSize: 9, color: 'var(--sd-dim)' }}>
															×{f!.counts[s]}
														</span>
													)}
												</motion.div>
											);
										})}
									</AnimatePresence>
									{f?.evicted && (
										<span style={{ fontSize: 12, color: 'var(--sd-red)', marginLeft: 6 }}>evicted {f.evicted}</span>
									)}
								</div>
								<div style={{ textAlign: 'right', fontSize: 13 }}>
									<span style={{ color: 'var(--sd-green)' }}>{hits}</span>
									<span className="hint"> hits / {t + 1}</span>
								</div>
							</div>
						);
					})}
				</div>
				<div className="hint">
					LRU shows most recent first. LFU shows most used first (×n = uses). FIFO shows newest first.
				</div>
			</div>
			<div className="viz-foot">
				<div style={{ display: 'flex', gap: '1rem', justifyContent: 'space-between', alignItems: 'flex-start' }}>
					<div style={{ flex: 1, display: 'grid', gap: 4, fontSize: '0.88rem' }}>
						{t < 0 ? (
							<span>Press Step or Play. Each request goes to all three caches at once, so you can compare them.</span>
						) : (
							policies.map((p) => (
								<span key={p}>
									<strong style={{ color: runs[p][t].hit ? 'var(--sd-green)' : 'var(--sd-accent)' }}>{p}:</strong> {runs[p][t].note}
								</span>
							))
						)}
					</div>
					<div className="row" style={{ flexShrink: 0 }}>
						<button onClick={() => { setT(-1); setPlaying(false); }}>Reset</button>
						<button onClick={() => setT((v) => Math.min(seq.length - 1, v + 1))} disabled={t >= seq.length - 1}>
							Step
						</button>
						<button className="primary" onClick={() => { if (t >= seq.length - 1) setT(-1); setPlaying((p) => !p); }}>
							{playing ? 'Pause' : 'Play'}
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
