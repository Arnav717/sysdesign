// @ts-check
/**
 * HLD modules: the single source of truth for the sidebar, the roadmap and the home page.
 * Lessons keep their original URLs; a module only groups them.
 * `practice` is the module's practice page (optional until written).
 */
export const HLD_MODULES = [
	{
		id: 'basics',
		label: 'Start: how apps work',
		blurb: 'Clients, servers, IPs, packets, APIs and databases: everything the other lessons assume.',
		lessons: ['hld/foundations/basics'],
	},
	{
		id: 'foundations',
		label: 'Foundations',
		blurb: 'How the round runs, and turning vague scale into numbers.',
		lessons: ['hld/foundations/interview-framework', 'hld/foundations/estimation'],
		practice: 'hld/practice/foundations',
	},
	{
		id: 'networking-and-apis',
		label: 'Networking and APIs',
		blurb: 'How a request reaches you, and the shape of the API it calls.',
		lessons: ['hld/foundations/networking', 'hld/foundations/apis'],
		practice: 'hld/practice/networking-and-apis',
	},
	{
		id: 'traffic-and-caching',
		label: 'Traffic and caching',
		blurb: 'Spreading load across servers and keeping hot data close.',
		lessons: [
			'hld/building-blocks/load-balancing',
			'hld/building-blocks/caching',
			'hld/building-blocks/cache-eviction-and-invalidation',
			'hld/building-blocks/cdn',
		],
		practice: 'hld/practice/traffic-and-caching',
	},
	{
		id: 'data',
		label: 'Databases and scaling data',
		blurb: 'Choosing a database, then copying and splitting it.',
		lessons: [
			'hld/building-blocks/databases',
			'hld/building-blocks/replication',
			'hld/building-blocks/sharding',
			'hld/building-blocks/consistent-hashing',
			'hld/building-blocks/consistency-and-cap',
		],
		practice: 'hld/practice/data',
	},
	{
		id: 'async-and-reliability',
		label: 'Async and reliability',
		blurb: 'Queues, limits and retries: staying up when parts fail.',
		lessons: [
			'hld/building-blocks/message-queues',
			'hld/building-blocks/rate-limiting',
			'hld/building-blocks/idempotency-and-retries',
		],
		practice: 'hld/practice/async-and-reliability',
	},
	{
		id: 'distributed-systems',
		label: 'Distributed systems',
		blurb: 'What changes when many machines must agree: failures, leaders, time and transactions.',
		lessons: [
			'hld/distributed-systems/failures-and-partitions',
			'hld/distributed-systems/consensus-and-leaders',
			'hld/distributed-systems/time-and-ordering',
			'hld/distributed-systems/distributed-transactions',
		],
		practice: 'hld/practice/distributed-systems',
	},
	{
		id: 'specialised-storage',
		label: 'Specialised storage',
		blurb: 'IDs, files, search, sketches and maps: the tools specific problems need.',
		lessons: [
			'hld/building-blocks/unique-ids',
			'hld/building-blocks/object-storage',
			'hld/building-blocks/search',
			'hld/building-blocks/probabilistic-structures',
			'hld/building-blocks/geospatial',
		],
		practice: 'hld/practice/specialised-storage',
	},
];

/** Modules not written yet, shown on the roadmap as "coming". */
export const HLD_COMING = [
	{ label: 'Gossip and CRDTs', items: 'Gossip protocols · CRDTs for merge-without-conflict · where Cassandra and Riak use them' },
	{ label: 'Architecture', items: 'Monolith vs microservices vs serverless · API gateway, discovery, service mesh · event-driven, CQRS, event sourcing' },
	{ label: 'Data pipelines', items: 'Batch vs stream · CDC and ETL · lakes, warehouses, Lambda and Kappa' },
	{ label: 'Operations', items: 'Deployments and feature flags · observability · security' },
	{ label: 'Patterns', items: 'Scaling reads · scaling writes · contention · real-time fan-out · large files · long-running jobs' },
	{ label: 'Interview problems', items: 'URL shortener · chat · news feed · BookMyShow · Swiggy · Uber · UPI-style payments · flash sale · and more' },
];

/** Starlight sidebar groups built from the modules. */
export function hldSidebar() {
	return HLD_MODULES.map((m) => ({
		label: m.label,
		collapsed: true,
		items: [...m.lessons, ...(m.practice ? [{ label: 'Practice', slug: m.practice }] : [])],
	}));
}
