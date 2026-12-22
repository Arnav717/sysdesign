import { useState } from 'react';

type Inputs = { dau: number; writes: number; ratio: number; size: number; years: number; peak: number; replicas: number };

const PRESETS: Record<string, Inputs> = {
	'URL shortener': { dau: 10, writes: 1, ratio: 100, size: 500, years: 5, peak: 3, replicas: 3 },
	'Twitter-like': { dau: 200, writes: 2, ratio: 100, size: 1000, years: 5, peak: 3, replicas: 3 },
	'Chat app': { dau: 500, writes: 40, ratio: 1, size: 200, years: 2, peak: 2, replicas: 3 },
	'Photo sharing': { dau: 100, writes: 0.5, ratio: 50, size: 2_000_000, years: 10, peak: 3, replicas: 3 },
};

function fmtNum(n: number) {
	if (n >= 1e9) return `${(n / 1e9).toFixed(1)} B`;
	if (n >= 1e6) return `${(n / 1e6).toFixed(1)} M`;
	if (n >= 1e3) return `${(n / 1e3).toFixed(1)} K`;
	return n.toFixed(n < 10 ? 1 : 0);
}
function fmtBytes(b: number) {
	const u = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB'];
	let i = 0;
	while (b >= 1000 && i < u.length - 1) {
		b /= 1000;
		i++;
	}
	return `${b.toFixed(b < 10 ? 1 : 0)} ${u[i]}`;
}

function Field({ label, value, onChange, step = 1, suffix }: { label: string; value: number; onChange: (v: number) => void; step?: number; suffix?: string }) {
	return (
		<label style={{ display: 'grid', gap: 4, fontSize: 12, color: 'var(--sd-dim)' }}>
			{label}
			<span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
				<input type="number" value={value} step={step} min={0} onChange={(e) => onChange(+e.target.value)} style={{ width: '100%' }} />
				{suffix && <span style={{ whiteSpace: 'nowrap' }}>{suffix}</span>}
			</span>
		</label>
	);
}

function Out({ label, value, math }: { label: string; value: string; math: string }) {
	return (
		<div style={{ border: '1px solid var(--sd-line)', borderRadius: 8, padding: '0.6rem 0.75rem', background: 'var(--sd-panel-2)' }}>
			<div style={{ fontSize: 11, color: 'var(--sd-dim)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</div>
			<div style={{ fontSize: 20, fontWeight: 650, color: '#ededed', margin: '2px 0' }}>{value}</div>
			<div style={{ fontSize: 11, color: 'var(--sd-dim)', fontFamily: 'var(--sl-font-mono)' }}>{math}</div>
		</div>
	);
}

export default function EstimationCalc() {
	const [v, setV] = useState<Inputs>(PRESETS['URL shortener']);
	const [preset, setPreset] = useState('URL shortener');
	const set = (k: keyof Inputs) => (n: number) => {
		setPreset('');
		setV((o) => ({ ...o, [k]: n }));
	};

	const dau = v.dau * 1e6;
	const writesDay = dau * v.writes;
	const wqps = writesDay / 86_400;
	const rqps = wqps * v.ratio;
	const perDay = writesDay * v.size;
	const total = perDay * 365 * v.years * v.replicas;

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>Back-of-envelope calculator</span>
				<div className="row">
					{Object.keys(PRESETS).map((k) => (
						<button key={k} className={preset === k ? 'primary' : ''} onClick={() => { setPreset(k); setV(PRESETS[k]); }}>
							{k}
						</button>
					))}
				</div>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: '1rem' }}>
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem' }}>
					<Field label="Daily active users" value={v.dau} onChange={set('dau')} suffix="million" />
					<Field label="Writes per user per day" value={v.writes} onChange={set('writes')} step={0.5} />
					<Field label="Reads per write" value={v.ratio} onChange={set('ratio')} suffix=": 1" />
					<Field label="Size of one item" value={v.size} onChange={set('size')} step={100} suffix="bytes" />
					<Field label="Keep data for" value={v.years} onChange={set('years')} suffix="years" />
					<Field label="Peak / average" value={v.peak} onChange={set('peak')} suffix="×" />
					<Field label="Copies (replication)" value={v.replicas} onChange={set('replicas')} />
				</div>
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: '0.75rem' }}>
					<Out label="Write QPS (avg)" value={fmtNum(wqps)} math={`${fmtNum(writesDay)}/day ÷ ~100K s`} />
					<Out label="Items read / s (avg)" value={fmtNum(rqps)} math={`${fmtNum(wqps)} × ${v.ratio}`} />
					<Out label="Items read / s (peak)" value={fmtNum(rqps * v.peak)} math={`${fmtNum(rqps)} × ${v.peak}`} />
					<Out label="New data per day" value={fmtBytes(perDay)} math={`${fmtNum(writesDay)} × ${fmtBytes(v.size)}`} />
					<Out label={`Total storage (${v.years}y, ×${v.replicas})`} value={fmtBytes(total)} math={`per day × 365 × ${v.years} × ${v.replicas}`} />
					<Out label="Read bandwidth (avg)" value={`${fmtBytes(rqps * v.size)}/s`} math={`items read/s × item size`} />
				</div>
			</div>
			<div className="viz-foot">
				Tip: a day has 86,400 seconds. Round it to <strong>100,000</strong> in the interview. So <em>1 million requests per day ≈ 10 per second</em>. Reads count items: if one request returns a page of 20, divide by 20 to get requests.
			</div>
		</div>
	);
}
