import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

/* ---------- hashing helpers ---------- */
function fnv1a(str: string): number {
	let h = 0x811c9dc5;
	for (let i = 0; i < str.length; i++) {
		h ^= str.charCodeAt(i);
		h = Math.imul(h, 0x01000193);
	}
	// extra mixing so similar strings spread out
	h ^= h >>> 15;
	h = Math.imul(h, 0x2c1b3c6d);
	h ^= h >>> 12;
	return h >>> 0;
}
const frac = (s: string) => fnv1a(s) / 2 ** 32; // 0..1 position on the ring

const COLORS = ['#8ab4ff', '#7ee2a8', '#f5c26b', '#ff8a8a', '#c4a7ff', '#6ee7f2', '#f7a8d8', '#b5e86b'];
const KEYS = Array.from({ length: 48 }, (_, k) => `user:${k * 7 + 3}`);
const R_SERVER = 3;
const R_KEY = 2.55;
const TAU = Math.PI * 2;

type Point = { server: string; pos: number };

function buildRing(servers: string[], vnodes: number): Point[] {
	return servers
		.flatMap((s) => Array.from({ length: vnodes }, (_, v) => ({ server: s, pos: frac(`${s}#${v}`) })))
		.sort((a, b) => a.pos - b.pos);
}
function ownerOnRing(ring: Point[], pos: number): Point {
	for (const p of ring) if (p.pos >= pos) return p;
	return ring[0]; // wrap around
}
function ownerModulo(servers: string[], key: string): string {
	return servers[fnv1a(key) % servers.length];
}
const colorOf = (s: string) => COLORS[(parseInt(s.slice(1)) - 1) % COLORS.length];
const xz = (pos: number, r: number, y = 0) =>
	new THREE.Vector3(Math.cos(pos * TAU - Math.PI / 2) * r, y, Math.sin(pos * TAU - Math.PI / 2) * r);

/* ---------- 3D pieces ---------- */
function KeyDot({ pos, color, movedAt, selected }: { pos: number; color: string; movedAt: number; selected: boolean }) {
	const ref = useRef<THREE.Mesh>(null!);
	const target = useMemo(() => new THREE.Color(color), [color]);
	const p = useMemo(() => xz(pos, R_KEY, 0), [pos]);
	useFrame(() => {
		const m = ref.current;
		if (!m) return;
		const mat = m.material as THREE.MeshStandardMaterial;
		mat.color.lerp(target, 0.08);
		mat.emissive.lerp(target, 0.08);
		const since = (performance.now() - movedAt) / 1000;
		const pulse = since < 2.2 ? 1 + 0.9 * Math.abs(Math.sin(since * 6)) * (1 - since / 2.2) : 1;
		const s = selected ? 2 : pulse;
		m.scale.setScalar(s);
		m.position.y = since < 2.2 ? 0.25 * (1 - since / 2.2) : 0;
	});
	return (
		<mesh ref={ref} position={p}>
			<sphereGeometry args={[0.07, 16, 16]} />
			<meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
		</mesh>
	);
}

function ServerBox({ point, main }: { point: Point; main: boolean }) {
	const p = xz(point.pos, R_SERVER, 0.12);
	const c = colorOf(point.server);
	const size = main ? 0.3 : 0.18;
	return (
		<group position={p}>
			<mesh rotation={[0, -point.pos * TAU, 0]}>
				<boxGeometry args={[size, size * 1.4, size]} />
				<meshStandardMaterial color={c} emissive={c} emissiveIntensity={0.35} roughness={0.4} />
			</mesh>
			<Html center position={[0, main ? 0.45 : 0.32, 0]} style={{ pointerEvents: 'none' }}>
				<span style={{ font: '600 11px Inter Variable, sans-serif', color: c, whiteSpace: 'nowrap', opacity: main ? 1 : 0.6 }}>
					{point.server}
				</span>
			</Html>
		</group>
	);
}

function Walker({ from, to, startedAt }: { from: number; to: number; startedAt: number }) {
	const ref = useRef<THREE.Mesh>(null!);
	const dist = (to - from + 1) % 1;
	useFrame(() => {
		const t = Math.min(1, (performance.now() - startedAt) / 1400);
		const e = 1 - Math.pow(1 - t, 3);
		const pos = from + dist * e;
		ref.current?.position.copy(xz(pos, 2.78, 0.05));
	});
	return (
		<mesh ref={ref}>
			<sphereGeometry args={[0.09, 16, 16]} />
			<meshBasicMaterial color="#ffffff" />
		</mesh>
	);
}

/* ---------- main ---------- */
export default function HashRing3D() {
	const [servers, setServers] = useState(['S1', 'S2', 'S3', 'S4']);
	const [vnodes, setVnodes] = useState(1);
	const [movedAt, setMovedAt] = useState<Record<string, number>>({});
	const [last, setLast] = useState<{ ring: number; mod: number; action: string } | null>(null);
	const [lookup, setLookup] = useState<{ key: string; from: number; to: number; server: string; at: number } | null>(null);

	const ring = useMemo(() => buildRing(servers, vnodes), [servers, vnodes]);
	const owners = useMemo(() => Object.fromEntries(KEYS.map((k) => [k, ownerOnRing(ring, frac(k)).server])), [ring]);
	const load = useMemo(() => {
		const m: Record<string, number> = Object.fromEntries(servers.map((s) => [s, 0]));
		Object.values(owners).forEach((s) => (m[s] += 1));
		return m;
	}, [owners, servers]);

	function change(next: string[], action: string) {
		const nextRing = buildRing(next, vnodes);
		const now = performance.now();
		const moved: Record<string, number> = {};
		let ringMoved = 0;
		let modMoved = 0;
		for (const k of KEYS) {
			if (ownerOnRing(nextRing, frac(k)).server !== owners[k]) {
				ringMoved++;
				moved[k] = now;
			}
			if (ownerModulo(next, k) !== ownerModulo(servers, k)) modMoved++;
		}
		setMovedAt(moved);
		setLast({ ring: ringMoved, mod: modMoved, action });
		setServers(next);
		setLookup(null);
	}

	function addServer() {
		const used = new Set(servers.map((s) => parseInt(s.slice(1))));
		let n = 1;
		while (used.has(n)) n++;
		if (n > 8) return;
		change([...servers, `S${n}`], `Added S${n}`);
	}
	function removeServer(s: string) {
		if (servers.length <= 1) return;
		change(servers.filter((x) => x !== s), `Removed ${s}`);
	}
	function doLookup() {
		const key = KEYS[Math.floor(Math.random() * KEYS.length)];
		const pos = frac(key);
		const owner = ownerOnRing(ring, pos);
		setLookup({ key, from: pos, to: owner.pos, server: owner.server, at: performance.now() });
	}

	const ideal = KEYS.length / servers.length;
	const maxLoad = Math.max(...Object.values(load));

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>3D · Consistent hashing ring</span>
				<span>drag to rotate</span>
			</div>
			<div className="viz-3d">
				<Canvas dpr={[1, 2]} camera={{ position: [0, 6.2, 6.6], fov: 44 }}>
					<ambientLight intensity={0.5} />
					<pointLight position={[0, 6, 0]} intensity={30} />
					<mesh rotation={[Math.PI / 2, 0, 0]}>
						<torusGeometry args={[R_SERVER, 0.012, 8, 160]} />
						<meshBasicMaterial color="#3a404a" />
					</mesh>
					<mesh rotation={[Math.PI / 2, 0, 0]}>
						<torusGeometry args={[R_KEY, 0.006, 8, 160]} />
						<meshBasicMaterial color="#23272e" />
					</mesh>
					{/* 0 / top marker */}
					<Html center position={xz(0, R_SERVER + 0.5, 0).toArray()} style={{ pointerEvents: 'none' }}>
						<span style={{ font: '500 10px JetBrains Mono Variable, monospace', color: '#5a606b' }}>0 / 2³²</span>
					</Html>
					{ring.map((p, idx) => (
						<ServerBox key={p.server + idx} point={p} main={vnodes === 1 || frac(`${p.server}#0`) === p.pos} />
					))}
					{KEYS.map((k) => (
						<KeyDot key={k} pos={frac(k)} color={colorOf(owners[k])} movedAt={movedAt[k] ?? 0} selected={lookup?.key === k} />
					))}
					{lookup && <Walker key={lookup.at} from={lookup.from} to={lookup.to} startedAt={lookup.at} />}
					<OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.35} />
				</Canvas>
			</div>
			<div className="viz-body" style={{ display: 'grid', gap: '0.9rem', borderTop: '1px solid var(--sd-line)' }}>
				<div className="row">
					<button className="primary" onClick={addServer} disabled={servers.length >= 8}>+ Add server</button>
					<button onClick={doLookup}>Look up a random key</button>
					<span className="hint" style={{ marginLeft: 'auto' }}>Virtual nodes per server</span>
					{[1, 4, 16].map((v) => (
						<button key={v} className={vnodes === v ? 'primary' : ''} onClick={() => { setVnodes(v); setLast(null); setMovedAt({}); }}>
							{v}
						</button>
					))}
				</div>
				<div style={{ display: 'grid', gap: 6 }}>
					<span className="hint">Keys per server (click a server to remove it). Ideal = {ideal.toFixed(1)} each.</span>
					{servers.map((s) => (
						<div key={s} style={{ display: 'grid', gridTemplateColumns: '48px 1fr 32px', alignItems: 'center', gap: 8 }}>
							<button onClick={() => removeServer(s)} title={`Remove ${s}`} style={{ padding: '0.15rem 0.4rem', color: colorOf(s), fontWeight: 600 }}>
								{s} ×
							</button>
							<div style={{ height: 10, background: 'var(--sd-panel-2)', borderRadius: 5, overflow: 'hidden' }}>
								<div style={{ width: `${(load[s] / Math.max(maxLoad, ideal * 1.5)) * 100}%`, height: '100%', background: colorOf(s), transition: 'width 0.4s' }} />
							</div>
							<span style={{ fontSize: 12, textAlign: 'right' }}>{load[s]}</span>
						</div>
					))}
				</div>
			</div>
			<div className="viz-foot">
				{lookup ? (
					<span>
						<code>{lookup.key}</code> hashes to a spot on the ring. We walk <strong>clockwise</strong> until we hit the first server: <strong style={{ color: colorOf(lookup.server) }}>{lookup.server}</strong>. That server owns the key.
					</span>
				) : last ? (
					<span>
						{last.action}. With the ring, only <strong style={{ color: 'var(--sd-green)' }}>{last.ring} of {KEYS.length}</strong> keys moved ({Math.round((last.ring / KEYS.length) * 100)}%). With plain <code>hash % N</code>, <strong style={{ color: 'var(--sd-red)' }}>{last.mod} of {KEYS.length}</strong> would have moved ({Math.round((last.mod / KEYS.length) * 100)}%). Moved keys jump up and change color.
					</span>
				) : (
					<span>
						Big boxes are servers, small dots are keys. Each key belongs to the next server clockwise, so it takes that server's color. Try adding or removing a server, then switch virtual nodes to 16 and watch the load bars even out.
					</span>
				)}
			</div>
		</div>
	);
}
