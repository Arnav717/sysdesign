// @ts-check
/**
 * Glossary: short, plain-language definitions shown when a reader hovers or taps a <Term>.
 * One or two sentences each. Assume the reader can code but has never run a backend.
 * `link` points to the lesson that covers the idea in full (optional).
 *
 * Usage in MDX:  <Term t="ttl">TTL</Term>   (the text inside is what gets underlined)
 * Tag only the first use of a term in a lesson, so pages don't turn into a sea of underlines.
 */

/** @type {Record<string, { term: string, def: string, link?: string }>} */
export const GLOSSARY = {
	// ── Basic building blocks ────────────────────────────────────────────
	client: {
		term: 'Client',
		def: 'The program that asks for something: a browser, a mobile app, or another service. It sends a request and waits for a response.',
		link: '/hld/foundations/basics/',
	},
	server: {
		term: 'Server',
		def: 'A computer (or a program on one) that waits for requests and answers them. "Server" can mean the machine or the program; the meaning is usually clear from context.',
		link: '/hld/foundations/basics/',
	},
	service: {
		term: 'Service',
		def: 'A program that does one job for the rest of the system, like a "timeline service" or a "payment service". Usually many identical copies of it run on many servers.',
		link: '/hld/foundations/basics/',
	},
	database: {
		term: 'Database',
		def: 'Software that stores data safely on disk and lets you query it, e.g. "give me all tweets by user 42". It keeps the data even if the server restarts.',
		link: '/hld/building-blocks/databases/',
	},
	sql: {
		term: 'SQL database',
		def: 'A database that stores data in tables with rows and columns and is queried with the SQL language. PostgreSQL and MySQL are the common ones.',
		link: '/hld/building-blocks/databases/',
	},
	postgres: {
		term: 'PostgreSQL (Postgres)',
		def: 'A popular free, open-source SQL database. A safe default choice for most systems.',
		link: '/hld/building-blocks/databases/',
	},
	cassandra: {
		term: 'Cassandra',
		def: 'An open-source NoSQL database built to spread huge amounts of data across many machines and take very high write traffic.',
		link: '/hld/building-blocks/databases/',
	},
	index: {
		term: 'Index',
		def: 'An extra structure a database keeps (like the index at the back of a book) so it can find rows without scanning the whole table. "Indexed reads" are fast lookups that use one.',
		link: '/hld/building-blocks/databases/',
	},
	row: {
		term: 'Row',
		def: 'One record in a database table, e.g. one user or one tweet.',
	},
	api: {
		term: 'API',
		def: 'Application Programming Interface: the list of requests a system accepts and what each one returns. It is the contract between a client and a server.',
		link: '/hld/foundations/apis/',
	},
	endpoint: {
		term: 'Endpoint',
		def: 'One specific request an API accepts, written as a method and a path, e.g. GET /v1/timeline.',
		link: '/hld/foundations/apis/',
	},
	rest: {
		term: 'REST',
		def: 'The most common style of web API: things are URLs (/users/42) and you act on them with HTTP methods (GET to read, POST to create, DELETE to remove).',
		link: '/hld/foundations/apis/',
	},
	json: {
		term: 'JSON',
		def: 'A text format for data, like {"name": "Asha", "age": 21}. Most web APIs send and receive JSON.',
	},
	'auth-token': {
		term: 'Auth token',
		def: 'A string the client gets after logging in and sends with every request, proving who the user is. The server reads the user ID from it instead of trusting the client.',
		link: '/hld/foundations/apis/',
	},
	pagination: {
		term: 'Pagination',
		def: 'Returning a long list in small pieces ("pages"), e.g. 20 tweets at a time, instead of all at once.',
		link: '/hld/foundations/apis/',
	},
	cursor: {
		term: 'Cursor',
		def: 'A bookmark the server returns with a page of results. The client sends it back to get the next page, starting exactly where the last one ended.',
		link: '/hld/foundations/apis/',
	},
	'status-code': {
		term: 'HTTP status code',
		def: 'A 3-digit number in every HTTP response that says how it went. 2xx = success (200 OK, 201 Created, 204 No Content), 4xx = the client did something wrong, 5xx = the server failed.',
	},
	ram: {
		term: 'RAM (memory)',
		def: 'The fast, temporary working memory of a computer. Reading from RAM takes nanoseconds, but its contents are lost when the machine restarts.',
	},
	disk: {
		term: 'Disk',
		def: 'Permanent storage (SSD or hard drive). Much bigger and cheaper than RAM, but slower, and the data survives restarts.',
	},

	// ── Scale and quality words ──────────────────────────────────────────
	latency: {
		term: 'Latency',
		def: 'How long one request takes, from sending it to getting the answer. Usually measured in milliseconds (ms).',
	},
	throughput: {
		term: 'Throughput',
		def: 'How much work a system finishes per second, e.g. 10,000 requests per second. Latency is how fast one request is; throughput is how many you handle.',
	},
	bandwidth: {
		term: 'Bandwidth',
		def: 'How many bytes per second can flow through a network link, like the width of a pipe.',
	},
	qps: {
		term: 'QPS',
		def: 'Queries (requests) per second: how many requests hit the system every second. Also written RPS.',
		link: '/hld/foundations/estimation/',
	},
	dau: {
		term: 'DAU',
		def: 'Daily active users: how many different people use the product on a given day.',
		link: '/hld/foundations/estimation/',
	},
	availability: {
		term: 'Availability',
		def: 'The share of time a system is up and answering. Written in "nines": 99.9% is about 9 hours down per year, 99.99% about 53 minutes.',
	},
	durability: {
		term: 'Durability',
		def: 'The promise that once data is saved, it is never lost, even if machines crash or disks die. Usually achieved by keeping several copies.',
	},
	consistency: {
		term: 'Consistency',
		def: 'Whether everyone reading the data sees the latest version. Strong consistency: always the latest. Eventual consistency: the latest shows up after a short delay.',
		link: '/hld/building-blocks/consistency-and-cap/',
	},
	'eventual-consistency': {
		term: 'Eventual consistency',
		def: 'Copies of the data may disagree for a short time after a change, but they all catch up "eventually" (usually within seconds).',
		link: '/hld/building-blocks/consistency-and-cap/',
	},
	p99: {
		term: 'p99 latency',
		def: 'The 99th percentile: 99 out of 100 requests are faster than this number. It shows how slow the worst requests are, which an average hides.',
	},
	spof: {
		term: 'Single point of failure',
		def: 'One part that, if it breaks, takes the whole system down with it. You remove it by running more than one copy.',
	},
	'hot-spot': {
		term: 'Hot spot',
		def: 'One server, key or row that gets far more traffic than the rest, e.g. a celebrity\'s profile. It overloads while other machines sit idle.',
	},
	bottleneck: {
		term: 'Bottleneck',
		def: 'The slowest or most overloaded part of a system. It limits the whole system, like the narrow neck of a bottle.',
	},
	'read-heavy': {
		term: 'Read-heavy',
		def: 'Far more requests read data than change it, e.g. 100 timeline views for every tweet posted. Read-heavy systems lean on caches and replicas.',
	},
	'multi-region': {
		term: 'Multi-region',
		def: 'Running the system in several data centres in different parts of the world, so users are served nearby and one region can fail without taking everything down.',
	},
	region: {
		term: 'Region',
		def: 'A geographic area where a cloud provider has data centres, e.g. Mumbai or Frankfurt. Running in a region close to users makes requests faster.',
	},
	'fan-out': {
		term: 'Fan-out',
		def: 'One action that spreads into many: when someone with 1,000 followers posts, the post "fans out" into 1,000 timelines.',
	},
	monitoring: {
		term: 'Monitoring',
		def: 'Collecting numbers (latency, errors, traffic) from a running system and alerting a human when something looks wrong.',
	},
	'queue-depth': {
		term: 'Queue depth',
		def: 'How many messages are waiting in a queue. If it keeps growing, workers can\'t keep up.',
		link: '/hld/building-blocks/message-queues/',
	},

	// ── Building blocks (covered by later lessons) ───────────────────────
	'load-balancer': {
		term: 'Load balancer',
		def: 'A server that sits in front of many identical app servers and hands each incoming request to one of them, so no single server is overloaded.',
		link: '/hld/building-blocks/load-balancing/',
	},
	cache: {
		term: 'Cache',
		def: 'A small, fast store (usually in RAM) that keeps copies of data you read often, so you don\'t ask the slow database every time.',
		link: '/hld/building-blocks/caching/',
	},
	'cache-hit': {
		term: 'Cache hit / miss',
		def: 'Hit: the data was in the cache, so the answer is fast. Miss: it wasn\'t, so you fetch it from the slower source (and usually save it in the cache for next time).',
		link: '/hld/building-blocks/caching/',
	},
	redis: {
		term: 'Redis',
		def: 'A very popular in-memory key-value store, used mostly as a cache. It answers in well under a millisecond.',
		link: '/hld/building-blocks/caching/',
	},
	valkey: {
		term: 'Valkey',
		def: 'An open-source fork of Redis, started in 2024 after Redis changed its licence. It speaks the same commands, so clients work with either.',
		link: '/hld/building-blocks/caching/',
	},
	memcached: {
		term: 'Memcached',
		def: 'A simple in-memory cache, older and plainer than Redis. Stores keys and values in RAM, nothing more.',
		link: '/hld/building-blocks/caching/',
	},
	cdn: {
		term: 'CDN',
		def: 'Content Delivery Network: many servers spread around the world that keep copies of your files (images, video, JS) close to users, so they download fast.',
		link: '/hld/building-blocks/cdn/',
	},
	replica: {
		term: 'Replica',
		def: 'A copy of a database kept on another machine. Read replicas share the read traffic; if the main one dies, a replica can take over.',
		link: '/hld/building-blocks/replication/',
	},
	replication: {
		term: 'Replication',
		def: 'Keeping the same data on several machines, so it survives a crash and more machines can serve reads.',
		link: '/hld/building-blocks/replication/',
	},
	sharding: {
		term: 'Sharding',
		def: 'Splitting data across many database machines, each holding a slice (a "shard"), e.g. users A–M on one, N–Z on another. Used when data is too big or busy for one machine.',
		link: '/hld/building-blocks/sharding/',
	},
	failover: {
		term: 'Failover',
		def: 'Automatically switching to a backup (another server, replica or region) when the main one fails.',
		link: '/hld/building-blocks/replication/',
	},
	'health-check': {
		term: 'Health check',
		def: 'A small request sent every few seconds to ask a server "are you alive?". Servers that stop answering are taken out of rotation.',
		link: '/hld/building-blocks/load-balancing/',
	},
	'message-queue': {
		term: 'Message queue',
		def: 'A waiting line for work. One part of the system drops a message in; workers pick it up later. The sender doesn\'t have to wait for the work to finish.',
		link: '/hld/building-blocks/message-queues/',
	},
	async: {
		term: 'Asynchronous (async)',
		def: 'Done later, in the background, instead of while the user waits. E.g. you upload a video and it gets processed after you get the "uploaded" reply.',
		link: '/hld/building-blocks/message-queues/',
	},
	worker: {
		term: 'Worker',
		def: 'A background program that takes jobs from a queue and does them, like resizing images or sending emails.',
		link: '/hld/building-blocks/message-queues/',
	},
	kafka: {
		term: 'Kafka',
		def: 'Apache Kafka: a widely used system for streaming huge numbers of messages between services. Think of it as a very large, durable message queue.',
		link: '/hld/building-blocks/message-queues/',
	},
	'rate-limiting': {
		term: 'Rate limiting',
		def: 'Capping how many requests one user or client may send per second or minute, to stop abuse and protect the system.',
		link: '/hld/building-blocks/rate-limiting/',
	},
	idempotency: {
		term: 'Idempotency key',
		def: 'A unique ID the client attaches to a request. If the same request arrives twice (e.g. a retry after a timeout), the server sees the ID and does the work only once.',
		link: '/hld/building-blocks/idempotency-and-retries/',
	},
	microservices: {
		term: 'Microservices',
		def: 'Splitting one big application into many small services, each owning one job and deployed on its own. The opposite of a single "monolith".',
	},
	'object-storage': {
		term: 'Object storage',
		def: 'Cheap storage for big files (photos, videos, backups), each saved under a name and fetched by URL. Amazon S3 is the best-known one.',
		link: '/hld/building-blocks/object-storage/',
	},
	s3: {
		term: 'Amazon S3',
		def: 'Amazon\'s object storage service: store any number of files of any size, cheaply and very durably. Other clouds have the same thing under other names.',
		link: '/hld/building-blocks/object-storage/',
	},

	// ── APIs ─────────────────────────────────────────────────────────────
	resource: {
		term: 'Resource',
		def: 'In REST, a "thing" the API exposes, named by a URL: a user (/users/42), an order (/orders/9), a list of orders.',
		link: '/hld/foundations/apis/',
	},
	crud: {
		term: 'CRUD',
		def: 'Create, Read, Update, Delete: the four basic things you do with stored data. In REST they map to POST, GET, PUT/PATCH and DELETE.',
	},
	idempotent: {
		term: 'Idempotent',
		def: 'Doing it twice has the same effect as doing it once. Setting a value to 5 is idempotent; adding 5 is not.',
		link: '/hld/building-blocks/idempotency-and-retries/',
	},
	rpc: {
		term: 'RPC',
		def: 'Remote Procedure Call: calling a function that runs on another machine as if it were a normal local function. The library handles sending the request and getting the result.',
	},
	protobuf: {
		term: 'Protocol Buffers (protobuf)',
		def: 'Google\'s compact binary format for data. You describe your messages in a .proto file and a tool generates code to read and write them. Smaller and faster than JSON, but not human-readable.',
	},
	schema: {
		term: 'Schema',
		def: 'A formal description of the shape of data: which fields exist and what type each is. Both sides can check messages against it.',
	},
	'compile-time': {
		term: 'Compile time',
		def: 'When code is built, before it runs. Errors caught at compile time never reach users; errors at run time can.',
	},
	proxy: {
		term: 'Proxy',
		def: 'A server that sits between a client and another server, passing requests along. It can translate, filter, cache or log them on the way.',
	},
	curl: {
		term: 'curl',
		def: 'A command-line tool for sending HTTP requests by hand, e.g. curl https://api.example.com/users/42. Developers use it to test and debug APIs.',
	},
	openapi: {
		term: 'OpenAPI',
		def: 'A standard file format (formerly called Swagger) for describing a REST API: its endpoints, inputs and outputs. Tools turn it into documentation and client code.',
	},
	'graphql-resolver': {
		term: 'Resolver',
		def: 'In GraphQL, the small function that fetches the data for one field. A query runs many resolvers, one per field asked for.',
	},
	'n-plus-1': {
		term: 'N+1 problem',
		def: 'Fetching a list with 1 query, then making 1 more query for each of the N items in it. 100 items = 101 queries, when 2 would do.',
	},
	dataloader: {
		term: 'DataLoader',
		def: 'A small library that collects all the lookups a GraphQL query needs and sends them as one batched query, fixing the N+1 problem.',
	},
	stateless: {
		term: 'Stateless vs stateful',
		def: 'A stateless server keeps nothing about you between requests, so any copy can answer. A stateful one holds something (like your open connection), so you must reach that exact server.',
	},
	'pub-sub': {
		term: 'Pub/sub',
		def: 'Publish/subscribe: senders publish messages to a named channel, and every server subscribed to that channel receives them. The sender doesn\'t need to know who is listening.',
		link: '/hld/building-blocks/message-queues/',
	},
	presence: {
		term: 'Presence registry',
		def: 'A shared lookup table (often in Redis) recording which users are online and which server each one is connected to.',
	},
	'l4-lb': {
		term: 'L4 load balancing',
		def: 'A load balancer that routes by IP address and port only (layer 4, the TCP level), without reading the HTTP inside. Fast, and fine for long-lived connections like WebSockets.',
		link: '/hld/building-blocks/load-balancing/',
	},
	sticky: {
		term: 'Sticky sessions',
		def: 'The load balancer always sends the same user to the same server, e.g. using a cookie. Needed when that server holds something about the user.',
		link: '/hld/building-blocks/load-balancing/',
	},
	backoff: {
		term: 'Exponential backoff with jitter',
		def: 'When a retry fails, wait longer each time (1 s, 2 s, 4 s…), plus a small random extra ("jitter") so thousands of clients don\'t all retry at the same instant.',
		link: '/hld/building-blocks/idempotency-and-retries/',
	},
	drain: {
		term: 'Draining',
		def: 'Before shutting a server down, stop sending it new traffic and let its existing requests or connections finish (or move off) gradually.',
	},
	deploy: {
		term: 'Deploy',
		def: 'Releasing a new version of your code to the servers. During a deploy, old servers are usually stopped and replaced one by one.',
	},
	webhook: {
		term: 'Webhook',
		def: 'A URL you give another service, which it calls (with an HTTP POST) when something happens on its side, e.g. "payment succeeded".',
		link: '/hld/foundations/apis/#webhooks-server-to-server-push',
	},
	signature: {
		term: 'Request signature',
		def: 'A code the sender computes from the request body and a shared secret. You recompute it; if it matches, the request really came from them and wasn\'t changed.',
	},
	stripe: {
		term: 'Stripe',
		def: 'A popular online payments company. Its API is often held up as a model of good API design (idempotency keys, webhooks, versioning).',
	},
	'query-string': {
		term: 'Query string',
		def: 'The part of a URL after the ?, e.g. ?limit=20&after=abc. Handy for options, but it is saved in browser history and server logs.',
	},
	logs: {
		term: 'Logs',
		def: 'Lines of text a server writes about what it\'s doing ("GET /users/42 200 12ms"). Kept for debugging, and often readable by many people.',
	},
	frame: {
		term: 'Frame',
		def: 'One small message inside a WebSocket (or HTTP/2) connection. Each has a tiny header, so sending many is cheap.',
	},
	edge: {
		term: 'Edge',
		def: 'The outer boundary of your system, where outside traffic (browsers, apps, partners) first enters. "At the edge" means the public-facing layer.',
	},
	gateway: {
		term: 'Gateway',
		def: 'A server that sits at the entrance of a system and handles a kind of traffic for everything behind it, e.g. a "connection gateway" that holds all the users\' WebSockets.',
	},

	// ── Traffic and caching ──────────────────────────────────────────────
	'horizontal-scaling': {
		term: 'Horizontal vs vertical scaling',
		def: 'Horizontal: add more machines. Vertical: buy a bigger machine (more CPU, RAM). Vertical is simpler but hits a ceiling; horizontal can keep growing.',
	},
	'osi-layers': {
		term: 'Network layers (L4, L7)',
		def: 'Networking is described in numbered layers. Layer 4 is the transport layer (TCP/UDP: IPs and ports). Layer 7 is the application layer (HTTP: paths, headers, cookies).',
		link: '/hld/building-blocks/load-balancing/#l4-vs-l7',
	},
	cookie: {
		term: 'Cookie',
		def: 'A small piece of data a website asks the browser to store and send back with every request to that site, e.g. a session ID that keeps you logged in.',
	},
	nginx: {
		term: 'Nginx',
		def: 'A very popular free web server and L7 load balancer / reverse proxy. Sits in front of app servers to route, cache and terminate TLS.',
	},
	envoy: {
		term: 'Envoy',
		def: 'An open-source L7 proxy built for microservices, often placed next to every service to route, retry and measure traffic between them.',
	},
	haproxy: {
		term: 'HAProxy',
		def: 'A fast, long-standing open-source load balancer that works at both L4 and L7.',
	},
	'aws-lb': {
		term: 'AWS ALB / NLB',
		def: 'Amazon\'s managed load balancers. ALB (Application LB) works at L7 with HTTP; NLB (Network LB) works at L4 and is extremely fast.',
	},
	maglev: {
		term: 'Maglev / LVS',
		def: 'Software L4 load balancers: Maglev is Google\'s, LVS (Linux Virtual Server) is built into Linux. Both move packets very fast without reading HTTP.',
	},
	'api-gateway': {
		term: 'API gateway',
		def: 'An L7 front door for many backend services. Besides routing, it handles shared jobs like auth checks, rate limiting and logging, so each service doesn\'t have to.',
	},
	'ab-testing': {
		term: 'A/B testing',
		def: 'Showing two versions of something to different groups of users (A and B) and measuring which works better.',
	},
	compression: {
		term: 'Compression',
		def: 'Shrinking data before sending it (e.g. gzip), so fewer bytes travel over the network. The receiver unpacks it.',
	},
	'hash-mod': {
		term: 'hash(key) % N',
		def: 'Turn a key (like a user ID) into a number with a hash function, then take the remainder after dividing by the number of servers N. The same key always lands on the same server.',
		link: '/hld/building-blocks/consistent-hashing/',
	},
	'consistent-hashing': {
		term: 'Consistent hashing',
		def: 'A way to spread keys across servers so that adding or removing one server moves only a small share of keys, instead of reshuffling almost all of them.',
		link: '/hld/building-blocks/consistent-hashing/',
	},
	'noisy-neighbour': {
		term: 'Noisy neighbour',
		def: 'Another program sharing the same physical machine (common in the cloud) that hogs CPU, disk or network, making your server slow for no fault of its own.',
	},
	'gc-pause': {
		term: 'GC pause',
		def: 'Garbage collection: languages like Java and Go periodically clean up unused memory. While they do, the program can freeze for milliseconds to seconds.',
	},
	autoscaling: {
		term: 'Autoscaling',
		def: 'Automatically adding servers when load goes up and removing them when it goes down, based on a measurement like CPU use.',
		link: '/hld/building-blocks/load-balancing/#autoscaling',
	},
	timeout: {
		term: 'Timeout',
		def: 'A limit on how long to wait for a reply. If none comes in time, give up and treat it as a failure instead of waiting forever.',
	},
	session: {
		term: 'Session',
		def: 'What a server remembers about a logged-in user between requests: who they are, what\'s in their cart, and so on.',
	},
	jwt: {
		term: 'JWT',
		def: 'JSON Web Token: a token that carries the user\'s details inside it, signed by the server. Any server can check the signature and trust it without looking anything up.',
	},
	'virtual-ip': {
		term: 'Virtual IP',
		def: 'An IP address not tied to one machine. If the machine holding it dies, a standby machine claims the same IP, so clients never notice.',
	},
	'availability-zone': {
		term: 'Availability zone',
		def: 'A separate data centre (own power, cooling, network) inside a cloud region. Spreading servers across 2–3 zones survives one data centre failing.',
	},
	'back-pressure': {
		term: 'Back-pressure',
		def: 'When a part of the system is overloaded, it pushes back (rejects or slows new work) instead of accepting everything and collapsing.',
	},
	metric: {
		term: 'Metric',
		def: 'A number measured over time, like CPU use, requests per second or error rate, used for dashboards, alerts and autoscaling.',
	},
	'log-scale': {
		term: 'Log scale',
		def: 'A chart scale where each step up means 10× more, not +1. It lets tiny and huge numbers (nanoseconds and milliseconds) fit on one chart.',
	},
	'cpu-cache': {
		term: 'L1 cache',
		def: 'A tiny memory built into the CPU chip itself, the fastest storage in a computer (about 1 nanosecond). L2 and L3 are bigger and a bit slower.',
	},
	'source-of-truth': {
		term: 'Source of truth',
		def: 'The one place whose copy of the data is the correct one. Caches and replicas are copies; if they disagree, the source of truth wins.',
	},
	stale: {
		term: 'Stale data',
		def: 'An old copy that no longer matches the real data, e.g. a cache still showing a price that changed a minute ago.',
	},
	'local-cache': {
		term: 'Caffeine / Guava',
		def: 'Java libraries for an in-process cache: a smart hash map inside your app\'s own memory, with size limits and expiry.',
	},
	varnish: {
		term: 'Varnish',
		def: 'A server that sits in front of a website and caches whole HTTP responses, so repeat page views never reach the app.',
	},
	'cdn-providers': {
		term: 'CloudFront / Akamai',
		def: 'Two large CDN providers: CloudFront is Amazon\'s, Akamai is one of the oldest and biggest independent ones.',
	},
	'buffer-pool': {
		term: 'Buffer pool',
		def: 'The part of a database\'s memory where it keeps recently used chunks of data from disk, so reading them again skips the disk.',
	},
	'feature-flag': {
		term: 'Feature flag',
		def: 'An on/off switch in config that turns a feature on or off without deploying new code, often for some users only.',
	},
	'sorted-set': {
		term: 'Sorted set',
		def: 'A Redis data type: a set of items, each with a score, kept in score order. Perfect for leaderboards ("top 10 players").',
	},
	atomic: {
		term: 'Atomic',
		def: 'Happens completely or not at all, with nothing able to sneak in halfway. An atomic counter increment never loses an update, even with many writers.',
	},
	persistence: {
		term: 'Persistence (snapshots, append-only log)',
		def: 'Saving in-memory data to disk so it survives a restart. A snapshot saves everything every so often; an append-only log writes down every change as it happens.',
	},
	'hash-slots': {
		term: 'Hash slots',
		def: 'Redis Cluster splits the key space into 16,384 numbered slots and assigns slots to nodes. Moving a slot moves its keys, without reshuffling everything.',
	},
	'big-o': {
		term: 'O(1)',
		def: 'Big-O notation for how work grows with data size. O(1) means constant: just as fast with a million items as with ten. O(n) grows with the number of items.',
	},
	'race-condition': {
		term: 'Race condition',
		def: 'A bug where the result depends on which of two things running at the same time finishes first. It works most of the time, then fails unpredictably.',
	},
	cdc: {
		term: 'CDC (change data capture)',
		def: 'Reading a database\'s internal change log and turning every insert, update and delete into an event other systems can react to.',
	},
	'circuit-breaker': {
		term: 'Circuit breaker',
		def: 'If calls to a service keep failing, stop calling it for a while and fail fast instead, giving it time to recover. Like an electrical fuse.',
	},
	'bloom-filter': {
		term: 'Bloom filter',
		def: 'A tiny data structure that answers "is this item in the set?" with either "definitely not" or "probably yes". Uses very little memory.',
		link: '/hld/building-blocks/probabilistic-structures/',
	},
	'batch-job': {
		term: 'Batch job',
		def: 'A program that processes a large amount of data in one go, usually on a schedule (e.g. nightly reports), rather than per user request.',
	},
	'cold-start': {
		term: 'Cold start',
		def: 'A cache (or server) that has just started is empty ("cold"), so every request misses until it fills up ("warms").',
	},
	jitter: {
		term: 'Jitter',
		def: 'A small random amount added to a time (a TTL, a retry delay) so that many things don\'t all happen at exactly the same moment.',
	},
	pop: {
		term: 'Edge location / PoP',
		def: 'Point of presence: one of a CDN\'s many small data centres around the world, close to users. It holds cached copies of your content.',
		link: '/hld/building-blocks/cdn/',
	},
	origin: {
		term: 'Origin',
		def: 'Your own servers, where the original content lives. A CDN fetches from the origin when it doesn\'t have a copy.',
		link: '/hld/building-blocks/cdn/',
	},
	egress: {
		term: 'Egress',
		def: 'Data going out of a network or cloud. Cloud providers charge for egress, so serving lots of video straight from your servers gets expensive.',
	},
	ddos: {
		term: 'DDoS attack',
		def: 'Distributed denial of service: an attacker floods a site with traffic from thousands of machines to knock it offline.',
	},
	waf: {
		term: 'Web application firewall (WAF)',
		def: 'A filter in front of a website that blocks malicious requests, like SQL injection attempts or known attack patterns.',
	},
	etag: {
		term: 'ETag and 304',
		def: 'An ETag is a version label for a response. A cache can ask "still version v7?"; if so, the server replies 304 Not Modified with no body, saving the download.',
	},
	purge: {
		term: 'Purge',
		def: 'Telling a CDN to delete a cached file from all its edges right away, so the next request fetches a fresh copy.',
	},
	'edge-compute': {
		term: 'Edge compute',
		def: 'Running small pieces of your code on the CDN\'s edge servers (e.g. Cloudflare Workers, AWS Lambda@Edge), close to users, instead of on your origin.',
	},
	hls: {
		term: 'HLS / DASH',
		def: 'The two standard formats for streaming video over HTTP: the video is cut into short segment files plus a playlist that lists them.',
	},
	'origin-shield': {
		term: 'Origin shield',
		def: 'An extra CDN cache layer between the edges and your origin. All edges ask the shield, so the origin sees one request per file instead of one per edge.',
	},
	'cache-control': {
		term: 'Cache-Control',
		def: 'An HTTP header that tells browsers and CDNs whether and how long they may cache a response, e.g. max-age=60 means "fresh for 60 seconds".',
	},

	// ── Databases and scaling data ───────────────────────────────────────
	'primary-key': {
		term: 'Primary key',
		def: 'The column that uniquely identifies each row in a table, usually an ID. No two rows can share it.',
	},
	'foreign-key': {
		term: 'Foreign key',
		def: 'A column that holds another table\'s primary key, linking the two, e.g. orders.user_id points at users.id. The database can refuse links to rows that don\'t exist.',
	},
	join: {
		term: 'Join',
		def: 'A SQL query that combines rows from two tables using a shared column, e.g. each order together with its user\'s name.',
	},
	aggregate: {
		term: 'Aggregate',
		def: 'A query that sums up many rows into one answer: COUNT, SUM, AVG, MAX. "Total sales per day" is an aggregate.',
	},
	constraint: {
		term: 'Constraint',
		def: 'A rule the database enforces on every write, e.g. "email must be unique" or "balance can\'t be negative". Bad writes are rejected.',
	},
	'leader-follower': {
		term: 'Primary / leader',
		def: 'In a replicated database, the one copy that accepts writes. The others (replicas, followers, secondaries) copy its changes and serve reads.',
		link: '/hld/building-blocks/replication/',
	},
	dynamodb: {
		term: 'DynamoDB',
		def: 'Amazon\'s fully managed key-value / document database. Scales to huge traffic with steady single-digit-millisecond lookups by key.',
	},
	mongodb: {
		term: 'MongoDB',
		def: 'The most popular document database: stores JSON-like documents with nested fields, no fixed table schema.',
	},
	'nosql-misc': {
		term: 'Other NoSQL stores',
		def: 'Riak (key-value), Couchbase and Firestore (document), HBase, Bigtable and ScyllaDB (wide-column): each is a well-known example of its family. You don\'t need to know them individually.',
	},
	'graph-db': {
		term: 'Neo4j / Neptune',
		def: 'Graph databases: they store nodes (people, accounts) and edges (follows, paid) and are fast at following chains of relationships.',
	},
	elasticsearch: {
		term: 'Elasticsearch / OpenSearch',
		def: 'Search engines that index text so you can search it by words, with typo tolerance and relevance ranking. OpenSearch is the open-source fork of Elasticsearch.',
		link: '/hld/building-blocks/search/',
	},
	'time-series': {
		term: 'Time-series database',
		def: 'A database built for measurements stamped with a time (CPU every 10 s, sensor readings). Examples: InfluxDB, TimescaleDB, Prometheus.',
	},
	'vector-db': {
		term: 'Vector database / embeddings',
		def: 'An embedding is a list of numbers that captures the meaning of a text or image. A vector database stores them and finds the most similar ones fast, used for AI search.',
	},
	iot: {
		term: 'IoT',
		def: 'Internet of Things: devices like sensors, smart meters and trackers that send small readings to a server, often every few seconds.',
	},
	'partition-key': {
		term: 'Partition key',
		def: 'The field that decides which machine (shard) a row lives on. All rows with the same partition key are stored together.',
		link: '/hld/building-blocks/sharding/#the-partition-key',
	},
	'clustering-key': {
		term: 'Clustering / sort key',
		def: 'Within one partition, the field rows are kept sorted by, e.g. message time. Makes "latest 50 messages in this chat" one fast read.',
		link: '/hld/building-blocks/sharding/#compound-keys',
	},
	'full-scan': {
		term: 'Full table scan',
		def: 'The database reads every row to find matches because there is no usable index. Fine for 1,000 rows, very slow for 100 million.',
	},
	'b-tree': {
		term: 'B-tree',
		def: 'A wide, shallow, sorted tree structure most databases use for indexes. Finding any key in a billion rows takes only 3–4 steps.',
		link: '/hld/building-blocks/databases/#b-tree-indexes-the-default',
	},
	page: {
		term: 'Page',
		def: 'The fixed-size block (often 8 KB) a database reads from and writes to disk at a time. Reading one row means reading its whole page.',
	},
	'range-query': {
		term: 'Range query',
		def: 'A query for all values between two bounds, e.g. orders from 1 to 31 January. Easy when data is sorted by that field.',
	},
	'random-io': {
		term: 'Random vs sequential I/O',
		def: 'Sequential: reading or writing data in one continuous run. Random: jumping around the disk. Sequential is much faster, especially on spinning disks.',
	},
	'lsm-tree': {
		term: 'LSM tree',
		def: 'Log-structured merge tree: writes go to memory, then are flushed to disk as new sorted files, never edited in place. Very fast writes; files are merged later.',
		link: '/hld/building-blocks/databases/#lsm-trees-write-optimised',
	},
	compaction: {
		term: 'Compaction',
		def: 'A background job in LSM databases that merges many small sorted files into fewer big ones and throws away old or deleted values.',
	},
	rocksdb: {
		term: 'RocksDB / LevelDB',
		def: 'Embeddable storage engines (libraries, not servers) built on LSM trees. Many databases use RocksDB underneath.',
	},
	selectivity: {
		term: 'Selectivity',
		def: 'How well a column narrows down rows. An email (unique) is highly selective; a status with 3 values isn\'t, so an index on it barely helps.',
	},
	transaction: {
		term: 'Transaction',
		def: 'A group of database operations that succeed or fail together. Either every step happens, or none does.',
		link: '/hld/building-blocks/databases/#transactions-and-acid',
	},
	acid: {
		term: 'ACID',
		def: 'The four guarantees of a database transaction: Atomic (all or nothing), Consistent (rules hold), Isolated (no half-done work visible), Durable (saved means saved).',
		link: '/hld/building-blocks/databases/#transactions-and-acid',
	},
	wal: {
		term: 'Write-ahead log (WAL)',
		def: 'Before changing data, the database writes the change to an append-only log on disk. After a crash, it replays the log, so committed changes are never lost.',
	},
	mvcc: {
		term: 'MVCC',
		def: 'Multi-version concurrency control: an update writes a new version of the row instead of overwriting it, so readers see a stable snapshot and don\'t block writers.',
		link: '/hld/building-blocks/databases/#isolation-levels',
	},
	'write-skew': {
		term: 'Write skew',
		def: 'Two transactions read the same data, then each changes a different row. Each is fine alone, but together they break a rule. Only serializable isolation or explicit locks prevent it.',
		link: '/hld/building-blocks/databases/#isolation-levels',
	},
	'distributed-sql': {
		term: 'Distributed SQL',
		def: 'Databases with SQL and transactions that split and replicate data across many machines on their own: Spanner, CockroachDB, YugabyteDB, Aurora DSQL.',
		link: '/hld/building-blocks/databases/#nosql-four-main-families',
	},
	'concurrent': {
		term: 'Concurrent',
		def: 'Happening at the same time, overlapping. Two users clicking "book" on the same seat within the same millisecond are concurrent requests.',
	},
	lock: {
		term: 'Lock',
		def: 'A marker saying "I\'m using this, wait your turn". While one transaction holds a lock on a row, others that want it must wait.',
	},
	deadlock: {
		term: 'Deadlock',
		def: 'Two transactions each hold a lock the other needs, so both wait forever. Databases detect this and abort one of them.',
	},
	'replication-log': {
		term: 'Replication log',
		def: 'The ordered list of changes a leader sends to its followers. Each follower applies the changes in the same order to stay in sync.',
	},
	'replication-lag': {
		term: 'Replication lag',
		def: 'How far behind a follower is: the delay between a write on the leader and that write showing up on the follower. Usually milliseconds, sometimes seconds.',
		link: '/hld/building-blocks/replication/#replication-lag-and-what-users-notice',
	},
	heartbeat: {
		term: 'Heartbeat',
		def: 'A tiny "I\'m alive" message a node sends every second or so. If heartbeats stop, others assume it has died.',
	},
	'split-brain': {
		term: 'Split brain',
		def: 'Two nodes both believe they are the leader and both accept writes, so the data diverges. Usually caused by a network problem, not a real crash.',
	},
	fencing: {
		term: 'Fencing',
		def: 'Making sure an old leader can no longer write once a new one exists, e.g. by rejecting writes that carry an outdated leader number.',
		link: '/hld/distributed-systems/consensus-and-leaders/',
	},
	'etcd-zk': {
		term: 'etcd / ZooKeeper',
		def: 'Small, very reliable stores used to coordinate other systems: who is leader, which config is current, who holds a lock. They use consensus to never disagree.',
		link: '/hld/distributed-systems/consensus-and-leaders/',
	},
	'managed-db': {
		term: 'Managed database (RDS, Aurora, Cloud SQL)',
		def: 'A database run for you by a cloud provider: they handle backups, replicas, failover and patches. RDS and Aurora are AWS; Cloud SQL is Google Cloud.',
	},
	standby: {
		term: 'Standby',
		def: 'A replica kept up to date and ready to take over as leader if the current leader fails. It usually doesn\'t serve traffic itself.',
	},
	'clock-drift': {
		term: 'Clock drift',
		def: 'Every machine\'s clock runs slightly fast or slow, so two servers can disagree about the current time by milliseconds or more.',
		link: '/hld/distributed-systems/time-and-ordering/',
	},
	crdt: {
		term: 'CRDT',
		def: 'Conflict-free replicated data type: a data structure designed so copies edited separately can always be merged automatically, with the same result everywhere.',
	},
	ot: {
		term: 'Operational transform',
		def: 'The technique behind Google Docs: each edit is an operation (insert "a" at 5), and concurrent operations are adjusted against each other so everyone ends with the same text.',
	},
	'offline-first': {
		term: 'Offline-first app',
		def: 'An app that keeps working without internet, saving changes on the device, and syncs with the server when it reconnects.',
	},
	coordinator: {
		term: 'Coordinator node',
		def: 'In a leaderless database, whichever node receives a request; it forwards the request to the right replicas and collects their answers.',
	},
	quorum: {
		term: 'Quorum',
		def: 'The minimum number of replicas that must agree for an operation to count. A majority quorum of 3 is 2.',
		link: '/hld/building-blocks/replication/#3-leaderless-dynamo-style',
	},
	'merkle-tree': {
		term: 'Merkle tree',
		def: 'A tree of hashes where each parent is the hash of its children. Two replicas compare top hashes first and only dig into parts that differ, so finding differences is cheap.',
	},
	'version-vector': {
		term: 'Version vector',
		def: 'A small list of counters, one per replica, attached to a value. Comparing two vectors tells you if one update came after the other or if they happened concurrently.',
		link: '/hld/distributed-systems/time-and-ordering/',
	},
	backup: {
		term: 'Backup / point-in-time recovery',
		def: 'A saved copy of the data from the past. Point-in-time recovery lets you restore the database to any moment, e.g. one minute before a bad DELETE.',
	},
	scatter: {
		term: 'Scatter-gather',
		def: 'Sending one query to every shard, then merging all their answers. It works, but it\'s slow and gets slower as you add shards.',
	},
	'secondary-index': {
		term: 'Secondary index',
		def: 'An index on a field other than the main key, e.g. orders looked up by seller when they are stored by user.',
	},
	warehouse: {
		term: 'Data warehouse',
		def: 'A separate database built for big analytical queries over all your data (BigQuery, Snowflake, Redshift), kept away from the live app databases.',
	},
	snowflake: {
		term: 'Snowflake ID / UUID',
		def: 'Ways to make unique IDs without a central counter. A Snowflake ID packs a timestamp, a machine number and a sequence into 64 bits; a UUID is a 128-bit random-looking ID.',
		link: '/hld/building-blocks/unique-ids/',
	},
	'auto-increment': {
		term: 'Auto-increment',
		def: 'A database column that gives each new row the next number automatically: 1, 2, 3… Simple on one machine, but separate shards would hand out the same numbers.',
	},
	'multi-tenant': {
		term: 'Multi-tenant SaaS',
		def: 'Software sold as a service where many customer companies ("tenants") share the same system, each seeing only their own data.',
	},
	geohash: {
		term: 'Geohash',
		def: 'A short string that names a rectangle on the map, like "tdr1w". Nearby places share a prefix, so "everything near me" becomes a prefix lookup.',
		link: '/hld/building-blocks/geospatial/',
	},
	'hash-function': {
		term: 'Hash function',
		def: 'A function that turns any input (a string, an ID) into a fixed-size number that looks random. The same input always gives the same number.',
	},
	'binary-search': {
		term: 'Binary search',
		def: 'Finding an item in a sorted list by repeatedly checking the middle and discarding half. A million items take only about 20 steps: O(log n).',
	},
	linearizable: {
		term: 'Linearizable',
		def: 'The strongest consistency: the system behaves as if there is exactly one copy of the data and every operation happens at a single instant.',
		link: '/hld/building-blocks/consistency-and-cap/',
	},
	'network-partition': {
		term: 'Network partition',
		def: 'The network splits so groups of machines can\'t reach each other, though each machine is still running. Each side thinks the other is down.',
		link: '/hld/distributed-systems/failures-and-partitions/',
	},
	spanner: {
		term: 'Spanner',
		def: 'Google\'s globally distributed SQL database. It gives strong consistency across continents, using very precise clocks, at the cost of some write latency.',
	},
	gossip: {
		term: 'Gossip',
		def: 'Nodes pass information to a few random others, who pass it on, like a rumour. Eventually everyone knows, with no central coordinator.',
	},
	secondaries: {
		term: 'Secondaries',
		def: 'MongoDB\'s name for followers: replicas that copy the primary and can serve (possibly slightly stale) reads.',
	},

	// ── Async and reliability ────────────────────────────────────────────
	producer: {
		term: 'Producer / consumer',
		def: 'The producer is the program that puts messages into a queue; the consumer is the one that takes them out and does the work.',
		link: '/hld/building-blocks/message-queues/',
	},
	broker: {
		term: 'Broker',
		def: 'The server that runs the queue: it receives messages from producers, stores them, and hands them to consumers. Kafka, RabbitMQ and SQS are brokers.',
		link: '/hld/building-blocks/message-queues/',
	},
	sqs: {
		term: 'SQS / SNS',
		def: 'Amazon\'s managed messaging services. SQS is a simple work queue; SNS is pub/sub that copies each message to every subscriber.',
	},
	rabbitmq: {
		term: 'RabbitMQ',
		def: 'A popular open-source message broker for job queues, with flexible routing rules and per-message acknowledgements.',
	},
	celery: {
		term: 'Celery',
		def: 'A Python library for running background jobs from a queue (often RabbitMQ or Redis), e.g. sending emails after a signup.',
	},
	'gcp-pubsub': {
		term: 'Google Pub/Sub',
		def: 'Google Cloud\'s managed pub/sub messaging service.',
	},
	'kafka-like': {
		term: 'Kinesis / Pulsar / Redpanda',
		def: 'Alternatives to Kafka for event streams: Kinesis is Amazon\'s managed one, Pulsar is open source from Yahoo, Redpanda is a Kafka-compatible rewrite.',
	},
	'consumer-group': {
		term: 'Consumer group',
		def: 'In Kafka, a team of consumers sharing one job. Each message goes to one member of the group; different groups each get their own copy of every message.',
		link: '/hld/building-blocks/message-queues/#kafka-in-detail',
	},
	'share-group': {
		term: 'Share group',
		def: 'In Kafka 4.2 and later, a group whose consumers can read from the same partition and acknowledge messages one by one, like a normal work queue. Order is not guaranteed.',
		link: '/hld/building-blocks/message-queues/#when-you-want-a-plain-queue-on-kafka',
	},
	retention: {
		term: 'Retention',
		def: 'How long stored messages or data are kept before being deleted, e.g. 7 days.',
	},
	acks: {
		term: 'acks=all',
		def: 'A Kafka producer setting: wait until the message is saved on the leader and all in-sync followers before treating it as sent, so losing one broker loses nothing.',
	},
	dlq: {
		term: 'Dead-letter queue (DLQ)',
		def: 'A side queue where messages go after failing too many times, so they stop blocking the main queue and a human can inspect them.',
		link: '/hld/building-blocks/message-queues/#retries-and-dead-letter-queues',
	},
	'poison-message': {
		term: 'Poison message',
		def: 'A message that makes the consumer fail every time it\'s processed (bad data, a bug). Retrying it forever blocks everything behind it.',
	},
	'consumer-lag': {
		term: 'Consumer lag',
		def: 'How far behind consumers are: the number of messages produced but not yet processed. Growing lag means consumers can\'t keep up.',
	},
	'dual-write': {
		term: 'Dual write',
		def: 'Writing the same change to two systems (a database and a queue) as two separate steps. A crash in between leaves them disagreeing.',
		link: '/hld/building-blocks/message-queues/#the-dual-write-problem',
	},
	outbox: {
		term: 'Outbox pattern',
		def: 'Save the event in an "outbox" table in the same database transaction as the data change; a separate process then publishes outbox rows to the queue. Both happen or neither does.',
		link: '/hld/building-blocks/message-queues/#the-dual-write-problem',
	},
	temporal: {
		term: 'Workflow engine (Temporal, Step Functions)',
		def: 'A service that runs long multi-step processes for you (pay → ship → notify), remembering where each one is, with timers and retries built in.',
	},
	'fire-and-forget': {
		term: 'Fire-and-forget',
		def: 'Send a message and don\'t wait for or check any confirmation. Fast, but if it\'s lost, nobody knows.',
	},
	'load-levelling': {
		term: 'Load levelling',
		def: 'Using a queue as a buffer so a sudden spike of work is processed at a steady rate, instead of overwhelming the workers.',
	},
	otp: {
		term: 'OTP',
		def: 'One-time password: the short code sent by SMS or email to confirm a login or payment. Each SMS costs money, so OTP endpoints are a favourite abuse target.',
	},
	scraping: {
		term: 'Scraping',
		def: 'A bot downloading pages or API data in bulk, e.g. copying all your product prices. Often unwanted and heavy on servers.',
	},
	llm: {
		term: 'LLM',
		def: 'Large language model, like the AI behind chatbots. Each call to a hosted LLM costs money and takes seconds, so they are rate-limited carefully.',
	},
	middleware: {
		term: 'Middleware',
		def: 'Code that runs on every request before (or after) your main handler, e.g. checking auth, logging, or rate limiting, without repeating it in each endpoint.',
	},
	kong: {
		term: 'Kong',
		def: 'A popular open-source API gateway built on Nginx, with plugins for auth, rate limiting and logging.',
	},
	'fail-open': {
		term: 'Fail open vs fail closed',
		def: 'When a safety check itself breaks: fail open = let everything through (stay up, lose protection); fail closed = block everything (stay safe, cause an outage).',
		link: '/hld/building-blocks/rate-limiting/#distributed-rate-limiting',
	},
	downstream: {
		term: 'Downstream / upstream',
		def: 'Downstream: the services your service calls. Upstream: the ones that call you. Requests flow downstream; responses flow back up.',
	},
	lua: {
		term: 'Lua script (in Redis)',
		def: 'A small program sent to Redis that runs as one atomic step: no other command can run in the middle, so check-then-update is safe.',
	},
	thread: {
		term: 'Thread',
		def: 'One line of execution inside a program. A server handles many requests at once by running many threads; each blocked thread is one fewer available for new requests.',
	},
	'side-effect': {
		term: 'Side effect',
		def: 'A change an operation makes in the outside world: charging a card, sending an SMS, writing a row. Reading data has no side effect; these do.',
	},
	'payment-gateways': {
		term: 'Razorpay / Adyen',
		def: 'Payment companies (Razorpay is big in India, Adyen in Europe) whose APIs, like Stripe\'s, use idempotency keys.',
	},
	deadline: {
		term: 'Deadline',
		def: 'An absolute time by which the whole request must finish. Each downstream call gets only the time that\'s left, so nobody works on an answer the user has stopped waiting for.',
	},
	p95: {
		term: 'p95',
		def: '95th percentile: 95 of 100 requests are faster than this. Like p99, a way to describe the slow end of response times.',
	},
	'resilience-libs': {
		term: 'Resilience4j / Polly',
		def: 'Libraries (Java and .NET) that add circuit breakers, retries, timeouts and bulkheads to your code.',
	},
	'service-mesh': {
		term: 'Service mesh (Istio, Envoy)',
		def: 'A proxy placed next to every service that handles retries, timeouts, encryption and metrics for all calls between services, so app code doesn\'t have to.',
	},
	'thread-pool': {
		term: 'Thread pool',
		def: 'A fixed set of threads that tasks borrow and return. When all are busy, new tasks wait, which caps how much one kind of work can grab.',
	},

	// ── Distributed systems ──────────────────────────────────────────────
	'distributed-system': {
		term: 'Distributed system',
		def: 'A system made of several machines that work together over a network. Any machine or link can fail while the rest keep running.',
		link: '/hld/distributed-systems/failures-and-partitions/',
	},
	cluster: {
		term: 'Cluster',
		def: 'A group of machines (nodes) working together as one system, like the 3 or 5 servers that make up one database.',
	},
	node: {
		term: 'Node',
		def: 'One machine (or one process) in a group of machines working together.',
	},
	'false-positive': {
		term: 'False positive',
		def: 'An alarm that\'s wrong: the check says "dead" (or "present") when it isn\'t. A false negative is the opposite: missing something that\'s really there.',
	},
	'phi-accrual': {
		term: 'Phi accrual detector',
		def: 'A failure detector that learns how late heartbeats normally are on each link and reports a suspicion level, instead of using one fixed timeout.',
	},
	lease: {
		term: 'Lease',
		def: 'A lock that expires on its own after a set time unless renewed. If the holder crashes, the lease runs out and someone else can take over.',
		link: '/hld/distributed-systems/consensus-and-leaders/#distributed-locks',
	},
	epoch: {
		term: 'Term / epoch',
		def: 'A number that goes up by one every time a new leader is chosen. A message carrying an older number came from an old leader and can be ignored.',
	},
	consensus: {
		term: 'Consensus',
		def: 'Getting a group of machines to agree on one value (like "who is leader") even when some crash or messages are delayed. Done by majority vote.',
		link: '/hld/distributed-systems/consensus-and-leaders/',
	},
	raft: {
		term: 'Raft',
		def: 'The most widely used consensus algorithm, designed to be easy to understand. Nodes elect a leader by majority vote and the leader copies a log to the rest.',
		link: '/hld/distributed-systems/consensus-and-leaders/#raft-in-one-picture',
	},
	consul: {
		term: 'Consul',
		def: 'A HashiCorp tool for service discovery and configuration, built on Raft, often used like etcd or ZooKeeper.',
	},
	cockroachdb: {
		term: 'CockroachDB',
		def: 'A distributed SQL database inspired by Spanner: it spreads data across many machines and uses Raft to keep copies consistent.',
	},
	kraft: {
		term: 'KRaft',
		def: 'Kafka\'s built-in Raft-based consensus, which replaced its older dependence on ZooKeeper for managing the cluster.',
	},
	vm: {
		term: 'VM (virtual machine)',
		def: 'A software computer running on a real one. Cloud servers are usually VMs; they can be paused, moved or slowed by the host without warning.',
	},
	zxid: {
		term: 'zxid',
		def: 'ZooKeeper\'s transaction ID: a number that always increases, so it can be used as a fencing token.',
	},
	redlock: {
		term: 'Redlock',
		def: 'An algorithm for a distributed lock across several Redis servers. Popular, but criticised because it relies on clocks and timing behaving well.',
	},
	ntp: {
		term: 'NTP',
		def: 'Network Time Protocol: how computers set their clocks from time servers over the internet. Keeps clocks close, but never perfectly equal.',
	},
	'wall-clock': {
		term: 'Wall clock vs monotonic clock',
		def: 'The wall clock tells the date and time and can jump (even backwards) when corrected. A monotonic clock only counts forward, so it is the right one for measuring durations.',
	},
	causality: {
		term: 'Causality',
		def: 'One event could have caused another, e.g. a reply depends on the message it answers. Causal order means causes always appear before their effects.',
	},
	lamport: {
		term: 'Lamport timestamp',
		def: 'A counter each node keeps and bumps on every event and message. It gives an order that never puts an effect before its cause, without trusting clocks.',
		link: '/hld/distributed-systems/time-and-ordering/#lamport-timestamps-order-without-clocks',
	},
	'vector-clock': {
		term: 'Vector clock',
		def: 'One counter per node, attached to each version of a value. Comparing two vector clocks tells you whether one version came after the other or whether they were concurrent.',
		link: '/hld/distributed-systems/time-and-ordering/#vector-clocks-detecting-concurrency',
	},
	hlc: {
		term: 'Hybrid logical clock',
		def: 'A timestamp made of real time plus a small counter. It stays close to the wall clock but never puts an effect before its cause.',
		link: '/hld/distributed-systems/time-and-ordering/#hybrid-logical-clocks-close-to-real-time-safe-for-causality',
	},
	truetime: {
		term: 'TrueTime',
		def: 'Google\'s clock system using GPS and atomic clocks in every data centre. It knows its own error bound, which lets Spanner order transactions globally.',
	},
	siblings: {
		term: 'Siblings',
		def: 'Two versions of the same value kept side by side because they were written concurrently and neither clearly wins. The app merges them later.',
	},
	'state-machine': {
		term: 'State machine',
		def: 'A process that is always in one named state (PENDING, PAID, SHIPPED) and moves between states by fixed rules. Easy to reason about and resume after a crash.',
	},
	compensation: {
		term: 'Compensating action',
		def: 'A new step that undoes the effect of an earlier completed step, like a refund for a charge. It doesn\'t erase history; it reverses the outcome.',
		link: '/hld/distributed-systems/distributed-transactions/#sagas',
	},
	saga: {
		term: 'Saga',
		def: 'A long operation split into steps, each committed on its own. If a later step fails, earlier ones are undone with compensating actions.',
		link: '/hld/distributed-systems/distributed-transactions/#sagas',
	},
	'two-phase-commit': {
		term: 'Two-phase commit (2PC)',
		def: 'A coordinator asks every database to prepare (lock and promise), then tells all to commit only if all said yes. Correct, but everything waits if the coordinator dies.',
		link: '/hld/distributed-systems/distributed-transactions/#two-phase-commit-2pc',
	},
	relay: {
		term: 'Relay / poller',
		def: 'A small background process that repeatedly checks a table (polls) for new rows and passes them on, e.g. publishing outbox events to Kafka.',
	},
	watchdog: {
		term: 'Watchdog',
		def: 'A timer that restarts or shuts down a machine if it stops checking in, so a stuck node can\'t keep acting.',
	},

	// ── Specialised storage ──────────────────────────────────────────────
	'page-split': {
		term: 'Page split',
		def: 'When a B-tree page is full and a new key must go in the middle, the database splits the page in two. Random IDs cause many splits; increasing IDs just add to the end.',
	},
	rfc: {
		term: 'RFC',
		def: 'Request for Comments: the official numbered documents that define internet standards, like RFC 9562 for UUIDs.',
	},
	ulid: {
		term: 'ULID',
		def: 'A 128-bit ID format with a timestamp first and randomness after, written as 26 characters. Same idea as UUIDv7, but older.',
	},
	'custom-epoch': {
		term: 'Custom epoch',
		def: 'The starting moment a timestamp counts from. Unix time counts from 1 January 1970; Snowflake counts from a recent date to make the 41 bits last longer.',
	},
	bits: {
		term: 'Bits (64-bit, 128-bit)',
		def: 'A bit is a single 0 or 1. A 64-bit number can hold about 18 quintillion values; it is the normal size of an integer in databases and code.',
	},
	base62: {
		term: 'Base62',
		def: 'Writing a number using 62 symbols (0–9, a–z, A–Z) instead of 10 digits, so it becomes much shorter: a 13-digit number fits in 7 characters.',
	},
	sha256: {
		term: 'SHA-256',
		def: 'A cryptographic hash function: turns any data into a 256-bit fingerprint. Tiny changes give a totally different fingerprint, and two different inputs practically never match.',
	},
	salt: {
		term: 'Salt',
		def: 'Extra random data mixed into the input before hashing, so the same input can give a different hash (useful to retry after a collision).',
	},
	'block-cipher': {
		term: 'Block cipher',
		def: 'An encryption function that scrambles a fixed-size number into another number of the same size, reversibly. Handy for turning sequential IDs into random-looking ones.',
	},
	blob: {
		term: 'Blob',
		def: 'Binary large object: a file treated as one lump of bytes, like a photo, video or PDF.',
		link: '/hld/building-blocks/object-storage/',
	},
	metadata: {
		term: 'Metadata',
		def: 'Data about data: for a photo, its owner, size, upload time and where it is stored, but not the image bytes themselves.',
	},
	'object-stores': {
		term: 'GCS / Azure Blob / R2 / Ceph / Garage',
		def: 'Object storage like S3: Google Cloud Storage, Microsoft Azure Blob Storage and Cloudflare R2 are services; Ceph and Garage are open-source software you run yourself. (MinIO was the usual self-hosted choice, but its open-source repository was archived in 2026.)',
	},
	'erasure-coding': {
		term: 'Erasure coding',
		def: 'Splitting data into pieces plus extra "parity" pieces, so any few lost pieces can be rebuilt from the rest. As safe as several full copies, using much less space.',
	},
	'presigned-url': {
		term: 'Pre-signed URL',
		def: 'A temporary link your server creates and signs, allowing whoever has it to upload or download one specific file directly from object storage for a few minutes.',
		link: '/hld/building-blocks/object-storage/#uploading-dont-proxy-bytes-through-your-servers',
	},
	checksum: {
		term: 'Checksum',
		def: 'A short value computed from data (often a hash). If the data changes or gets corrupted, the checksum no longer matches.',
	},
	tus: {
		term: 'tus',
		def: 'An open protocol for resumable file uploads over HTTP: the client can ask how much arrived and continue from there.',
	},
	manifest: {
		term: 'Manifest',
		def: 'A list describing what makes up something bigger, e.g. the ordered chunk hashes that together form one file.',
	},
	transcoding: {
		term: 'Transcoding',
		def: 'Converting a video (or audio) into other formats, sizes or quality levels, e.g. turning one 4K upload into 1080p, 720p and 480p versions.',
	},
	ocr: {
		term: 'OCR',
		def: 'Optical character recognition: reading the text out of an image, like a photo of a menu or a scanned receipt.',
	},
	'inverted-index': {
		term: 'Inverted index',
		def: 'A map from each word to the list of documents containing it, like the index at the back of a book. The core of every search engine.',
		link: '/hld/building-blocks/search/#the-inverted-index',
	},
	stemming: {
		term: 'Stemming',
		def: 'Cutting words down to a common root so variants match: "pizzas" → "pizza", "running" → "run".',
	},
	'tf-idf': {
		term: 'TF-IDF / BM25',
		def: 'Standard formulas for text relevance: a document scores higher if it mentions the search word often (term frequency) and the word is rare overall (inverse document frequency). BM25 is the improved version.',
	},
	lucene: {
		term: 'Lucene / Solr',
		def: 'Lucene is the Java library that does the actual indexing and searching inside Elasticsearch, OpenSearch and Solr. Solr is another search server built on it.',
	},
	'near-real-time': {
		term: 'Near-real-time',
		def: 'Not instant, but within about a second. A new document in Elasticsearch becomes searchable after the next refresh.',
	},
	ngram: {
		term: 'N-grams / edge n-grams',
		def: 'Pieces of a word of length n. Edge n-grams are the beginnings: "pizza" → p, pi, piz, pizz, pizza. Indexing them makes prefix search fast.',
	},
	trie: {
		term: 'Trie (prefix tree)',
		def: 'A tree where each step down adds one letter, so all words starting with "piz" sit under the same branch. Perfect for autocomplete.',
	},
	'top-k': {
		term: 'Top-K',
		def: 'The K largest or most frequent items, e.g. the 10 most-used hashtags. Usually kept with a heap.',
	},
	debounce: {
		term: 'Debounce',
		def: 'Wait until the user stops typing for a moment (say 100 ms) before sending a request, instead of sending one on every keystroke.',
	},
	'nearest-neighbour': {
		term: 'Nearest neighbour / HNSW',
		def: 'Finding the items closest to a query vector. HNSW is a popular index that finds approximate nearest neighbours very fast by hopping through a layered graph.',
	},
	pgvector: {
		term: 'pgvector',
		def: 'A Postgres extension that adds a vector column type and similarity search, so you can do AI-style search inside your normal database.',
	},
	debezium: {
		term: 'Debezium',
		def: 'An open-source CDC tool: it reads a database\'s change log and publishes every change as an event, usually to Kafka.',
	},
	heap: {
		term: 'Heap',
		def: 'A data structure that always gives you the smallest (or largest) item quickly. A small heap of size K keeps a running top-K.',
	},
	sstable: {
		term: 'SSTable',
		def: 'Sorted string table: one of the sorted, never-edited files an LSM-tree database writes to disk.',
		link: '/hld/building-blocks/databases/#lsm-trees-write-optimised',
	},
	'cuckoo-filter': {
		term: 'Counting Bloom / cuckoo filter',
		def: 'Variants of the Bloom filter that also support removing items, at a small cost in memory.',
	},
	hyperloglog: {
		term: 'HyperLogLog',
		def: 'A tiny structure (about 12 KB) that estimates how many distinct items it has seen, within 1–2%, even for billions of items.',
		link: '/hld/building-blocks/probabilistic-structures/#hyperloglog-counting-unique-things',
	},
	sketch: {
		term: 'Sketch',
		def: 'A small summary of a large stream of data that answers one question approximately, like "how many distinct users?" or "how often did X appear?".',
	},
	'olap-engines': {
		term: 'BigQuery / Druid / Presto',
		def: 'Systems for fast analytical queries over huge datasets: BigQuery is Google\'s warehouse, Druid is built for real-time analytics, Presto (Trino) queries data where it lives.',
	},
	'skip-list': {
		term: 'Skip list',
		def: 'A sorted linked list with extra "express lane" links that skip ahead, giving fast search, insert and delete. Redis sorted sets use one.',
	},
	percentile: {
		term: 'Percentile',
		def: 'The value below which a given share of measurements fall. The 99th percentile (p99) of latency: 99% of requests were faster.',
	},
	'data-stream': {
		term: 'Data stream',
		def: 'Data that keeps arriving one item at a time with no fixed end, like clicks or GPS pings. You process it as it flows, without storing it all first.',
	},
	'lat-lng': {
		term: 'Latitude / longitude',
		def: 'The two numbers that pin a point on Earth: latitude is north–south (−90 to 90), longitude is east–west (−180 to 180).',
	},
	base32: {
		term: 'Base32',
		def: 'Writing data with 32 symbols (digits and letters). Geohash uses it so each character stands for 5 bits of location.',
	},
	quadtree: {
		term: 'Quadtree',
		def: 'A tree that splits a square map area into 4 smaller squares, and splits crowded squares again, so dense areas get small cells and empty areas keep big ones.',
		link: '/hld/building-blocks/geospatial/#quadtree-cells-that-adapt-to-density',
	},
	's2-h3': {
		term: 'S2 / H3',
		def: 'Systems that divide the whole globe into numbered cells at many sizes. S2 (Google) uses squares on a cube; H3 (Uber) uses hexagons.',
		link: '/hld/building-blocks/geospatial/#s2-and-h3-cells-on-a-sphere',
	},
	'space-filling-curve': {
		term: 'Space-filling curve',
		def: 'A line that winds through every cell of a 2-D grid, so each cell gets a 1-D number and nearby cells usually get nearby numbers.',
	},
	postgis: {
		term: 'PostGIS',
		def: 'A Postgres extension for geographic data: shapes, distances, "within 3 km" queries and map-aware indexes (R-tree / GiST).',
	},
	'r-tree': {
		term: 'R-tree / GiST',
		def: 'Indexes for 2-D shapes: they group nearby objects into nested bounding boxes, so a map query only checks boxes that overlap it. GiST is Postgres\'s framework for them.',
	},
	eta: {
		term: 'ETA',
		def: 'Estimated time of arrival: how long until a driver or order arrives, based on road distance and traffic, not straight-line distance.',
	},

	// ── Low-level design ─────────────────────────────────────────────────
	uml: {
		term: 'UML',
		def: 'Unified Modeling Language: a standard way of drawing classes as boxes and their relationships as different arrows. Interviews only need the basics.',
		link: '/lld/foundations/oop/#relationships-between-classes',
	},
	coupling: {
		term: 'Coupling',
		def: 'How much one piece of code depends on the details of another. Tight coupling means changing one breaks the other; loose coupling lets you change them separately.',
	},
	interface: {
		term: 'Interface',
		def: 'A list of methods a class promises to have, with no code inside. Any class that "implements" it can be used wherever the interface is expected.',
		link: '/lld/foundations/oop/#2-abstraction-show-what-hide-how',
	},
	enum: {
		term: 'Enum',
		def: 'A type with a fixed list of named values, like VehicleType { BIKE, CAR, TRUCK }. Safer than strings, because typos don\'t compile.',
	},
	'dependency-injection': {
		term: 'Dependency injection',
		def: 'Passing the objects a class needs into it (usually through the constructor) instead of the class creating them itself. Makes swapping and testing easy.',
	},
	solid: {
		term: 'SOLID',
		def: 'Five design principles for code that\'s easy to change: Single responsibility, Open/closed, Liskov substitution, Interface segregation, Dependency inversion.',
	},
	srp: {
		term: 'Single Responsibility Principle',
		def: 'A class should have one job, and so only one reason to change. The "S" in SOLID.',
	},
	ocp: {
		term: 'Open/Closed Principle',
		def: 'Code should be open for extension but closed for modification: add new behaviour by adding a class, not by editing working code. The "O" in SOLID.',
	},
	lsp: {
		term: 'Liskov Substitution Principle',
		def: 'A child class must work anywhere its parent is expected, without surprising the caller. The "L" in SOLID.',
	},
	'design-pattern': {
		term: 'Design pattern',
		def: 'A named, reusable solution to a common design problem, like Strategy (swap an algorithm) or Observer (notify listeners of changes).',
	},
	'strategy-pattern': {
		term: 'Strategy pattern',
		def: 'Put a changeable rule (pricing, sorting, routing) behind an interface, with one class per variant. The main code calls the interface and never changes when rules do.',
	},
	'factory-pattern': {
		term: 'Factory pattern',
		def: 'One method or class whose job is creating the right kind of object from some input, e.g. a Vehicle from a type string.',
	},
	'singleton-pattern': {
		term: 'Singleton pattern',
		def: 'A class that allows only one instance in the whole program. Convenient, but it acts like a global variable and makes testing harder.',
	},
	'observer-pattern': {
		term: 'Observer pattern',
		def: 'Objects subscribe to another object and are notified when it changes, like display boards updating when a parking spot is taken.',
	},
	'thread-safe': {
		term: 'Thread-safe',
		def: 'Code that works correctly even when many threads call it at the same time, usually thanks to locks or atomic operations.',
	},
	cas: {
		term: 'Compare-and-set (CAS)',
		def: 'An atomic operation: "if the value is still X, set it to Y", done in one step that no other thread can interrupt. A lock-free way to claim something.',
	},
	repository: {
		term: 'Repository',
		def: 'A class that hides how data is stored (in memory, a database…) behind simple methods like save() and findById(), so the storage can be swapped.',
	},
	'machine-coding': {
		term: 'Machine coding round',
		def: 'An LLD interview format, common in India, where you write complete, runnable code for a small system in 90–120 minutes.',
	},
	upi: {
		term: 'UPI',
		def: 'Unified Payments Interface: India\'s instant bank-to-bank payment system, used by apps like GPay, PhonePe and Paytm.',
	},
	exception: {
		term: 'Exception',
		def: 'An error object a method "throws" to say something went wrong; the caller can catch it and react, instead of checking for null or special values.',
	},
	'abstract-class': {
		term: 'Abstract class',
		def: 'A class you can\'t create objects of directly. It can hold shared code and declare "abstract" methods that each child class must fill in.',
		link: '/lld/foundations/oop/#interface-vs-abstract-class',
	},
	whiteboard: {
		term: 'Excalidraw / Miro',
		def: 'Online whiteboards where you draw boxes and arrows together during a remote interview.',
	},
	'sde-levels': {
		term: 'SDE-2 / SDE-3',
		def: 'Common job levels for software engineers: SDE-1 is entry level (new grad), SDE-2 is mid-level, SDE-3 is senior. Names vary by company.',
	},

	// ── Networking ───────────────────────────────────────────────────────
	'ip-address': {
		term: 'IP address',
		def: 'The number that identifies a machine on a network, like a postal address. IPv4 looks like 203.0.113.7; IPv6 is longer, like 2001:db8::7.',
		link: '/hld/foundations/basics/',
	},
	ipv6: {
		term: 'IPv4 and IPv6',
		def: 'Two formats of IP address. IPv4 (203.0.113.7) has only about 4 billion addresses, which ran out, so IPv6 (2001:db8::7) was made with vastly more.',
	},
	port: {
		term: 'Port',
		def: 'A number (0–65535) that picks which program on a machine gets the data. The IP finds the building; the port finds the flat. HTTPS uses 443, Postgres 5432.',
		link: '/hld/foundations/basics/',
	},
	packet: {
		term: 'Packet',
		def: 'A small chunk of data (usually up to ~1,500 bytes) sent across the network on its own. Big messages are cut into many packets and put back together at the other end.',
		link: '/hld/foundations/basics/',
	},
	protocol: {
		term: 'Protocol',
		def: 'An agreed set of rules for how two machines talk: what to send, in what order, and what each message means. TCP, TLS and HTTP are protocols.',
		link: '/hld/foundations/basics/',
	},
	connection: {
		term: 'Connection',
		def: 'An ongoing conversation set up between two machines (with TCP), so they can keep sending data back and forth without introducing themselves every time.',
	},
	'round-trip': {
		term: 'Round trip (RTT)',
		def: 'Sending a message and getting the reply back. Its time (RTT, round-trip time) depends mostly on distance: Mumbai to Virginia is ~200 ms.',
	},
	handshake: {
		term: 'Handshake',
		def: 'A few setup messages two machines exchange before the real data, to agree to talk and on how. Each handshake costs at least one round trip.',
	},
	isp: {
		term: 'ISP',
		def: 'Internet Service Provider: the company that connects you to the internet, like Jio, Airtel or your broadband provider.',
	},
	dns: {
		term: 'DNS',
		def: 'Domain Name System: the internet\'s phone book. It turns a name like example.com into an IP address.',
		link: '/hld/foundations/networking/',
	},
	resolver: {
		term: 'DNS resolver',
		def: 'The server that looks up a domain name for you, asking other DNS servers if it needs to, and caches the answer. Usually run by your ISP, or public ones like Google\'s 8.8.8.8 or Cloudflare\'s 1.1.1.1.',
	},
	ttl: {
		term: 'TTL',
		def: 'Time to live: how many seconds an answer may be cached before it must be asked for again. A TTL of 300 means "remember this for 5 minutes".',
	},
	'root-server': {
		term: 'Root server',
		def: 'The top of the DNS tree. It doesn\'t know any website\'s address, only which servers handle each ending (.com, .in, .org…).',
	},
	tld: {
		term: 'TLD',
		def: 'Top-level domain: the last part of a name, like .com, .in or .org. Each TLD has its own servers that know who handles every domain under it.',
	},
	authoritative: {
		term: 'Authoritative name server',
		def: 'The DNS server that actually holds the records for a domain. The domain owner controls it (often through a provider like Cloudflare or Route 53).',
	},
	'dns-record': {
		term: 'DNS record',
		def: 'One entry in DNS, like "shop.example.com has IP 203.0.113.7". Different record types (A, CNAME, MX…) store different kinds of facts.',
	},
	geodns: {
		term: 'GeoDNS',
		def: 'DNS that gives different answers depending on where the user is, so each user gets the IP of the nearest region.',
	},
	route53: {
		term: 'Route 53',
		def: 'Amazon Web Services\' (AWS) DNS service. Lets you host a domain\'s records with features like GeoDNS and health checks.',
	},
	cloudflare: {
		term: 'Cloudflare',
		def: 'A large company that sits in front of many websites, providing a CDN, DNS, DDoS protection and the public DNS resolver 1.1.1.1.',
	},
	anycast: {
		term: 'Anycast',
		def: 'Many servers in different places share the same IP address, and the internet routes each user to the closest one. CDNs and public DNS use it.',
	},
	spf: {
		term: 'SPF',
		def: 'Sender Policy Framework: a TXT record listing which servers may send email for a domain, so others can spot forged email.',
	},
	tcp: {
		term: 'TCP',
		def: 'Transmission Control Protocol: delivers data reliably and in order. It sets up a connection first and re-sends anything that gets lost. Used by the web, APIs and databases.',
		link: '/hld/foundations/networking/#tcp-vs-udp',
	},
	udp: {
		term: 'UDP',
		def: 'User Datagram Protocol: just sends packets, no setup and no re-sending. Faster and lighter than TCP, but packets can get lost or arrive out of order.',
		link: '/hld/foundations/networking/#tcp-vs-udp',
	},
	ack: {
		term: 'ACK (acknowledgement)',
		def: 'A short reply that says "I got it". TCP\'s receiver sends ACKs so the sender knows what arrived and what must be re-sent.',
	},
	'congestion-control': {
		term: 'Flow and congestion control',
		def: 'TCP slowing itself down so it doesn\'t flood a slow receiver (flow control) or a busy network (congestion control).',
	},
	tls: {
		term: 'TLS',
		def: 'Transport Layer Security: encrypts data between two machines and proves the server is who it says it is. HTTPS is HTTP sent over TLS.',
		link: '/hld/foundations/networking/#tls-the-s-in-https',
	},
	encryption: {
		term: 'Encryption',
		def: 'Scrambling data with a secret key so only someone with the matching key can read it.',
	},
	certificate: {
		term: 'Certificate',
		def: 'A digital ID card for a website. It says "this key belongs to shop.example.com" and is signed by a certificate authority that browsers trust.',
	},
	ca: {
		term: 'Certificate authority (CA)',
		def: 'A trusted organisation (like Let\'s Encrypt or DigiCert) that checks you own a domain and signs your certificate. Browsers ship with a list of CAs they trust.',
	},
	'tls-termination': {
		term: 'TLS termination',
		def: 'The point where encrypted HTTPS traffic is decrypted, usually the load balancer. Behind it, traffic travels inside your private network.',
	},
	http: {
		term: 'HTTP',
		def: 'HyperText Transfer Protocol: the request/response format of the web. A client sends "GET /page", the server replies "200 OK" plus the content.',
		link: '/hld/foundations/networking/#http11-vs-http2-vs-http3',
	},
	https: {
		term: 'HTTPS',
		def: 'HTTP sent over an encrypted TLS connection. The padlock in the browser.',
	},
	'http-method': {
		term: 'HTTP method',
		def: 'The verb of a request: GET reads, POST creates, PUT replaces, PATCH changes part of something, DELETE removes.',
		link: '/hld/foundations/apis/',
	},
	'http-headers': {
		term: 'Headers',
		def: 'Extra key-value lines sent with an HTTP request or response, like "Content-Type: application/json" or "Authorization: Bearer <token>".',
	},
	'http-body': {
		term: 'Body',
		def: 'The main content of an HTTP request or response, e.g. the JSON you send when creating a tweet, or the HTML of a page.',
	},
	multiplexing: {
		term: 'Multiplexing',
		def: 'Sending many requests over one connection at the same time, interleaved in small pieces, instead of one after another.',
	},
	stream: {
		term: 'Stream',
		def: 'In HTTP/2 and HTTP/3: one request and its response, travelling inside a shared connection alongside many others.',
	},
	'header-compression': {
		term: 'HPACK / QPACK',
		def: 'Header compression for HTTP/2 (HPACK) and HTTP/3 (QPACK). Headers repeated on every request are sent once and then referred to by a short number.',
	},
	quic: {
		term: 'QUIC',
		def: 'A newer transport protocol built on UDP. It gives TCP-like reliability per stream plus built-in encryption, with a faster setup. HTTP/3 runs on it.',
	},
	webrtc: {
		term: 'WebRTC',
		def: 'The browser technology for live audio and video calls (used by Google Meet and many others). It sends media over UDP.',
	},
	'keep-alive': {
		term: 'Keep-alive',
		def: 'Leaving a connection open after a response so the next request can reuse it, instead of doing the handshakes again.',
	},
	'connection-pool': {
		term: 'Connection pool',
		def: 'A set of already-open connections that requests borrow and hand back, so no request pays the cost of opening a new one.',
	},
	'head-of-line': {
		term: 'Head-of-line blocking',
		def: 'When one stuck item at the front of a line holds up everything behind it, like one slow car on a single-lane road.',
	},
};

/** Look up a term, throwing at build time if the key is wrong, so typos never ship. */
export function glossary(key) {
	const entry = GLOSSARY[key];
	if (!entry) throw new Error(`Unknown glossary term "${key}". Add it to src/data/glossary.mjs.`);
	return entry;
}
