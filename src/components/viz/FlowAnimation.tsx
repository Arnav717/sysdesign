import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';

export type FlowNode = {
	id: string;
	label: string;
	sub?: string;
	x: number;
	y: number;
	kind?: 'client' | 'server' | 'db' | 'cache' | 'queue' | 'lb' | 'cdn' | 'plain';
	w?: number;
};

export type FlowStep = {
	caption: string;
	/** Packet travels from -> to. */
	from?: string;
	to?: string;
	/** Small text riding on the packet. */
	label?: string;
	tone?: Tone;
	/** Node ids to highlight on this step. */
	active?: string[];
	/** Text badges on nodes, e.g. { cache: 'MISS' }. */
	badges?: Record<string, { text: string; tone?: Tone }>;
};

export type Scenario = { name: string; steps: FlowStep[] };

type Tone = 'accent' | 'green' | 'red' | 'amber' | 'violet';

const TONE: Record<Tone, string> = {
	accent: '#52a8ff',
	green: '#45c46b',
	red: '#ff6166',
	amber: '#f5a524',
	violet: '#a78bfa',
};

const KIND_STROKE: Record<NonNullable<FlowNode['kind']>, string> = {
	client: '#8f8f8f',
	server: '#52a8ff',
	db: '#f5a524',
	cache: '#45c46b',
	queue: '#a78bfa',
	lb: '#52a8ff',
	cdn: '#45c46b',
	plain: '#666666',
};

type Props = {
	title: string;
	nodes: FlowNode[];
	edges?: [string, string][];
	steps?: FlowStep[];
	scenarios?: Scenario[];
	width?: number;
	height?: number;
	/** ms per step while playing */
	speed?: number;
};

/** Small line icons, drawn in a 14×14 box. */
function KindIcon({ kind, color }: { kind: NonNullable<FlowNode['kind']>; color: string }) {
	const p = { fill: 'none', stroke: color, strokeWidth: 1.3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
	switch (kind) {
		case 'client':
			return (<g {...p}><rect x={2} y={2.5} width={10} height={7} rx={1} /><path d="M0.5 11.5h13" /></g>);
		case 'server':
			return (<g {...p}><rect x={2} y={1.5} width={10} height={4.5} rx={1} /><rect x={2} y={8} width={10} height={4.5} rx={1} /><path d="M4.5 3.75h.01M4.5 10.25h.01" /></g>);
		case 'db':
			return (<g {...p}><ellipse cx={7} cy={3} rx={5} ry={1.8} /><path d="M2 3v8c0 1 2.2 1.8 5 1.8s5-.8 5-1.8V3M2 7c0 1 2.2 1.8 5 1.8S12 8 12 7" /></g>);
		case 'cache':
			return (<g {...p}><path d="M8 1L3 8h4l-1 5 5-7H7l1-5z" /></g>);
		case 'queue':
			return (<g {...p}><rect x={1.5} y={4} width={3} height={6} rx={0.6} /><rect x={5.5} y={4} width={3} height={6} rx={0.6} /><rect x={9.5} y={4} width={3} height={6} rx={0.6} /></g>);
		case 'lb':
			return (<g {...p}><path d="M1.5 7h4M5.5 7l6-4.5M5.5 7h6M5.5 7l6 4.5" /></g>);
		case 'cdn':
			return (<g {...p}><circle cx={7} cy={7} r={5.5} /><path d="M1.5 7h11M7 1.5c2 2 2 9 0 11M7 1.5c-2 2-2 9 0 11" /></g>);
		default:
			return (<g {...p}><rect x={2} y={2} width={10} height={10} rx={2} /></g>);
	}
}

const SPEEDS = [0.5, 1, 2];

const NODE_W = 120;
const NODE_H = 52;
/** Box width: as given, or wide enough that a long name clears the icon. */
const nodeW = (n: FlowNode) => n.w ?? Math.max(NODE_W, n.label.length * 7 + 44);
/** Badge pill width: fits the text (bold 10.5px, about 7.2px a letter) with a sensible minimum. */
const badgeW = (text: string) => Math.max(64, text.length * 7.2 + 18);

/** Start/end the packet just outside each node's box so it never covers a label. */
function packetPath(a?: FlowNode, b?: FlowNode) {
	if (!a || !b) return null;
	if (a.id === b.id) {
		// "work happens inside this node": hop just above it
		return { x1: a.x, y1: a.y - NODE_H / 2 - 4, x2: a.x, y2: a.y - NODE_H / 2 - 16 };
	}
	const dx = b.x - a.x;
	const dy = b.y - a.y;
	const len = Math.hypot(dx, dy) || 1;
	const ux = dx / len;
	const uy = dy / len;
	const edge = (n: FlowNode, gap = 12) => {
		const hw = nodeW(n) / 2 + gap;
		const hh = NODE_H / 2 + gap;
		return Math.min(ux === 0 ? Infinity : hw / Math.abs(ux), uy === 0 ? Infinity : hh / Math.abs(uy));
	};
	const ta = edge(a);
	const tb = edge(b);
	if (ta + tb >= len) {
		// Boxes too close for a trip: show the packet in the middle of the gap.
		const mid = (edge(a, 0) + len - edge(b, 0)) / 2;
		return { x1: a.x + ux * mid, y1: a.y + uy * mid, x2: a.x + ux * mid, y2: a.y + uy * mid };
	}
	return { x1: a.x + ux * ta, y1: a.y + uy * ta, x2: b.x - ux * tb, y2: b.y - uy * tb };
}

type Rect = { l: number; r: number; t: number; b: number };
const overlap = (a: Rect, b: Rect) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));

/**
 * Where the step label rests: near the middle of the arrow, at the first spot that
 * covers no box or badge. If every spot is taken, the least covered one wins.
 */
function labelSpot(p: { x1: number; y1: number; x2: number; y2: number }, w: number, taken: Rect[]) {
	const level = Math.abs(p.y2 - p.y1) <= 24;
	const lifts = level ? [-18, 18, -38, 38, -58] : [0, -20, 20, -38, 38];
	let best = { x: 0, y: 0 };
	let least = Infinity;
	for (const lift of lifts) {
		for (const t of [0.5, 0.4, 0.6, 0.3, 0.7, 0.2, 0.8]) {
			const x = p.x1 + (p.x2 - p.x1) * t;
			const y = p.y1 + (p.y2 - p.y1) * t + lift;
			const me = { l: x - w / 2, r: x + w / 2, t: y - 9, b: y + 9 };
			const covered = taken.reduce((sum, r) => sum + overlap(me, r), 0);
			if (covered < least) { least = covered; best = { x, y }; }
			if (covered === 0) return best;
		}
	}
	return best;
}

export default function FlowAnimation({
	title,
	nodes,
	edges = [],
	steps,
	scenarios,
	width = 680,
	height = 260,
	speed = 2200,
}: Props) {
	const allScenarios: Scenario[] = scenarios ?? [{ name: 'default', steps: steps ?? [] }];
	const [sIdx, setSIdx] = useState(0);
	const [i, setI] = useState(0);
	const [playing, setPlaying] = useState(false);
	const [rate, setRate] = useState(1);
	const frame = useRef<HTMLDivElement>(null);
	const scenario = allScenarios[sIdx];
	const step = scenario.steps[i];
	const last = scenario.steps.length - 1;

	const byId = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);
	// Crop the canvas to the nodes (plus room for badges and packet labels) so the
	// diagram fills narrow screens instead of shrinking empty margins with it.
	const box = useMemo(() => {
		if (!nodes.length) return { x: 0, y: 0, w: width, h: height };
		const xs = nodes.flatMap((n) => [n.x - nodeW(n) / 2, n.x + nodeW(n) / 2]);
		const ys = nodes.flatMap((n) => [n.y - NODE_H / 2, n.y + NODE_H / 2]);
		const x = Math.max(0, Math.min(...xs) - 16);
		const y = Math.max(0, Math.min(...ys) - 44);
		const x2 = Math.min(width, Math.max(...xs) + 16);
		const y2 = Math.min(height, Math.max(...ys) + 20);
		return { x, y, w: x2 - x, h: y2 - y };
	}, [nodes, width, height]);

	useEffect(() => {
		if (!playing) return;
		if (i >= last) {
			setPlaying(false);
			return;
		}
		const t = setTimeout(() => setI((v) => Math.min(v + 1, last)), speed / rate);
		return () => clearTimeout(t);
	}, [playing, i, last, speed, rate]);

	const prev = () => { setPlaying(false); setI((v) => Math.max(0, v - 1)); };
	const next = () => { setPlaying(false); setI((v) => Math.min(last, v + 1)); };
	const toggle = () => {
		if (i >= last) setI(0);
		setPlaying((p) => !p);
	};
	const fullscreen = () => {
		const el = frame.current;
		if (!el) return;
		if (document.fullscreenElement) document.exitFullscreen();
		else el.requestFullscreen?.();
	};
	const onKey = (e: React.KeyboardEvent) => {
		if ((e.target as HTMLElement).tagName === 'BUTTON' && e.key === ' ') return;
		if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
		else if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); }
		else if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); }
	};

	const pick = (k: number) => {
		setSIdx(k);
		setI(0);
		setPlaying(false);
	};

	const from = step?.from ? byId[step.from] : undefined;
	const to = step?.to ? byId[step.to] : undefined;
	const path = packetPath(from, to);
	const tone = TONE[step?.tone ?? 'accent'];
	const labelW = (step?.label?.length ?? 0) * 6.3 + 12;
	const spot = path && (from === to ? { x: path.x2, y: path.y2 - 20 } : labelSpot(path, labelW, [{ l: path.x2 - 9, r: path.x2 + 9, t: path.y2 - 9, b: path.y2 + 9 }, ...nodes.flatMap((n) => {
		const hw = nodeW(n) / 2;
		const badge = step?.badges?.[n.id];
		const bw = badge ? badgeW(badge.text) / 2 : 0;
		const boxes = [{ l: n.x - hw, r: n.x + hw, t: n.y - NODE_H / 2, b: n.y + NODE_H / 2 }];
		if (badge) boxes.push({ l: n.x - bw, r: n.x + bw, t: n.y - NODE_H / 2 - 16, b: n.y - NODE_H / 2 + 8 });
		return boxes;
	})]));

	return (
		<MotionConfig reducedMotion="user">
		<div className="viz flow not-content" ref={frame} tabIndex={0} onKeyDown={onKey} aria-label={`${title}. Use left and right arrow keys to step.`}>
			<div className="viz-head">
				<span>{title}</span>
				<span className="kbd-hint">← → to step · space to play</span>
			</div>
			{allScenarios.length > 1 && (
				<div className="row" style={{ padding: '0.75rem 1rem 0', gap: '0.4rem' }}>
					{allScenarios.map((s, k) => (
						<button key={s.name} className={k === sIdx ? 'primary' : ''} onClick={() => pick(k)}>
							{s.name}
						</button>
					))}
				</div>
			)}
			<div className="viz-body">
				<svg
					viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
					width="100%"
					style={{ display: 'block', maxWidth: box.w, margin: '0 auto', overflow: 'visible' }}
					role="img"
					aria-label={title}
				>
					<defs>
						<marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
							<path d="M0,0 L10,5 L0,10 z" fill="#3d3d3d" />
						</marker>
					</defs>
					{edges.map(([a, b]) => {
						const A = byId[a];
						const B = byId[b];
						if (!A || !B) return null;
						const hot =
							(step?.from === a && step?.to === b) || (step?.from === b && step?.to === a);
						return (
							<line
								key={a + b}
								x1={A.x}
								y1={A.y}
								x2={B.x}
								y2={B.y}
								stroke={hot ? tone : '#2e2e2e'}
								strokeWidth={hot ? 2 : 1.5}
								strokeDasharray={hot ? '0' : '4 4'}
								style={{ transition: 'stroke 0.3s' }}
							/>
						);
					})}
					{nodes.map((n) => {
						const w = nodeW(n);
						const isActive = step?.active?.includes(n.id) || step?.from === n.id || step?.to === n.id;
						const badge = step?.badges?.[n.id];
						return (
							<g key={n.id} className="flow-node" transform={`translate(${n.x - w / 2}, ${n.y - NODE_H / 2})`}>
								<rect
									width={w}
									height={NODE_H}
									rx={10}
									fill={isActive ? '#0f1b2d' : '#141414'}
									stroke={isActive ? KIND_STROKE[n.kind ?? 'plain'] : '#2e2e2e'}
									strokeWidth={isActive ? 1.8 : 1}
									style={{ transition: 'all 0.3s' }}
								/>
								<g transform={`translate(10, ${NODE_H / 2 - 7})`}>
									<KindIcon kind={n.kind ?? 'plain'} color={isActive ? KIND_STROKE[n.kind ?? 'plain'] : '#737373'} />
								</g>
								<text x={w / 2 + 8} y={n.sub ? 22 : 31} textAnchor="middle" fill="#ededed" fontSize={13} fontWeight={600}>
									{n.label}
								</text>
								{n.sub && (
									<text x={w / 2 + 8} y={39} textAnchor="middle" fill="#8f8f8f" fontSize={10.5}>
										{n.sub}
									</text>
								)}
								<AnimatePresence>
									{badge && (
										<motion.g
											className="flow-badge"
											key={badge.text + i}
											initial={{ opacity: 0, y: 6 }}
											animate={{ opacity: 1, y: 0 }}
											exit={{ opacity: 0 }}
										>
											<rect
												x={w / 2 - badgeW(badge.text) / 2}
												y={-14}
												width={badgeW(badge.text)}
												height={20}
												rx={10}
												fill="#0a0a0a"
												stroke={TONE[badge.tone ?? 'accent']}
											/>
											<text x={w / 2} y={0} textAnchor="middle" fontSize={10.5} fontWeight={700} fill={TONE[badge.tone ?? 'accent']}>
												{badge.text}
											</text>
										</motion.g>
									)}
								</AnimatePresence>
							</g>
						);
					})}
					{path && (
						<motion.g
							key={`${sIdx}-${i}`}
							initial={{ x: path.x1, y: path.y1, opacity: 0 }}
							animate={{ x: path.x2, y: path.y2, opacity: [0, 1, 1, 1] }}
							transition={{ duration: 1.1, ease: 'easeInOut' }}
						>
							<circle r={7} fill={tone} />
							<circle r={13} fill={tone} opacity={0.18} />
						</motion.g>
					)}
					{spot && step.label && (
						<motion.g key={`l-${sIdx}-${i}`} className="flow-label" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
							<rect x={spot.x - labelW / 2} y={spot.y - 9} width={labelW} height={18} rx={5} fill="#111" />
							<text x={spot.x} y={spot.y + 4} textAnchor="middle" fontSize={11} fontWeight={600} fill={tone}>
								{step.label}
							</text>
						</motion.g>
					)}
				</svg>
			</div>
			<div className="viz-foot">
				<div className="flow-main" aria-live={playing ? 'off' : 'polite'}>
					<AnimatePresence mode="wait">
						<motion.div
							key={`${sIdx}-${i}`}
							initial={{ opacity: 0, y: 4 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.2 }}
							className="flow-caption"
						>
							<span style={{ color: tone, fontWeight: 600, marginRight: 8 }}>
								{i + 1}/{last + 1}
							</span>
							{step?.caption}
						</motion.div>
					</AnimatePresence>
					<div className="row flow-controls">
						<button onClick={prev} disabled={i === 0} aria-label="Previous step">
							←
						</button>
						<button className="primary" onClick={toggle} style={{ minWidth: 64 }}>
							{playing ? 'Pause' : i >= last ? 'Replay' : 'Play'}
						</button>
						<button onClick={next} disabled={i === last} aria-label="Next step">
							→
						</button>
					</div>
				</div>
				<div className="flow-bar">
					<div className="flow-steps" role="tablist" aria-label="Steps">
						{scenario.steps.map((_, k) => (
							<button
								key={k}
								role="tab"
								aria-selected={k === i}
								aria-label={`Step ${k + 1}`}
								className={k <= i ? 'on' : ''}
								onClick={() => { setPlaying(false); setI(k); }}
							/>
						))}
					</div>
					<button className="flow-ghost" onClick={() => setRate((r) => SPEEDS[(SPEEDS.indexOf(r) + 1) % SPEEDS.length])} aria-label="Playback speed">
						{rate}×
					</button>
					<button className="flow-ghost" onClick={fullscreen} aria-label="Fullscreen">
						⛶
					</button>
				</div>
			</div>
		</div>
		</MotionConfig>
	);
}
