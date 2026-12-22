import { useEffect, useMemo, useRef, useState } from 'react';

type Algo = 'Round robin' | 'Random' | 'Two choices' | 'Least connections';
type Job = { arr: number; rem: number };
type Run = { servers: Job[][]; done: number[]; rr: number; seed: number };

const ALGOS: Algo[] = ['Round robin', 'Random', 'Two choices', 'Least connections'];
const NAMES = ['A', 'B', 'C'];
/** Each server works on this many requests at once; the rest wait in its queue. */
const WORKERS = 2;
const FAST = 3; // ticks per request
const SLOW = 10;
const TICK_MS = 50; // one tick shown as 50 ms
const MAX_BOXES = 14;

function rand(seed: number) {
	// mulberry32
	let t = (seed += 0x6d2b79f5);
	t = Math.imul(t ^ (t >>> 15), t | 1);
	t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
	return [((t ^ (t >>> 14)) >>> 0) / 4294967296, seed] as const;
}

const freshAll = () => Object.fromEntries(ALGOS.map((a) => [a, fresh()])) as Record<Algo, Run>;
const fresh = (): Run => ({ servers: [[], [], []], done: [], rr: 0, seed: 7 });

function step(run: Run, algo: Algo, t: number, arrivals: number, slow: boolean): Run {
	const servers = run.servers.map((jobs) => jobs.map((j) => ({ ...j })));
	const done = [...run.done];
	let { rr, seed } = run;
	// 1. Work: the first WORKERS jobs on each server make progress.
	servers.forEach((jobs, s) => {
		for (let k = 0; k < Math.min(WORKERS, jobs.length); k++) jobs[k].rem -= 1;
		const finished = jobs.filter((j, k) => k < WORKERS && j.rem <= 0);
		finished.forEach((j) => done.push(t - j.arr));
		servers[s] = jobs.filter((j) => !finished.includes(j));
	});
	// 2. New requests arrive and the balancer picks a server for each.
	for (let a = 0; a < arrivals; a++) {
		let pick = 0;
		if (algo === 'Round robin') {
			pick = rr % 3;
			rr++;
		} else if (algo === 'Random') {
			const [r, next] = rand(seed);
			seed = next;
			pick = Math.floor(r * 3);
		} else if (algo === 'Two choices') {
			// Look at two different random servers and take the shorter queue.
			const [r1, s1] = rand(seed);
			const [r2, s2] = rand(s1);
			seed = s2;
			const a1 = Math.floor(r1 * 3);
			const a2 = (a1 + 1 + Math.floor(r2 * 2)) % 3;
			pick = servers[a2].length < servers[a1].length ? a2 : a1;
		} else {
			const min = Math.min(...servers.map((j) => j.length));
			// tie-break by rotating, so equal servers share the load
			for (let k = 0; k < 3; k++) {
				const s = (rr + k) % 3;
				if (servers[s].length === min) {
					pick = s;
					break;
				}
			}
			rr++;
		}
		servers[pick].push({ arr: t, rem: slow && pick === 2 ? SLOW : FAST });
	}
	return { servers, done: done.slice(-40), rr, seed };
}

export default function LoadBalancerSim() {
	const [slow, setSlow] = useState(true);
	const [busy, setBusy] = useState(false);
	const [playing, setPlaying] = useState(false);
	const [t, setT] = useState(0);
	const [runs, setRuns] = useState<Record<Algo, Run>>(freshAll);
	const cfg = useRef({ slow, busy });
	cfg.current = { slow, busy };

	const reset = () => {
		setPlaying(false);
		setT(0);
		setRuns(freshAll());
	};

	useEffect(() => {
		if (!playing) return;
		const id = setInterval(() => {
			setT((tt) => {
				const next = tt + 1;
				// Same arrivals for every algorithm. Normal: 1,1,2 per tick (1.33 avg). High: 2,2,1 (1.67 avg).
				const third = next % 3 === 0;
				const arrivals = cfg.current.busy ? (third ? 1 : 2) : third ? 2 : 1;
				setRuns((r) => {
					const out = {} as Record<Algo, Run>;
					for (const a of ALGOS) out[a] = step(r[a], a, next, arrivals, cfg.current.slow);
					return out;
				});
				return next;
			});
		}, 220);
		return () => clearInterval(id);
	}, [playing]);

	const stats = useMemo(
		() =>
			Object.fromEntries(
				ALGOS.map((a) => {
					const d = runs[a].done;
					const avg = d.length ? (d.reduce((x, y) => x + y, 0) / d.length) * TICK_MS : 0;
					const waiting = runs[a].servers.reduce((n, s) => n + Math.max(0, s.length - WORKERS), 0);
					return [a, { avg, waiting }];
				}),
			) as Record<Algo, { avg: number; waiting: number }>,
		[runs],
	);
	const best = t > 0 ? ALGOS.reduce((b, a) => (stats[a].avg < stats[b].avg ? a : b)) : null;

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>Load balancer · same traffic, four algorithms</span>
				<span>{t === 0 ? 'press Play' : `${(t * TICK_MS) / 1000}s simulated`}</span>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: '1rem' }}>
				{ALGOS.map((a) => (
					<div key={a} className="lb-row">
						<div className="lb-name">{a}</div>
						<div className="lb-bars">
							{runs[a].servers.map((jobs, s) => {
								const isSlow = slow && s === 2;
								return (
									<div key={s} style={{ display: 'flex', alignItems: 'center', gap: 6, minHeight: 16 }}>
										<span style={{ width: 54, fontSize: 11, fontFamily: 'var(--sl-font-mono)', color: isSlow ? 'var(--sd-amber)' : 'var(--sd-faint)' }}>
											{NAMES[s]}
											{isSlow ? ' slow' : ''}
										</span>
										<div style={{ display: 'flex', gap: 2 }}>
											{jobs.slice(0, MAX_BOXES).map((_, k) => (
												<span
													key={k}
													style={{
														width: 10,
														height: 12,
														borderRadius: 2,
														background: k < WORKERS ? 'var(--sd-white)' : 'transparent',
														border: `1px solid ${k < WORKERS ? 'var(--sd-white)' : '#4d4d4d'}`,
													}}
												/>
											))}
											{jobs.length > MAX_BOXES && (
												<span style={{ fontSize: 11, color: 'var(--sd-red)', marginLeft: 4 }}>+{jobs.length - MAX_BOXES}</span>
											)}
										</div>
									</div>
								);
							})}
						</div>
						<div className="lb-stat">
							<div
								style={{
									fontFamily: 'var(--sl-font-mono)',
									fontSize: 15,
									color: best === a ? 'var(--sd-green)' : stats[a].avg > 400 ? 'var(--sd-red)' : 'var(--sd-white)',
								}}
							>
								{t === 0 ? '–' : `${Math.round(stats[a].avg)} ms`}
							</div>
							<div className="hint">avg response</div>
						</div>
					</div>
				))}
				<div className="hint">
					Filled box = being worked on (each server handles {WORKERS} at once). Outlined box = waiting in that server's queue. A
					normal request takes {FAST * TICK_MS} ms of work; on the slow server it takes {SLOW * TICK_MS} ms.
				</div>
			</div>
			<div className="viz-foot">
				<div style={{ display: 'flex', gap: '1rem', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
					<div className="row">
						<button className={slow ? 'primary' : ''} onClick={() => setSlow((v) => !v)}>
							Server C slow: {slow ? 'on' : 'off'}
						</button>
						<button className={busy ? 'primary' : ''} onClick={() => setBusy((v) => !v)}>
							Traffic: {busy ? 'high' : 'normal'}
						</button>
					</div>
					<div className="row">
						<button onClick={reset}>Reset</button>
						<button className="primary" onClick={() => setPlaying((p) => !p)}>
							{playing ? 'Pause' : 'Play'}
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
