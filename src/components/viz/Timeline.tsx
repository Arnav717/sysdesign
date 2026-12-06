import { useState } from 'react';

export type Phase = { name: string; minutes: number; goal: string; do: string[]; avoid?: string };

const TONES = ['#8ab4ff', '#7ee2a8', '#f5c26b', '#c4a7ff', '#6ee7f2', '#ff8a8a', '#f7a8d8'];

/** A clickable horizontal timeline. Width of each block = its minutes. */
export default function Timeline({ title, phases }: { title: string; phases: Phase[] }) {
	const [sel, setSel] = useState(0);
	const total = phases.reduce((a, p) => a + p.minutes, 0);
	const p = phases[sel];
	let start = 0;
	const starts = phases.map((ph) => {
		const s = start;
		start += ph.minutes;
		return s;
	});
	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>{title}</span>
				<span>{total} min · click a block</span>
			</div>
			<div className="viz-body">
				<div style={{ display: 'flex', gap: 3, height: 54 }}>
					{phases.map((ph, k) => (
						<button
							key={ph.name}
							onClick={() => setSel(k)}
							style={{
								flex: ph.minutes,
								minWidth: 0,
								padding: '0 6px',
								borderRadius: 6,
								border: `1px solid ${k === sel ? TONES[k % TONES.length] : 'var(--sd-line)'}`,
								background: k === sel ? `${TONES[k % TONES.length]}22` : 'var(--sd-panel-2)',
								color: k === sel ? '#f2f4f7' : 'var(--sd-dim)',
								fontSize: 12,
								overflow: 'hidden',
								textOverflow: 'ellipsis',
								whiteSpace: 'nowrap',
								transition: 'all 0.2s',
							}}
							title={ph.name}
						>
							{ph.name}
						</button>
					))}
				</div>
				<div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--sd-dim)', marginTop: 4, fontFamily: 'var(--sl-font-mono)' }}>
					<span>0:00</span>
					<span>{total}:00</span>
				</div>
			</div>
			<div className="viz-foot" style={{ display: 'grid', gap: 8 }}>
				<div>
					<strong style={{ color: TONES[sel % TONES.length] }}>{p.name}</strong>
					<span className="hint"> · minute {starts[sel]}–{starts[sel] + p.minutes} · ~{p.minutes} min</span>
				</div>
				<div>{p.goal}</div>
				<ul style={{ margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: 2 }}>
					{p.do.map((d) => (
						<li key={d}>{d}</li>
					))}
				</ul>
				{p.avoid && (
					<div style={{ color: 'var(--sd-red)', fontSize: '0.88rem' }}>
						<strong>Avoid:</strong> <span style={{ color: 'var(--sd-text)' }}>{p.avoid}</span>
					</div>
				)}
			</div>
		</div>
	);
}
