import { useState, type ReactNode } from 'react';

/**
 * Module practice set. Three kinds of question, all checked in the browser:
 * - number: estimation/calculation, accepted within a tolerance (default ±25%), "close" within 2×
 * - choice: one correct option
 * - design: open question; you write notes, then compare with a model answer checklist
 */
export type PracticeItem =
	| { type: 'number'; q: string; answer: number; unit?: string; tolerance?: number; hint?: string; explain: string }
	| { type: 'choice'; q: string; options: string[]; answer: number; explain: string }
	| { type: 'design'; q: string; points: string[] };

/** Accepts 1200, 1,200, 1.2k, 3e6, 4M, 2.5 GB, 12 B (billion), 1.5T. */
export function parseAmount(raw: string): number | null {
	const s = raw.trim().toLowerCase().replace(/,/g, '').replace(/\s+/g, '');
	const m = s.match(/^(-?\d*\.?\d+(?:e[+-]?\d+)?)([kmgbt]?)/);
	if (!m || m[1] === '') return null;
	const n = Number(m[1]);
	if (!Number.isFinite(n)) return null;
	const mult: Record<string, number> = { '': 1, k: 1e3, m: 1e6, g: 1e9, b: 1e9, t: 1e12 };
	return n * mult[m[2]];
}

const fmt = (n: number) => {
	const a = Math.abs(n);
	if (a >= 1e12) return `${+(n / 1e12).toPrecision(3)}T`;
	if (a >= 1e9) return `${+(n / 1e9).toPrecision(3)}B`;
	if (a >= 1e6) return `${+(n / 1e6).toPrecision(3)}M`;
	if (a >= 1e4) return `${+(n / 1e3).toPrecision(3)}K`;
	return `${+n.toPrecision(4)}`;
};

/** **bold** and `code` inside question strings. */
function rich(s: string): ReactNode[] {
	return s.split(/(\*\*.+?\*\*|`.+?`)/g).map((part, k) => {
		if (part.startsWith('**')) return <strong key={k}>{part.slice(2, -2)}</strong>;
		if (part.startsWith('`')) return <code key={k}>{part.slice(1, -1)}</code>;
		return part;
	});
}

type Result = 'right' | 'close' | 'wrong';
const COLOR: Record<Result, string> = { right: 'var(--sd-green)', close: 'var(--sd-amber)', wrong: 'var(--sd-red)' };

function NumberQ({ item, onResult }: { item: Extract<PracticeItem, { type: 'number' }>; onResult: (r: Result) => void }) {
	const [val, setVal] = useState('');
	const [res, setRes] = useState<Result | null>(null);
	const [hint, setHint] = useState(false);
	const tol = item.tolerance ?? 0.25;
	const check = () => {
		const n = parseAmount(val);
		if (n === null) return;
		const ratio = n / item.answer;
		const r: Result = Math.abs(ratio - 1) <= tol ? 'right' : ratio >= 0.5 && ratio <= 2 ? 'close' : 'wrong';
		setRes(r);
		onResult(r);
	};
	return (
		<>
			<div className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
				<input
					type="text"
					inputMode="decimal"
					value={val}
					placeholder="e.g. 12k, 3.5M, 40"
					onChange={(e) => setVal(e.target.value)}
					onKeyDown={(e) => e.key === 'Enter' && check()}
					disabled={res !== null}
					style={{ flex: '0 1 11rem' }}
					aria-label="Your answer"
				/>
				{item.unit && <span className="hint">{item.unit}</span>}
				{res === null ? (
					<>
						<button className="primary" onClick={check} disabled={parseAmount(val) === null}>
							Check
						</button>
						{item.hint && !hint && <button onClick={() => setHint(true)}>Hint</button>}
					</>
				) : (
					<button
						onClick={() => {
							setRes(null);
							setVal('');
						}}
					>
						Try again
					</button>
				)}
			</div>
			{hint && res === null && <div className="pr-note">{rich(item.hint!)}</div>}
			{res && (
				<div className="pr-note" style={{ borderColor: COLOR[res] }}>
					<strong style={{ color: COLOR[res] }}>
						{res === 'right' ? 'Correct. ' : res === 'close' ? 'Close: right ballpark, not quite. ' : 'Off. '}
					</strong>
					Answer ≈ <strong>{fmt(item.answer)}</strong>
					{item.unit ? ` ${item.unit}` : ''}. {rich(item.explain)}
				</div>
			)}
		</>
	);
}

function ChoiceQ({ item, onResult }: { item: Extract<PracticeItem, { type: 'choice' }>; onResult: (r: Result) => void }) {
	const [picked, setPicked] = useState<number | null>(null);
	return (
		<>
			<div style={{ display: 'grid', gap: '0.4rem' }}>
				{item.options.map((o, j) => {
					const show = picked !== null;
					const border = show && j === item.answer ? 'var(--sd-green)' : picked === j ? 'var(--sd-red)' : 'var(--sd-line)';
					return (
						<button
							key={j}
							disabled={show}
							onClick={() => {
								setPicked(j);
								onResult(j === item.answer ? 'right' : 'wrong');
							}}
							style={{ textAlign: 'left', borderColor: border, opacity: 1, padding: '0.55rem 0.8rem', lineHeight: 1.5, cursor: show ? 'default' : 'pointer' }}
						>
							{rich(o)}
						</button>
					);
				})}
			</div>
			{picked !== null && (
				<div className="pr-note" style={{ borderColor: picked === item.answer ? 'var(--sd-green)' : 'var(--sd-red)' }}>
					<strong style={{ color: picked === item.answer ? 'var(--sd-green)' : 'var(--sd-red)' }}>
						{picked === item.answer ? 'Correct. ' : 'Not quite. '}
					</strong>
					{rich(item.explain)}
				</div>
			)}
		</>
	);
}

function DesignQ({ item, onResult }: { item: Extract<PracticeItem, { type: 'design' }>; onResult: (r: Result) => void }) {
	const [notes, setNotes] = useState('');
	const [open, setOpen] = useState(false);
	const [hit, setHit] = useState<boolean[]>(() => item.points.map(() => false));
	const count = hit.filter(Boolean).length;
	return (
		<>
			<textarea
				value={notes}
				onChange={(e) => setNotes(e.target.value)}
				placeholder="Write your answer in a few bullet points (optional), then compare."
				rows={4}
				style={{ width: '100%', resize: 'vertical' }}
				aria-label="Your answer notes"
			/>
			{!open ? (
				<div>
					<button className="primary" onClick={() => setOpen(true)}>
						Compare with model answer
					</button>
				</div>
			) : (
				<div className="pr-model">
					<div className="hint" style={{ marginBottom: 6 }}>
						Tick what you covered · {count}/{item.points.length}
					</div>
					{item.points.map((p, j) => (
						<label key={j} className="pr-point">
							<input
								type="checkbox"
								checked={hit[j]}
								onChange={() => {
									const next = hit.map((v, k) => (k === j ? !v : v));
									setHit(next);
									const c = next.filter(Boolean).length;
									onResult(c >= Math.ceil(item.points.length * 0.6) ? 'right' : c > 0 ? 'close' : 'wrong');
								}}
							/>
							<span>{rich(p)}</span>
						</label>
					))}
				</div>
			)}
		</>
	);
}

export default function Practice({ title = 'Practice', items }: { title?: string; items: PracticeItem[] }) {
	const [results, setResults] = useState<(Result | null)[]>(() => items.map(() => null));
	const right = results.filter((r) => r === 'right').length;
	const tried = results.filter(Boolean).length;
	const set = (k: number) => (r: Result) => setResults((arr) => arr.map((v, i) => (i === k ? r : v)));
	const KIND = { number: 'Estimate', choice: 'Choose', design: 'Design' } as const;

	return (
		<div className="viz practice not-content">
			<div className="viz-head">
				<span>{title}</span>
				<span>
					{right}/{items.length} right{tried < items.length ? ` · ${items.length - tried} to go` : ''}
				</span>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: 0, padding: 0 }}>
				{items.map((it, k) => (
					<div key={k} className="pr-item">
						<div className="pr-q">
							<span className="pr-kind">
								{String(k + 1).padStart(2, '0')} · {KIND[it.type]}
							</span>
							<div>{rich(it.q)}</div>
						</div>
						{it.type === 'number' && <NumberQ item={it} onResult={set(k)} />}
						{it.type === 'choice' && <ChoiceQ item={it} onResult={set(k)} />}
						{it.type === 'design' && <DesignQ item={it} onResult={set(k)} />}
					</div>
				))}
			</div>
		</div>
	);
}
