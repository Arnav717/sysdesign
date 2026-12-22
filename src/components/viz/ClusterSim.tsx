import { useEffect, useState } from 'react';

/**
 * A five-node replicated cluster you can break. Raft-style rules, simplified:
 * one leader per term, a leader needs a majority to commit, the most up-to-date node wins an election.
 * The "majority rule" switch turns the safety off, to show how split brain loses acknowledged writes.
 */
type Entry = { n: number; ok: boolean };
/** `logTerm`: term of the last leader whose log this node holds. Real Raft gets this by having a new leader commit an empty entry first. */
type Node = { up: boolean; leader: boolean; term: number; logTerm: number; log: Entry[] };
type State = { nodes: Node[]; cut: boolean; next: number; msg: string; tone: Tone };
type Tone = 'text' | 'green' | 'amber' | 'red';

const SIZE = 5;
const MAJORITY = 3;
const LEFT = [0, 1];
const RIGHT = [2, 3, 4];
const COLOR: Record<Tone, string> = { text: 'var(--sd-text)', green: 'var(--sd-green)', amber: 'var(--sd-amber)', red: 'var(--sd-red)' };

const name = (i: number) => `n${i + 1}`;
const start = (): State => ({
	nodes: Array.from({ length: SIZE }, (_, i) => ({ up: true, leader: i === 0, term: 1, logTerm: 1, log: [{ n: 1, ok: true }] })),
	cut: false,
	next: 2,
	msg: 'n1 leads in term 1. Write a few values, then cut the network. n1 and n2 end up on the small side.',
	tone: 'text',
});

const groupsOf = (s: State) => (s.cut ? [LEFT, RIGHT] : [[...LEFT, ...RIGHT]]).map((g) => g.filter((i) => s.nodes[i].up));
const leaderOf = (s: State, g: number[]) => g.filter((i) => s.nodes[i].leader).sort((a, b) => s.nodes[b].term - s.nodes[a].term)[0];
const hasQuorum = (g: number[], rule: boolean) => g.length >= (rule ? MAJORITY : 1);
const clone = (s: State): State => ({ ...s, nodes: s.nodes.map((n) => ({ ...n, log: n.log.map((e) => ({ ...e })) })) });

/** Within each reachable group, the newest leader wins and everyone copies its log. Returns what was thrown away. */
function settle(s: State, rule: boolean) {
	const lost = new Set<number>();
	const dropped = new Set<number>();
	for (const g of groupsOf(s)) {
		// A leader that meets a higher term steps down. If nobody leads that term, an election follows.
		const newest = Math.max(...g.map((i) => s.nodes[i].term));
		for (const i of g) if (s.nodes[i].term < newest) s.nodes[i].leader = false;
		const top = leaderOf(s, g);
		if (top === undefined) continue;
		const quorum = hasQuorum(g, rule);
		const L = s.nodes[top];
		if (quorum) L.log.forEach((e) => (e.ok = true));
		const keep = new Set(L.log.map((e) => e.n));
		for (const i of g) {
			if (i === top) continue;
			const n = s.nodes[i];
			n.log.filter((e) => !keep.has(e.n)).forEach((e) => (e.ok ? lost : dropped).add(e.n));
			n.leader = false;
			n.term = L.term;
			n.logTerm = L.logTerm;
			n.log = L.log.map((e) => ({ ...e }));
		}
	}
	return { lost: [...lost], dropped: [...dropped] };
}

export default function ClusterSim({ allowUnsafe = false }: { allowUnsafe?: boolean }) {
	const [rule, setRule] = useState(true);
	const [s, setS] = useState<State>(start);

	const groups = groupsOf(s);
	const electing = groups.findIndex((g) => hasQuorum(g, rule) && leaderOf(s, g) === undefined);

	// A group with enough nodes and no leader holds an election after its timeout.
	useEffect(() => {
		if (electing < 0) return;
		const t = setTimeout(() => {
			setS((old) => {
				const c = clone(old);
				const g = groupsOf(c)[electing];
				if (!g?.length || leaderOf(c, g) !== undefined) return old;
				const win = [...g].sort((a, b) => c.nodes[b].logTerm - c.nodes[a].logTerm || c.nodes[b].log.length - c.nodes[a].log.length)[0];
				const term = Math.max(...g.map((i) => c.nodes[i].term)) + 1;
				c.nodes[win].leader = true;
				c.nodes[win].term = term;
				c.nodes[win].logTerm = term;
				settle(c, rule);
				const two = c.nodes.filter((n) => n.up && n.leader).length > 1;
				c.msg = rule
					? `${name(win)} timed out first, asked for votes and got ${g.length} of ${SIZE}: a majority. It leads in term ${term}.${two ? ' The old leader still thinks it leads, but it cannot reach a majority, so it cannot commit anything.' : ''}`
					: `${name(win)} declared itself leader in term ${term} without needing a majority.${two ? ' Now there are TWO leaders and both accept writes. This is split brain. Write to both sides, then heal.' : ''}`;
				c.tone = rule ? 'green' : two ? 'red' : 'amber';
				return c;
			});
		}, 1300);
		return () => clearTimeout(t);
	}, [electing, rule, s]);

	const update = (f: (c: State) => void) => setS((old) => { const c = clone(old); f(c); return c; });

	const write = (side: number) =>
		update((c) => {
			const g = groupsOf(c)[side];
			const l = leaderOf(c, g);
			if (l === undefined) {
				c.msg = 'No leader on this side, so nobody can accept the write. The client gets an error and must retry.';
				c.tone = 'red';
				return;
			}
			const ok = hasQuorum(g, rule);
			const n = c.next++;
			c.nodes[l].log.push({ n, ok });
			settle(c, rule);
			c.msg = ok
				? `${name(l)} stored w${n} on ${g.length} node${g.length > 1 ? 's' : ''}${rule ? ', a majority, so it is committed' : ''}. The client gets OK.`
				: `${name(l)} wrote w${n} down, but only ${g.length} of ${SIZE} nodes have it. That is not a majority, so it is NOT committed and the client never gets OK.`;
			c.tone = ok ? 'green' : 'amber';
		});

	const toggleCut = () =>
		update((c) => {
			c.cut = !c.cut;
			if (c.cut) {
				c.msg = 'The network split. Every node is still running, but the two sides cannot reach each other.';
				c.tone = 'amber';
				return;
			}
			const { lost, dropped } = settle(c, rule);
			const l = leaderOf(c, groupsOf(c)[0]);
			const w = (xs: number[]) => xs.map((x) => `w${x}`).join(', ');
			if (lost.length) {
				c.msg = `Healed. ${name(l)} has the higher term, so the other side copies its log, and ${w(lost)} vanished. Clients were told OK for those writes. That is data loss.`;
				c.tone = 'red';
			} else if (dropped.length) {
				c.msg = `Healed. The old leader sees a higher term and steps down. ${w(dropped)} is discarded, which is safe: no client was ever told OK for it.`;
				c.tone = 'green';
			} else if (l === undefined) {
				c.msg = 'Healed. The old leader met a higher term and stepped down, so the nodes need a new election.';
				c.tone = 'amber';
			} else {
				c.msg = 'Healed. Everyone follows the leader with the highest term and catches up from its log.';
				c.tone = 'green';
			}
		});

	const toggleNode = (i: number) =>
		update((c) => {
			const n = c.nodes[i];
			n.up = !n.up;
			const was = n.leader;
			n.leader = false;
			settle(c, rule);
			const up = c.nodes.filter((x) => x.up).length;
			const led = leaderOf(c, groupsOf(c).find((g) => g.includes(i)) ?? []) !== undefined;
			c.msg = n.up
				? led ? `${name(i)} is back as a follower and copies whatever it missed.` : `${name(i)} is back, but nobody leads its side yet.`
				: `${name(i)} crashed${was ? ' and it was the leader. The others stop hearing heartbeats' : ''}. ${up} of ${SIZE} nodes are up${rule && up < MAJORITY ? ': no majority is possible, so writes stop' : ''}.`;
			c.tone = n.up ? 'text' : rule && up < MAJORITY ? 'red' : 'amber';
		});

	const reset = (r = rule) => { setRule(r); setS(start()); };

	const card = (i: number) => {
		const n = s.nodes[i];
		const g = groups.find((x) => x.includes(i)) ?? [];
		const stuck = n.leader && !hasQuorum(g, rule);
		const color = !n.up ? 'var(--sd-line)' : n.leader ? (stuck ? 'var(--sd-amber)' : 'var(--sd-green)') : 'var(--sd-line-strong)';
		return (
			<button key={i} className="cl-node" onClick={() => toggleNode(i)} title={n.up ? 'Crash this node' : 'Restart this node'} style={{ borderColor: color, opacity: n.up ? 1 : 0.45 }}>
				<strong>{name(i)}</strong>
				<span style={{ color: n.up && n.leader ? color : 'var(--sd-dim)' }}>{!n.up ? 'down' : n.leader ? (stuck ? 'stale leader' : 'leader') : 'follower'}</span>
				<span className="cl-term">term {n.term}</span>
				<span className="cl-log">
					{n.log.slice(-6).map((e) => (
						<i key={e.n} data-ok={e.ok}>w{e.n}</i>
					))}
				</span>
			</button>
		);
	};

	return (
		<div className="viz not-content">
			<div className="viz-head">
				<span>Break a five-node cluster</span>
				<span>click a node to crash or restart it</span>
			</div>
			<div className="viz-body">
				<div className="cl-grid">
					{LEFT.map(card)}
					<div className="cl-link" data-cut={s.cut} aria-label={s.cut ? 'network cut' : 'network connected'} />
					{RIGHT.map(card)}
				</div>
				<div className="hint" style={{ marginTop: '0.75rem' }}>
					Filled = committed (the client got OK). Outlined = written but not committed.
					{electing >= 0 && <strong style={{ color: 'var(--sd-amber)' }}> Election timeout running…</strong>}
				</div>
			</div>
			<div className="viz-foot" style={{ display: 'grid', gap: '0.75rem' }}>
				<span aria-live="polite" style={{ color: COLOR[s.tone], fontSize: '0.88rem', minHeight: '3em' }}>{s.msg}</span>
				<div className="row">
					{s.cut ? (
						<>
							<button className="primary" onClick={() => write(0)}>Write to left side</button>
							<button className="primary" onClick={() => write(1)}>Write to right side</button>
						</>
					) : (
						<button className="primary" onClick={() => write(0)}>Write</button>
					)}
					<button onClick={toggleCut}>{s.cut ? 'Heal the network' : 'Cut the network'}</button>
					<button onClick={() => reset()}>Reset</button>
					{allowUnsafe && (
						<button onClick={() => reset(!rule)} aria-pressed={rule} style={{ marginLeft: 'auto', color: rule ? 'var(--sd-green)' : 'var(--sd-red)' }}>
							Majority rule: {rule ? 'on' : 'off'}
						</button>
					)}
				</div>
			</div>
		</div>
	);
}
