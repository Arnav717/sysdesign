import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

type Item = { name: string; short: string; ns: number; where: string; note: string };

// Rough, modern-hardware numbers. Exact values vary; the *ratios* are what matter.
const ITEMS: Item[] = [
	{ name: 'L1 CPU cache', short: 'L1', ns: 1, where: 'Inside the CPU core', note: 'Fastest memory there is. Tiny (tens of KB).' },
	{ name: 'L2 CPU cache', short: 'L2', ns: 4, where: 'Inside the CPU', note: 'Still on the chip. A few MB.' },
	{ name: 'RAM read', short: 'RAM', ns: 100, where: 'Same machine', note: 'An in-process cache (a HashMap in your app) lives here.' },
	{ name: 'SSD random read', short: 'SSD', ns: 100_000, where: 'Same machine', note: 'Fast for disk, but about 1,000× slower than RAM.' },
	{ name: 'Network round trip, same data center', short: 'DC net', ns: 500_000, where: 'Another server nearby', note: 'A Redis or Memcached GET costs about this. Data is in RAM, the network is the slow part.' },
	{ name: 'Database query (indexed, from disk)', short: 'DB', ns: 3_000_000, where: 'Database server', note: 'Network + query parsing + disk. Caches exist to skip this.' },
	{ name: 'HDD seek', short: 'HDD', ns: 10_000_000, where: 'Spinning disk', note: 'Why old databases worked so hard to avoid random reads.' },
	{ name: 'Round trip India ↔ US', short: 'Global', ns: 220_000_000, where: 'Across the planet', note: 'Speed of light is the limit. This is why CDNs put copies near users.' },
];

function human(ns: number) {
	// scale: 1 ns -> 1 second
	const s = ns;
	if (s < 60) return `${s} seconds`;
	if (s < 3600) return `${(s / 60).toFixed(1)} minutes`;
	if (s < 86400) return `${(s / 3600).toFixed(1)} hours`;
	if (s < 86400 * 30) return `${(s / 86400).toFixed(1)} days`;
	if (s < 86400 * 365) return `${(s / 86400 / 30).toFixed(1)} months`;
	return `${(s / 86400 / 365).toFixed(1)} years`;
}
function real(ns: number) {
	if (ns < 1000) return `${ns} ns`;
	if (ns < 1_000_000) return `${ns / 1000} µs`;
	return `${ns / 1_000_000} ms`;
}

// Gray ramp: faster steps are darker, slower steps lighter. The selected bar is the one spot of color.
const LOW = new THREE.Color('#3a3a3a');
const HIGH = new THREE.Color('#d4d4d4');
const SELECTED = new THREE.Color('#52a8ff');
const color = (k: number) => LOW.clone().lerp(HIGH, k / (ITEMS.length - 1));

function Bar({ item, k, selected, onSelect }: { item: Item; k: number; selected: boolean; onSelect: () => void }) {
	const ref = useRef<THREE.Mesh>(null!);
	const h = 0.35 + Math.log10(item.ns) * 0.55;
	const x = (k - (ITEMS.length - 1) / 2) * 0.85;
	const c = selected ? SELECTED : color(k);
	const [hover, setHover] = useState(false);
	useFrame(() => {
		const m = ref.current;
		if (!m) return;
		m.scale.y = THREE.MathUtils.lerp(m.scale.y, 1, 0.06);
		m.position.y = (h * m.scale.y) / 2;
	});
	return (
		<group position={[x, 0, 0]}>
			<mesh
				ref={ref}
				scale={[1, 0.01, 1]}
				onClick={(e) => { e.stopPropagation(); onSelect(); }}
				onPointerOver={(e) => { e.stopPropagation(); setHover(true); document.body.style.cursor = 'pointer'; }}
				onPointerOut={() => { setHover(false); document.body.style.cursor = ''; }}
			>
				<boxGeometry args={[0.55, h, 0.55]} />
				<meshStandardMaterial color={c} emissive={c} emissiveIntensity={selected ? 0.35 : hover ? 0.3 : 0.12} roughness={0.5} transparent opacity={selected || hover ? 1 : 0.85} />
			</mesh>
			<Html center position={[0, h + 0.3, 0]} style={{ pointerEvents: 'none' }}>
				<span style={{ font: '600 10px Geist Mono Variable, monospace', color: selected ? '#fff' : '#a1a1a1', whiteSpace: 'nowrap' }}>{real(item.ns)}</span>
			</Html>
			<Html center position={[0, -0.25, 0.45]} style={{ pointerEvents: 'none' }}>
				<span style={{ font: '500 10.5px Geist Variable, sans-serif', color: selected ? '#fff' : '#8f8f8f', whiteSpace: 'nowrap' }}>{item.short}</span>
			</Html>
		</group>
	);
}

const CAM: [number, number, number] = [3.2, 4.2, 7.2];

/** The row of bars is wide: on narrow (phone) canvases, step the camera back so every bar fits. */
function FitCamera() {
	const camera = useThree((s) => s.camera);
	const { width, height } = useThree((s) => s.size);
	useEffect(() => {
		const k = Math.min(1.9, Math.max(1, 1.45 / (width / height)));
		camera.position.set(CAM[0] * k, CAM[1] * k, CAM[2] * k);
	}, [camera, width, height]);
	return null;
}

export default function LatencyTower3D() {
	const [sel, setSel] = useState(4);
	const it = ITEMS[sel];
	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>3D · How slow is each step? (height is log scale)</span>
				<span>click a bar</span>
			</div>
			<div className="viz-3d">
				<Canvas dpr={[1, 2]} camera={{ position: CAM, fov: 42 }}>
					<FitCamera />
					<ambientLight intensity={0.6} />
					<directionalLight position={[4, 8, 5]} intensity={1.6} />
					<group position={[0, -1.6, 0]}>
						<gridHelper args={[9, 18, '#262626', '#1a1a1a']} />
						{ITEMS.map((item, k) => (
							<Bar key={item.short} item={item} k={k} selected={k === sel} onSelect={() => setSel(k)} />
						))}
					</group>
					<OrbitControls enableZoom={false} enablePan={false} target={[0, 0.4, 0]} />
				</Canvas>
			</div>
			<div className="viz-body row" style={{ borderTop: '1px solid var(--sd-line)' }}>
				{ITEMS.map((item, k) => (
					<button key={item.short} className={k === sel ? 'primary' : ''} onClick={() => setSel(k)}>
						{item.short}
					</button>
				))}
			</div>
			<div className="viz-foot" style={{ display: 'grid', gap: 4 }}>
				<span>
					<strong>{it.name}</strong> · {real(it.ns)} · <span className="hint">{it.where}</span>
				</span>
				<span>
					If an L1 read took <strong>1 second</strong>, this would take <strong style={{ color: 'var(--sd-amber)' }}>{human(it.ns)}</strong>. {it.note}
				</span>
			</div>
		</div>
	);
}
