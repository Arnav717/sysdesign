import { useMemo, useState } from 'react';

const DOCS = [
	'Spicy paneer pizza with extra cheese',
	'Classic margherita pizza, fresh basil',
	'Paneer tikka roll, mint chutney',
	'Cheese burst pizza with jalapenos',
	'Butter chicken with garlic naan',
	'Garlic bread with cheese dip',
];

const STOP = new Set(['with', 'and', 'the', 'a', 'of', 'extra']);

/** A tiny analyzer: lowercase, split on non-letters, drop stop words, strip a plural "s". */
function analyze(text: string): string[] {
	return text
		.toLowerCase()
		.split(/[^a-z]+/)
		.filter((t) => t && !STOP.has(t))
		.map((t) => (t.length > 3 && t.endsWith('s') ? t.slice(0, -1) : t));
}

export default function InvertedIndexViz() {
	const [q, setQ] = useState('cheese pizza');

	const index = useMemo(() => {
		const idx = new Map<string, number[]>();
		DOCS.forEach((d, i) => {
			for (const t of new Set(analyze(d))) idx.set(t, [...(idx.get(t) ?? []), i]);
		});
		return idx;
	}, []);

	const terms = [...new Set(analyze(q))];
	const lists = terms.map((t) => [t, index.get(t) ?? []] as const);
	const hits = terms.length
		? DOCS.map((_, i) => i).filter((i) => lists.every(([, l]) => l.includes(i)))
		: [];
	const sortedTerms = [...index.keys()].sort();

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>Inverted index · 6 menu items</span>
				<span>type a query</span>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: '1rem' }}>
				<input type="text" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. paneer pizza" style={{ width: '100%' }} />
				<div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.1fr) minmax(0,1fr)', gap: '1rem' }}>
					<div>
						<div className="hint" style={{ marginBottom: 6 }}>Documents</div>
						<ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 4 }}>
							{DOCS.map((d, i) => {
								const hit = hits.includes(i);
								return (
									<li
										key={i}
										style={{
											fontSize: 13,
											padding: '0.35rem 0.5rem',
											borderRadius: 6,
											border: `1px solid ${hit ? 'var(--sd-green)' : 'var(--sd-line)'}`,
											color: hit ? 'var(--sd-white)' : 'var(--sd-dim)',
										}}
									>
										<span style={{ fontFamily: 'var(--sl-font-mono)', color: 'var(--sd-faint)', marginRight: 8 }}>d{i}</span>
										{d}
									</li>
								);
							})}
						</ol>
					</div>
					<div>
						<div className="hint" style={{ marginBottom: 6 }}>Index: term → documents</div>
						<div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, fontFamily: 'var(--sl-font-mono)', fontSize: 11.5 }}>
							{sortedTerms.map((t) => {
								const used = terms.includes(t);
								return (
									<span
										key={t}
										style={{
											padding: '0.15rem 0.4rem',
											borderRadius: 4,
											border: `1px solid ${used ? 'var(--sd-accent)' : 'var(--sd-line)'}`,
											color: used ? 'var(--sd-white)' : 'var(--sd-faint)',
										}}
									>
										{t} → {index.get(t)!.map((i) => `d${i}`).join(',')}
									</span>
								);
							})}
						</div>
					</div>
				</div>
			</div>
			<div className="viz-foot" style={{ fontSize: '0.88rem' }}>
				{terms.length === 0 ? (
					<span>The query has no searchable terms after analysis.</span>
				) : (
					<span>
						Query terms after analysis:{' '}
						{lists.map(([t, l], k) => (
							<span key={t}>
								{k > 0 && ' AND '}
								<code>{t}</code> {l.length ? `{${l.map((i) => `d${i}`).join(', ')}}` : '{ }'}
							</span>
						))}{' '}
						→ <strong style={{ color: hits.length ? 'var(--sd-green)' : 'var(--sd-red)' }}>{hits.length ? hits.map((i) => `d${i}`).join(', ') : 'no match'}</strong>.
						Only a few short lists were read; no document was scanned.
					</span>
				)}
			</div>
		</div>
	);
}
