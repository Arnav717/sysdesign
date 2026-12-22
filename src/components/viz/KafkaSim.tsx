import { useEffect, useState } from 'react';

/** One topic, one consumer group. Change partitions and consumers and watch the lag. */
const PRODUCED = 6; // messages per tick, whole topic
const CAPACITY = 2; // messages per tick, per consumer

type Run = { lag: number[]; tick: number; credit: number[] };
const fresh = (p: number): Run => ({ lag: Array(p).fill(0), tick: 0, credit: Array(p).fill(0) });

export default function KafkaSim() {
	const [parts, setParts] = useState(4);
	const [cons, setCons] = useState(2);
	const [hot, setHot] = useState(false);
	const [playing, setPlaying] = useState(false);
	const [run, setRun] = useState<Run>(() => fresh(4));

	const ownerOf = (p: number) => p % cons;
	const rate = (p: number) => (hot ? (p === 0 ? PRODUCED * 0.5 : 0) + (PRODUCED * 0.5) / parts : PRODUCED / parts);

	useEffect(() => {
		if (!playing) return;
		const id = setInterval(() => {
			setRun((r) => {
				const credit = r.credit.map((c, p) => c + rate(p));
				const lag = r.lag.map((l, p) => l + Math.floor(credit[p] + 1e-9));
				const rest = credit.map((c) => c - Math.floor(c + 1e-9));
				// Each consumer takes messages from its own partitions only, fullest first.
				for (let c = 0; c < cons; c++) {
					const mine = lag.map((_, p) => p).filter((p) => ownerOf(p) === c);
					for (let k = 0; k < CAPACITY; k++) {
						const p = mine.sort((a, b) => lag[b] - lag[a])[0];
						if (p !== undefined && lag[p] > 0) lag[p]--;
					}
				}
				return { lag, credit: rest, tick: r.tick + 1 };
			});
		}, 350);
		return () => clearInterval(id);
	}, [playing, parts, cons, hot]);

	const changeParts = (p: number) => { setParts(p); setRun(fresh(p)); };
	const total = run.lag.reduce((a, b) => a + b, 0);
	const idle = Math.max(0, cons - parts);
	const overloaded = Array.from({ length: Math.min(cons, parts) }, (_, c) => c).filter(
		(c) => Array.from({ length: parts }, (_, p) => p).filter((p) => ownerOf(p) === c).reduce((sum, p) => sum + rate(p), 0) > CAPACITY + 1e-9,
	);

	let note: string;
	if (hot && overloaded.includes(0)) note = 'Half of all messages share one key, so they all land in P0. Only one consumer may read P0, so adding consumers does not help. Pick a finer key, or make that consumer faster.';
	else if (overloaded.length && cons >= parts) note = 'Every partition already has its own consumer and it is still not enough. You need more partitions before more consumers can help.';
	else if (overloaded.length) note = `${overloaded.map((c) => `C${c + 1}`).join(', ')} ${overloaded.length > 1 ? 'get' : 'gets'} more than ${CAPACITY} messages per tick, so lag grows. Add consumers.`;
	else if (idle) note = `Keeping up, but ${idle} consumer${idle > 1 ? 's sit' : ' sits'} idle: a partition is read by only one consumer in the group.`;
	else if (total > parts) note = 'Catching up. Each consumer has spare capacity now, so the old lag drains.';
	else note = 'Keeping up. Each consumer gets no more than it can handle, so lag stays near zero.';

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>Kafka: partitions, consumers and lag</span>
				<span>{PRODUCED} messages in per tick · each consumer handles {CAPACITY}</span>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: '1rem' }}>
				<div style={{ display: 'grid', gap: 6 }}>
					{run.lag.map((l, p) => (
						<div key={p} className="kf-row">
							<span className="kf-p">P{p}</span>
							<div className="kf-bar">
								{Array.from({ length: Math.min(l, 24) }, (_, k) => <i key={k} style={{ background: overloaded.includes(ownerOf(p)) ? 'var(--sd-red)' : 'var(--sd-accent)' }} />)}
								{l > 24 && <span style={{ color: 'var(--sd-red)' }}>+{l - 24}</span>}
							</div>
							<span style={{ color: 'var(--sd-text)' }}>→ C{ownerOf(p) + 1}</span>
						</div>
					))}
				</div>
				<div className="hint">One block = one waiting message. → shows which consumer reads the partition; red means that consumer gets more than it can handle.</div>
				{idle > 0 && (
					<div className="hint">Idle: {Array.from({ length: idle }, (_, k) => `C${parts + k + 1}`).join(', ')}</div>
				)}
				<div className="row" style={{ gap: '0.75rem 1.25rem', fontSize: 13 }}>
					<label className="row">Partitions <input type="range" min={1} max={8} value={parts} onChange={(e) => changeParts(+e.target.value)} /> <b>{parts}</b></label>
					<label className="row">Consumers <input type="range" min={1} max={8} value={cons} onChange={(e) => setCons(+e.target.value)} /> <b>{cons}</b></label>
					<button className={hot ? 'primary' : ''} onClick={() => setHot((h) => !h)}>Hot key: {hot ? 'on' : 'off'}</button>
				</div>
			</div>
			<div className="viz-foot">
				<div className="flow-main">
					<span className="flow-caption" style={{ fontSize: '0.88rem' }}>
						<strong style={{ color: overloaded.length ? 'var(--sd-red)' : 'var(--sd-green)' }}>Lag {total}.</strong> {note}
					</span>
					<div className="row flow-controls">
						<button onClick={() => { setPlaying(false); setRun(fresh(parts)); }}>Reset</button>
						<button className="primary" onClick={() => setPlaying((p) => !p)}>{playing ? 'Pause' : 'Play'}</button>
					</div>
				</div>
			</div>
		</div>
	);
}
