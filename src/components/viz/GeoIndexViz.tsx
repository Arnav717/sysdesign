import { useMemo, useState } from 'react';

type P = { x: number; y: number };
type Box = { x: number; y: number; s: number; pts: P[]; kids?: Box[] };

const SIZE = 320;
const R = 34; // search radius in px
const CAP = 4; // quadtree leaf capacity

/** Deterministic points: a dense "city centre" plus sparse suburbs. */
function makePoints(): P[] {
	let seed = 11;
	const rnd = () => {
		seed = (seed * 1103515245 + 12345) & 0x7fffffff;
		return seed / 0x7fffffff;
	};
	const pts: P[] = [];
	for (let i = 0; i < 70; i++) {
		const a = rnd() * Math.PI * 2;
		const d = Math.pow(rnd(), 1.8) * 70;
		pts.push({ x: 120 + Math.cos(a) * d, y: 130 + Math.sin(a) * d });
	}
	for (let i = 0; i < 30; i++) pts.push({ x: 8 + rnd() * (SIZE - 16), y: 8 + rnd() * (SIZE - 16) });
	return pts;
}

function build(b: Box, depth: number): Box {
	if (b.pts.length <= CAP || depth >= 6) return b;
	const h = b.s / 2;
	const kids = [0, 1, 2, 3].map((k) => {
		const x = b.x + (k % 2) * h;
		const y = b.y + Math.floor(k / 2) * h;
		return build({ x, y, s: h, pts: b.pts.filter((p) => p.x >= x && p.x < x + h && p.y >= y && p.y < y + h) }, depth + 1);
	});
	return { ...b, kids };
}

function leaves(b: Box): Box[] {
	return b.kids ? b.kids.flatMap(leaves) : [b];
}

const intersects = (b: Box, c: P) => {
	const dx = Math.max(b.x - c.x, 0, c.x - (b.x + b.s));
	const dy = Math.max(b.y - c.y, 0, c.y - (b.y + b.s));
	return dx * dx + dy * dy <= R * R;
};

export default function GeoIndexViz() {
	const pts = useMemo(makePoints, []);
	const tree = useMemo(() => build({ x: 0, y: 0, s: SIZE, pts }, 0), [pts]);
	const [mode, setMode] = useState<'grid' | 'quadtree'>('grid');
	const [level, setLevel] = useState(3);
	const [c, setC] = useState<P>({ x: 128, y: 140 });

	const inRange = (p: P) => (p.x - c.x) ** 2 + (p.y - c.y) ** 2 <= R * R;
	const found = pts.filter(inRange).length;

	// Geohash-style grid: 2^level cells per side; search own cell + 8 neighbours.
	const n = 2 ** level;
	const cell = SIZE / n;
	const cx = Math.floor(c.x / cell);
	const cy = Math.floor(c.y / cell);
	const gridCells: { i: number; j: number }[] = [];
	for (let i = cx - 1; i <= cx + 1; i++) for (let j = cy - 1; j <= cy + 1; j++) if (i >= 0 && j >= 0 && i < n && j < n) gridCells.push({ i, j });
	const gridCandidates = pts.filter((p) => gridCells.some(({ i, j }) => Math.floor(p.x / cell) === i && Math.floor(p.y / cell) === j));
	const gridMisses = pts.filter(inRange).filter((p) => !gridCandidates.includes(p)).length;

	const allLeaves = leaves(tree);
	const hitLeaves = allLeaves.filter((b) => intersects(b, c));
	const qtCandidates = hitLeaves.reduce((k, b) => k + b.pts.length, 0);

	const candidates = mode === 'grid' ? gridCandidates.length : qtCandidates;

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>Finding restaurants near you · {pts.length} places</span>
				<span>click the map to move</span>
			</div>
			<div className="row" style={{ padding: '0.75rem 1rem 0', gap: '0.4rem' }}>
				<button className={mode === 'grid' ? 'primary' : ''} onClick={() => setMode('grid')}>
					Geohash grid
				</button>
				<button className={mode === 'quadtree' ? 'primary' : ''} onClick={() => setMode('quadtree')}>
					Quadtree
				</button>
				{mode === 'grid' && (
					<label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, marginLeft: 8 }}>
						precision
						<input type="range" min={1} max={5} value={level} onChange={(e) => setLevel(Number(e.target.value))} />
						<span style={{ fontFamily: 'var(--sl-font-mono)' }}>
							{n}×{n}
						</span>
					</label>
				)}
			</div>
			<div className="viz-body" style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
				<svg
					viewBox={`0 0 ${SIZE} ${SIZE}`}
					style={{ width: '100%', maxWidth: SIZE, background: 'var(--sd-bg)', borderRadius: 8, border: '1px solid var(--sd-line)', cursor: 'crosshair' }}
					onClick={(e) => {
						const r = (e.currentTarget as SVGSVGElement).getBoundingClientRect();
						setC({ x: ((e.clientX - r.left) / r.width) * SIZE, y: ((e.clientY - r.top) / r.height) * SIZE });
					}}
				>
					{mode === 'grid' ? (
						<>
							{gridCells.map(({ i, j }) => (
								<rect key={`${i}-${j}`} x={i * cell} y={j * cell} width={cell} height={cell} fill="#0f1b2d" />
							))}
							{Array.from({ length: n - 1 }, (_, k) => (
								<g key={k}>
									<line x1={(k + 1) * cell} x2={(k + 1) * cell} y1={0} y2={SIZE} stroke="#262626" />
									<line y1={(k + 1) * cell} y2={(k + 1) * cell} x1={0} x2={SIZE} stroke="#262626" />
								</g>
							))}
						</>
					) : (
						allLeaves.map((b, k) => (
							<rect key={k} x={b.x} y={b.y} width={b.s} height={b.s} fill={hitLeaves.includes(b) ? '#0f1b2d' : 'transparent'} stroke="#262626" />
						))
					)}
					<circle cx={c.x} cy={c.y} r={R} fill="none" stroke="#ededed" strokeDasharray="3 3" />
					{pts.map((p, k) => (
						<circle key={k} cx={p.x} cy={p.y} r={2.6} fill={inRange(p) ? '#45c46b' : '#5c5c5c'} />
					))}
					<circle cx={c.x} cy={c.y} r={3.5} fill="#52a8ff" />
				</svg>
				<div style={{ flex: '1 1 12rem', display: 'grid', gap: '0.75rem', fontSize: 13 }}>
					<div>
						<div style={{ fontFamily: 'var(--sl-font-mono)', fontSize: 22, color: 'var(--sd-white)' }}>{candidates}</div>
						<div className="hint">places checked (instead of all {pts.length})</div>
					</div>
					<div>
						<div style={{ fontFamily: 'var(--sl-font-mono)', fontSize: 22, color: 'var(--sd-green)' }}>{found}</div>
						<div className="hint">actually within the radius</div>
					</div>
					{mode === 'grid' && gridMisses > 0 && (
						<div style={{ color: 'var(--sd-red)' }}>
							{gridMisses} nearby place{gridMisses > 1 ? 's' : ''} missed: the cells are smaller than the search radius. Lower the precision.
						</div>
					)}
					<div className="hint" style={{ lineHeight: 1.5 }}>
						{mode === 'grid'
							? 'Fixed cells, same size everywhere. Search your cell and its 8 neighbours, then filter by real distance. Dense areas give big candidate lists; sparse areas give empty cells.'
							: `Cells split when they hold more than ${CAP} places, so the city centre gets tiny cells and the suburbs stay large. Only leaves touching the circle are checked.`}
					</div>
				</div>
			</div>
		</div>
	);
}
