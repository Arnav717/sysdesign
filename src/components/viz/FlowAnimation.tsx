import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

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
	accent: '#8ab4ff',
	green: '#7ee2a8',
	red: '#ff8a8a',
	amber: '#f5c26b',
	violet: '#c4a7ff',
};

const KIND_STROKE: Record<NonNullable<FlowNode['kind']>, string> = {
	client: '#8b919c',
	server: '#8ab4ff',
	db: '#f5c26b',
	cache: '#7ee2a8',
	queue: '#c4a7ff',
	lb: '#8ab4ff',
	cdn: '#7ee2a8',
	plain: '#5a606b',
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

const NODE_W = 120;
const NODE_H = 52;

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
	const edge = (n: FlowNode) => {
		const hw = (n.w ?? NODE_W) / 2 + 12;
		const hh = NODE_H / 2 + 12;
		return Math.min(ux === 0 ? Infinity : hw / Math.abs(ux), uy === 0 ? Infinity : hh / Math.abs(uy));
	};
	const ta = edge(a);
	const tb = edge(b);
	if (ta + tb >= len) return { x1: a.x, y1: a.y, x2: b.x, y2: b.y };
	return { x1: a.x + ux * ta, y1: a.y + uy * ta, x2: b.x - ux * tb, y2: b.y - uy * tb };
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
	const scenario = allScenarios[sIdx];
	const step = scenario.steps[i];
	const last = scenario.steps.length - 1;

	const byId = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);

	useEffect(() => {
		if (!playing) return;
		if (i >= last) {
			setPlaying(false);
			return;
		}
		const t = setTimeout(() => setI((v) => Math.min(v + 1, last)), speed);
		return () => clearTimeout(t);
	}, [playing, i, last, speed]);

	const pick = (k: number) => {
		setSIdx(k);
		setI(0);
		setPlaying(false);
	};

	const from = step?.from ? byId[step.from] : undefined;
	const to = step?.to ? byId[step.to] : undefined;
	const path = packetPath(from, to);
	const tone = TONE[step?.tone ?? 'accent'];

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>{title}</span>
				<span>step through</span>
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
				<svg viewBox={`0 0 ${width} ${height}`} width="100%" role="img" aria-label={title}>
					<defs>
						<marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
							<path d="M0,0 L10,5 L0,10 z" fill="#3a404a" />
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
								stroke={hot ? tone : '#2a2e35'}
								strokeWidth={hot ? 2 : 1.5}
								strokeDasharray={hot ? '0' : '4 4'}
								style={{ transition: 'stroke 0.3s' }}
							/>
						);
					})}
					{nodes.map((n) => {
						const w = n.w ?? NODE_W;
						const isActive = step?.active?.includes(n.id) || step?.from === n.id || step?.to === n.id;
						const badge = step?.badges?.[n.id];
						return (
							<g key={n.id} transform={`translate(${n.x - w / 2}, ${n.y - NODE_H / 2})`}>
								<rect
									width={w}
									height={NODE_H}
									rx={10}
									fill={isActive ? '#18202e' : '#14171c'}
									stroke={isActive ? KIND_STROKE[n.kind ?? 'plain'] : '#2a2e35'}
									strokeWidth={isActive ? 1.8 : 1}
									style={{ transition: 'all 0.3s' }}
								/>
								<text x={w / 2} y={n.sub ? 22 : 31} textAnchor="middle" fill="#e6e8ec" fontSize={13} fontWeight={600}>
									{n.label}
								</text>
								{n.sub && (
									<text x={w / 2} y={39} textAnchor="middle" fill="#8b919c" fontSize={10.5}>
										{n.sub}
									</text>
								)}
								<AnimatePresence>
									{badge && (
										<motion.g
											key={badge.text + i}
											initial={{ opacity: 0, y: 6 }}
											animate={{ opacity: 1, y: 0 }}
											exit={{ opacity: 0 }}
										>
											<rect
												x={w / 2 - 32}
												y={-14}
												width={64}
												height={20}
												rx={10}
												fill="#0b0c0e"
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
							{step.label && (
								<text y={-16} textAnchor="middle" fontSize={11} fontWeight={600} fill={tone}>
									{step.label}
								</text>
							)}
						</motion.g>
					)}
				</svg>
			</div>
			<div className="viz-foot">
				<div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', justifyContent: 'space-between' }}>
					<AnimatePresence mode="wait">
						<motion.div
							key={`${sIdx}-${i}`}
							initial={{ opacity: 0, y: 4 }}
							animate={{ opacity: 1, y: 0 }}
							exit={{ opacity: 0 }}
							transition={{ duration: 0.2 }}
							style={{ flex: 1 }}
						>
							<span style={{ color: tone, fontWeight: 600, marginRight: 8 }}>
								{i + 1}/{last + 1}
							</span>
							{step?.caption}
						</motion.div>
					</AnimatePresence>
					<div className="row" style={{ flexShrink: 0 }}>
						<button onClick={() => setI((v) => Math.max(0, v - 1))} disabled={i === 0} aria-label="Previous step">
							←
						</button>
						<button
							className="primary"
							onClick={() => {
								if (i >= last) setI(0);
								setPlaying((p) => !p);
							}}
						>
							{playing ? 'Pause' : i >= last ? 'Replay' : 'Play'}
						</button>
						<button onClick={() => setI((v) => Math.min(last, v + 1))} disabled={i === last} aria-label="Next step">
							→
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
