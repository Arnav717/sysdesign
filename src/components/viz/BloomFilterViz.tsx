import { useState } from 'react';

const M = 32; // bits
const K = 3; // hash functions

/** FNV-1a with a seed: good enough to demonstrate. */
function hash(s: string, seed: number) {
	let h = 2166136261 ^ seed;
	for (let i = 0; i < s.length; i++) {
		h ^= s.charCodeAt(i);
		h = Math.imul(h, 16777619);
	}
	return (h >>> 0) % M;
}
const positions = (s: string) => Array.from({ length: K }, (_, k) => hash(s.trim().toLowerCase(), k * 0x9e3779b9));

type Check = { word: string; pos: number[]; result: 'no' | 'maybe'; truly: boolean };

export default function BloomFilterViz() {
	const [bits, setBits] = useState<boolean[]>(() => Array(M).fill(false));
	const [added, setAdded] = useState<string[]>([]);
	const [input, setInput] = useState('');
	const [hl, setHl] = useState<number[]>([]);
	const [check, setCheck] = useState<Check | null>(null);

	const add = (w: string) => {
		const word = w.trim().toLowerCase();
		if (!word || added.includes(word)) return;
		const pos = positions(word);
		setBits((b) => b.map((v, i) => v || pos.includes(i)));
		setAdded((a) => [...a, word]);
		setHl(pos);
		setCheck(null);
		setInput('');
	};
	const test = (w: string) => {
		const word = w.trim().toLowerCase();
		if (!word) return;
		const pos = positions(word);
		const result = pos.every((p) => bits[p]) ? 'maybe' : 'no';
		setHl(pos);
		setCheck({ word, pos, result, truly: added.includes(word) });
	};
	const reset = () => {
		setBits(Array(M).fill(false));
		setAdded([]);
		setHl([]);
		setCheck(null);
	};
	const seed = () => {
		const words = ['alice', 'bob', 'carol', 'dave', 'erin', 'frank', 'grace', 'heidi'];
		let b = Array(M).fill(false);
		for (const w of words) {
			const pos = positions(w);
			b = b.map((v, i) => v || pos.includes(i));
		}
		setBits(b);
		setAdded(words);
		setHl([]);
		setCheck(null);
	};

	const fill = bits.filter(Boolean).length / M;
	const fpRate = Math.pow(fill, K);

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>Bloom filter · {M} bits · {K} hash functions</span>
				<span>{added.length} added · {Math.round(fill * 100)}% bits set</span>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: '0.9rem' }}>
				<div style={{ display: 'grid', gridTemplateColumns: `repeat(${M / 2}, 1fr)`, gap: '18px 3px' }}>
					{bits.map((b, i) => {
						const lit = hl.includes(i);
						const ring = lit ? (check ? (b ? 'var(--sd-green)' : 'var(--sd-red)') : 'var(--sd-accent)') : 'var(--sd-line)';
						return (
							<div
								key={i}
								style={{
									height: 30,
									borderRadius: 4,
									border: `1.5px solid ${ring}`,
									background: b ? '#2a2a2a' : 'var(--sd-bg)',
									display: 'grid',
									placeItems: 'center',
									fontFamily: 'var(--sl-font-mono)',
									fontSize: 12,
									color: b ? 'var(--sd-white)' : 'var(--sd-faint)',
									position: 'relative',
								}}
							>
								{b ? 1 : 0}
								<span style={{ position: 'absolute', bottom: -14, fontSize: 9, color: 'var(--sd-faint)' }}>{i}</span>
							</div>
						);
					})}
				</div>
				<div style={{ marginTop: 10, display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
					<input
						type="text"
						value={input}
						placeholder="a username"
						onChange={(e) => setInput(e.target.value)}
						onKeyDown={(e) => e.key === 'Enter' && add(input)}
						style={{ flex: '1 1 10rem' }}
					/>
					<button onClick={() => add(input)}>Add</button>
					<button className="primary" onClick={() => test(input)}>
						Check
					</button>
				</div>
				{added.length > 0 && (
					<div className="hint">
						In the set: {added.join(', ')} · estimated false-positive rate now ≈ {(fpRate * 100).toFixed(1)}%
					</div>
				)}
			</div>
			<div className="viz-foot" style={{ fontSize: '0.88rem' }}>
				<div style={{ display: 'flex', gap: '1rem', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap' }}>
					<span style={{ flex: '1 1 18rem' }}>
						{!check ? (
							'Add a few names, then check names you did and did not add. Or load 8 names to fill the filter up and watch false positives appear.'
						) : check.result === 'no' ? (
							<>
								<strong style={{ color: 'var(--sd-red)' }}>Definitely not in the set.</strong> At least one of bits {check.pos.join(', ')} is 0. A Bloom filter is never wrong about "no".
							</>
						) : check.truly ? (
							<>
								<strong style={{ color: 'var(--sd-green)' }}>Maybe in the set</strong> (and it really is). Bits {check.pos.join(', ')} are all 1.
							</>
						) : (
							<>
								<strong style={{ color: 'var(--sd-amber)' }}>Maybe in the set, but it was never added: a false positive.</strong> Other names happened to set bits {check.pos.join(', ')}. You would now check the real database.
							</>
						)}
					</span>
					<div className="row">
						<button onClick={reset}>Reset</button>
						<button onClick={seed}>Load 8 names</button>
					</div>
				</div>
			</div>
		</div>
	);
}
