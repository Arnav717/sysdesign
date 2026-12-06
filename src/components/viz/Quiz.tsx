import { useState } from 'react';

export type Question = {
	q: string;
	options: string[];
	answer: number;
	explain: string;
};

export default function Quiz({ title = 'Check yourself', questions }: { title?: string; questions: Question[] }) {
	const [picked, setPicked] = useState<(number | null)[]>(() => questions.map(() => null));
	const answered = picked.filter((p) => p !== null).length;
	const correct = picked.filter((p, k) => p === questions[k].answer).length;

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>{title}</span>
				<span>
					{correct}/{questions.length} correct{answered < questions.length ? ` · ${questions.length - answered} left` : ''}
				</span>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: '1.5rem' }}>
				{questions.map((qq, k) => {
					const p = picked[k];
					return (
						<div key={k}>
							<div style={{ fontWeight: 600, marginBottom: '0.6rem', color: '#f2f4f7' }}>
								{k + 1}. {qq.q}
							</div>
							<div style={{ display: 'grid', gap: '0.4rem' }}>
								{qq.options.map((o, j) => {
									const isAnswer = j === qq.answer;
									const isPicked = p === j;
									let border = 'var(--sd-line)';
									let bg = 'var(--sd-panel-2)';
									if (p !== null && isAnswer) {
										border = 'var(--sd-green)';
										bg = '#12221a';
									} else if (isPicked) {
										border = 'var(--sd-red)';
										bg = '#2a1515';
									}
									return (
										<button
											key={j}
											disabled={p !== null}
											onClick={() => setPicked((arr) => arr.map((v, idx) => (idx === k ? j : v)))}
											style={{
												textAlign: 'left',
												borderColor: border,
												background: bg,
												opacity: 1,
												cursor: p === null ? 'pointer' : 'default',
												padding: '0.55rem 0.8rem',
												lineHeight: 1.5,
											}}
										>
											{o}
										</button>
									);
								})}
							</div>
							{p !== null && (
								<div
									style={{
										marginTop: '0.6rem',
										fontSize: '0.9rem',
										color: 'var(--sd-dim)',
										borderLeft: `2px solid ${p === qq.answer ? 'var(--sd-green)' : 'var(--sd-red)'}`,
										paddingLeft: '0.75rem',
									}}
								>
									<strong style={{ color: p === qq.answer ? 'var(--sd-green)' : 'var(--sd-red)' }}>
										{p === qq.answer ? 'Correct. ' : 'Not quite. '}
									</strong>
									{qq.explain}
								</div>
							)}
						</div>
					);
				})}
				{answered > 0 && (
					<div>
						<button onClick={() => setPicked(questions.map(() => null))}>Reset quiz</button>
					</div>
				)}
			</div>
		</div>
	);
}
