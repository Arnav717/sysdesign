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
