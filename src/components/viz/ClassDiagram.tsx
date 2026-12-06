/**
 * Tiny UML class diagram renderer. Rendered at build time (no client JS needed).
 * Place boxes with x/y (center), list fields and methods as plain strings.
 */
export type UmlClass = {
	id: string;
	name: string;
	kind?: 'class' | 'interface' | 'abstract' | 'enum';
	fields?: string[];
	methods?: string[];
	x: number;
	y: number;
	w?: number;
};
export type UmlRel = {
	from: string;
	to: string;
	/** inherits: from extends to. implements: from implements to. composes/aggregates: from has to. uses: from depends on to. */
	type: 'inherits' | 'implements' | 'composes' | 'aggregates' | 'uses' | 'associates';
	label?: string;
};

const LINE = 17;
const HEAD = 34;

function size(c: UmlClass) {
	const w = c.w ?? 180;
	const f = c.fields?.length ?? 0;
	const m = c.methods?.length ?? 0;
	const h = HEAD + (f ? f * LINE + 10 : 6) + (m ? m * LINE + 10 : 6);
	return { w, h };
}

function clip(cx: number, cy: number, w: number, h: number, dx: number, dy: number) {
	const tx = dx === 0 ? Infinity : w / 2 / Math.abs(dx);
	const ty = dy === 0 ? Infinity : h / 2 / Math.abs(dy);
	const t = Math.min(tx, ty);
	return [cx + dx * t, cy + dy * t];
}

const KIND_COLOR: Record<string, string> = {
	class: '#8ab4ff',
	interface: '#7ee2a8',
	abstract: '#c4a7ff',
	enum: '#f5c26b',
};

export default function ClassDiagram({
	title,
	classes,
	relations = [],
	width = 680,
	height = 360,
}: {
	title?: string;
	classes: UmlClass[];
	relations?: UmlRel[];
	width?: number;
	height?: number;
}) {
	const byId = Object.fromEntries(classes.map((c) => [c.id, { ...c, ...size(c) }]));
	return (
		<div className="viz not-content">
			{title && (
				<div className="viz-head">
					<span>{title}</span>
					<span style={{ display: 'flex', gap: 12, textTransform: 'none', letterSpacing: 0 }}>
						<span style={{ color: KIND_COLOR.class }}>■ class</span>
						<span style={{ color: KIND_COLOR.abstract }}>■ abstract</span>
						<span style={{ color: KIND_COLOR.interface }}>■ interface</span>
					</span>
				</div>
			)}
			<div className="viz-body">
				<svg viewBox={`0 0 ${width} ${height}`} width="100%" role="img" aria-label={title ?? 'Class diagram'}>
					<defs>
						<marker id="uml-tri" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="12" markerHeight="12" orient="auto">
							<path d="M1,1 L11,6 L1,11 z" fill="#111317" stroke="#b4b9c2" strokeWidth="1.2" />
						</marker>
						<marker id="uml-open" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
							<path d="M1,1 L11,6 L1,11" fill="none" stroke="#b4b9c2" strokeWidth="1.2" />
						</marker>
						<marker id="uml-diamond-filled" viewBox="0 0 16 10" refX="1" refY="5" markerWidth="16" markerHeight="10" orient="auto">
							<path d="M1,5 L8,1 L15,5 L8,9 z" fill="#b4b9c2" />
						</marker>
						<marker id="uml-diamond" viewBox="0 0 16 10" refX="1" refY="5" markerWidth="16" markerHeight="10" orient="auto">
							<path d="M1,5 L8,1 L15,5 L8,9 z" fill="#111317" stroke="#b4b9c2" strokeWidth="1.2" />
						</marker>
					</defs>
					{relations.map((r, k) => {
						const a = byId[r.from];
						const b = byId[r.to];
						if (!a || !b) return null;
						const dx = b.x - a.x;
						const dy = b.y - a.y;
						const len = Math.hypot(dx, dy) || 1;
						const [x1, y1] = clip(a.x, a.y, a.w, a.h, dx / len, dy / len);
						const [x2, y2] = clip(b.x, b.y, b.w, b.h, -dx / len, -dy / len);
						const dashed = r.type === 'implements' || r.type === 'uses';
						const end = r.type === 'inherits' || r.type === 'implements' ? 'url(#uml-tri)' : r.type === 'uses' || r.type === 'associates' ? 'url(#uml-open)' : undefined;
						const startM = r.type === 'composes' ? 'url(#uml-diamond-filled)' : r.type === 'aggregates' ? 'url(#uml-diamond)' : undefined;
						return (
							<g key={k}>
								<line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#b4b9c2" strokeWidth={1.2} strokeDasharray={dashed ? '5 4' : undefined} markerEnd={end} markerStart={startM} />
								{r.label && (
									<text x={(x1 + x2) / 2 + 6} y={(y1 + y2) / 2 - 6} fontSize={10.5} fill="#8b919c">
										{r.label}
									</text>
								)}
							</g>
						);
					})}
					{Object.values(byId).map((c) => {
						const left = c.x - c.w / 2;
						const top = c.y - c.h / 2;
						const col = KIND_COLOR[c.kind ?? 'class'];
						const f = c.fields ?? [];
						const m = c.methods ?? [];
						const fTop = top + HEAD;
						const mTop = fTop + (f.length ? f.length * LINE + 10 : 6);
						return (
							<g key={c.id}>
								<rect x={left} y={top} width={c.w} height={c.h} rx={8} fill="#14171c" stroke={col} strokeWidth={1.2} />
								{c.kind && c.kind !== 'class' && (
									<text x={c.x} y={top + 12} textAnchor="middle" fontSize={9} fill={col}>
										«{c.kind}»
									</text>
								)}
								<text x={c.x} y={top + (c.kind && c.kind !== 'class' ? 26 : 22)} textAnchor="middle" fontSize={13} fontWeight={650} fill="#f2f4f7" fontStyle={c.kind === 'abstract' || c.kind === 'interface' ? 'italic' : 'normal'}>
									{c.name}
								</text>
								<line x1={left} x2={left + c.w} y1={fTop} y2={fTop} stroke="#2a2e35" />
								{f.map((s, k) => (
									<text key={s} x={left + 10} y={fTop + 16 + k * LINE} fontSize={11} fill="#b4b9c2" fontFamily="JetBrains Mono Variable, monospace">
										{s}
									</text>
								))}
								<line x1={left} x2={left + c.w} y1={mTop} y2={mTop} stroke="#2a2e35" />
								{m.map((s, k) => (
									<text key={s} x={left + 10} y={mTop + 16 + k * LINE} fontSize={11} fill="#d7dae0" fontFamily="JetBrains Mono Variable, monospace">
										{s}
									</text>
								))}
							</g>
						);
					})}
				</svg>
			</div>
		</div>
	);
}
