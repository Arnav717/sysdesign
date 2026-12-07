/** Reading progress, kept in localStorage. No account, nothing sent anywhere. */
const KEY = 'sd-progress-v1';

export type Progress = {
	/** path → time marked complete */
	done: Record<string, number>;
	/** last lesson opened, for "continue where you left off" */
	last?: { path: string; title: string; at: number };
};

export const norm = (p: string) => (p.endsWith('/') ? p : p + '/');

export function load(): Progress {
	try {
		const p = JSON.parse(localStorage.getItem(KEY) || '{}');
		return { done: p.done ?? {}, last: p.last };
	} catch {
		return { done: {} };
	}
}

function save(p: Progress) {
	try {
		localStorage.setItem(KEY, JSON.stringify(p));
	} catch {
		/* private mode or full storage: progress just isn't kept */
	}
	window.dispatchEvent(new CustomEvent('sd-progress'));
}

export const isDone = (path: string) => Boolean(load().done[norm(path)]);

export function setDone(path: string, done: boolean) {
	const p = load();
	if (done) p.done[norm(path)] = Date.now();
	else delete p.done[norm(path)];
	save(p);
}

export function visit(path: string, title: string) {
	const p = load();
	p.last = { path: norm(path), title, at: Date.now() };
	save(p);
}

/** Marks sidebar links of finished lessons and shows done/total on each module. */
export function paintSidebar(root: ParentNode = document) {
	const { done } = load();
	root.querySelectorAll<HTMLAnchorElement>('.sidebar-content a[href]').forEach((a) => {
		const href = norm(new URL(a.href, location.href).pathname);
		a.toggleAttribute('data-done', Boolean(done[href]));
	});
	root.querySelectorAll<HTMLDetailsElement>('.sidebar-content details').forEach((d) => {
		const links = [...d.querySelectorAll<HTMLAnchorElement>(':scope > ul a[href]')];
		if (!links.length) return;
		const n = links.filter((a) => a.hasAttribute('data-done')).length;
		const label = d.querySelector('summary .group-label');
		if (!label) return;
		let c = label.querySelector<HTMLElement>('.sd-count');
		if (!c) {
			c = document.createElement('span');
			c.className = 'sd-count';
			label.append(c);
		}
		c.textContent = `${n}/${links.length}`;
		c.toggleAttribute('data-complete', n === links.length);
	});
}
