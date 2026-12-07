# System Design Course — Plan

A personal HLD + LLD interview course, built as a fast, dark-themed site with animated, interactive explanations.

---

## 1. Research: what exists and what's worth copying (as features, not content)

| Resource | Strong at | Paid features to rebuild ourselves (free) |
|---|---|---|
| **AlgoMaster** (algomaster.io) | LLD course (10 sections, 118 chapters: OOP → principles → patterns → problems), code in Java/Python/C++/C#/Go/TS, animated video lessons, 50+ HLD questions | LLD practice mode, multi-language code tabs, roadmap with difficulty/access filters |
| **Hello Interview** | Problem breakdowns (~26), "System Design in a Hurry", interview-oriented depth levels (mid/senior/staff) | Guided practice step-by-step, AI feedback per stage, question library, AI tutor |
| **ByteByteGo** (Alex Xu) | Best diagrams in the space, beginner friendly. Vol 1 depth is right for interviews; Vol 2 goes deeper than most interviews need (Blind consensus) | Animated/visual explanations, OOD + ML + GenAI system design tracks |
| **DesignGurus / Educative "Grokking"** | Classic structured course, OOD/LLD course | Structured roadmap, quizzes, playgrounds |
| **Exponent** | Mock interviews | Mock interview mode with rubric |
| **System Design Primer** (GitHub, free) | Breadth of fundamentals, Anki flashcards | Flashcards / spaced repetition |
| **DDIA** (book) | Most endorsed deep reference on Blind | Source for our deep-dive sections |

**Takeaways**
- No single source covers HLD + LLD + interactive viz + company tags well. Gap = our site.
- Static diagrams are the norm. **Step-through animations + simulators** are the differentiator.
- Interview framing matters as much as concepts: every problem follows one fixed answer framework.
- 2026 trend: LLM/AI infra prompts (serve an LLM, RAG pipeline) now show up in general SWE loops → include.
- Rule: write all content ourselves from public knowledge + books. Rebuild paid *features*, never copy paid *content*.

---

## 2. Tech stack

| Layer | Pick | Why |
|---|---|---|
| Framework | **Astro 5 + Starlight** | Zero JS by default, MDX, built-in sidebar/search/dark mode/i18n. Fastest route to a good reading site. Override any component when we outgrow defaults. |
| Interactive islands | **React** (via `@astrojs/react`, `client:visible`) | Biggest ecosystem for what we need: React Flow, Motion. JS only loads where a widget is on screen. |
| Animation | **Motion** (`motion/react`) + plain SVG | Packet-flow / step animations. CSS for small stuff. |
| 3D | **React Three Fiber + drei** (`client:only`) | 3D models where space helps: hash ring, latency tower, replication, sharding, CDN globe. |
| Diagrams | **React Flow (@xyflow/react)** for interactive architecture diagrams; **Mermaid** (build-time, `rehype-mermaid`) for quick static ones | |
| Search | **Pagefind** (ships with Starlight) | Static, no server. |
| Code | Starlight `<Tabs syncKey="lang">` + Expressive Code | Pick Java once → every LLD snippet switches. |
| State (progress, flashcards, notes) | `localStorage` via tiny store (nanostores) | No backend for v1. |
| Hosting | **devdoq server** (nginx, static files) at `sysdesign.vontrix.dev` | Already running nginx + certbot. `scripts/deploy.sh` builds + rsyncs. |
| View counter | `server/views.py` (stdlib Python + SQLite, systemd, behind nginx `/api/views`) | Per-page + per-track counts, no personal data stored. |
| Pkg manager | pnpm | already installed |

Alternatives considered: **Fumadocs** (Next.js — heavier, only if we want SSR/auth later), **VitePress** (Vue only), **custom Astro without Starlight** (more design freedom, more work — revisit if Starlight feels limiting).

---

## 3. Site structure (information architecture)

```
/                         Landing: roadmap, progress ring, "continue where you left off"
/start/                   How to use this course, study plans (2 / 4 / 8 week)
/interview-framework/     The answer framework (HLD + LLD), rubric, timing
/hld/fundamentals/...     Concepts
/hld/problems/...         Problem breakdowns
/lld/fundamentals/...     OOP, SOLID, UML, patterns, concurrency
/lld/problems/...         Problem breakdowns with code
/questions/               Question bank: filter by company / type / difficulty / frequency / status
/companies/[slug]/        Per-company page: what they ask, format, round style
/playground/              All simulators in one place
/flashcards/              Spaced repetition review
/cheatsheets/             Numbers to know, patterns, tradeoff tables, last-24h revision sheet
```

---

## 4. Content outline

### 4.1 Interview framework (do first; every problem uses it)
- **HLD:** Requirements (functional / non-functional) → Estimates → API → Data model → High-level design → Deep dives → Bottlenecks & tradeoffs → Wrap-up
- **LLD:** Clarify requirements → Entities & relationships → Class diagram → Patterns → Code core flows → Concurrency / edge cases → Extensibility

### 4.2 HLD fundamentals
1. Networking: DNS, TCP/UDP, HTTP/1.1/2/3, REST vs gRPC vs GraphQL, WebSockets vs SSE vs long polling
2. Back-of-envelope estimation + latency numbers
3. Load balancing (L4/L7, algorithms), reverse proxy, API gateway
4. Caching (strategies, eviction, invalidation, stampede), CDN
5. Databases: SQL vs NoSQL, indexes (B-tree, LSM), transactions & isolation levels
6. Replication (leader/follower, multi-leader, leaderless, quorum)
7. Partitioning / sharding, consistent hashing, hotspots
8. CAP, PACELC, consistency models
9. Message queues & streams (Kafka, delivery semantics, consumer groups), pub/sub
10. Rate limiting algorithms
11. Idempotency, retries, backoff, circuit breaker
12. Distributed transactions: 2PC, saga, outbox
13. Consensus & coordination: Raft, leader election, distributed locks
14. Unique ID generation (Snowflake, UUIDv7)
15. Probabilistic structures: Bloom filter, HyperLogLog, count-min sketch
16. Geospatial: geohash, quadtree, S2
17. Search: inverted index, Elasticsearch basics
18. Blob/object storage, chunked upload
19. Observability: logs, metrics, tracing
20. Security basics: authN/Z, OAuth, JWT, encryption
21. AI infra: LLM serving, batching, KV cache, RAG pipeline, vector DBs

### 4.3 HLD problems (initial set, ~25)
URL shortener · Rate limiter · Key-value store · Distributed cache · Unique ID generator · News feed (Twitter/FB) · Chat (WhatsApp) · Notification system · Instagram · YouTube/Netflix · Dropbox/Google Drive · Uber/ride hailing · Yelp/proximity search · Ticketmaster/BookMyShow · Hotel booking · Web crawler · Search autocomplete · Top-K / leaderboard · Ad click aggregator · Payment system · Google Docs (collab editing) · Distributed job scheduler · Metrics/monitoring system · Stock exchange · LLM serving platform

### 4.4 LLD fundamentals
OOP pillars · Composition vs inheritance · SOLID · DRY/KISS/YAGNI · UML class + sequence diagrams · Design patterns (interview-relevant ~15: Singleton, Factory, Abstract Factory, Builder, Prototype, Adapter, Decorator, Facade, Proxy, Composite, Strategy, Observer, State, Command, Chain of Responsibility, Template Method, Iterator) · Concurrency (threads, locks, thread-safe singleton, producer-consumer, read-write locks) · Clean code & testability

### 4.5 LLD problems (initial set, ~20)
Parking lot · Splitwise · Elevator · Vending machine · Tic-tac-toe · Snake & ladder · Chess · LRU cache · Rate limiter · BookMyShow · Library management · ATM · Hotel management · Logger framework · Pub-sub / message queue · Cab booking · Food delivery · In-memory KV store w/ TTL · Task scheduler · Inventory/order management

Parking lot + Splitwise are the most consistently reported LLD questions → do those first.

### 4.6 Company tags
Each problem has frontmatter, so the question bank and company pages are generated, not hand-maintained:

```yaml
---
title: Design a URL Shortener
type: hld            # hld | lld
difficulty: easy     # easy | medium | hard
frequency: very-high # very-high | high | medium | low
companies: [amazon, google, microsoft, uber]
patterns: [hashing, caching, id-generation, read-heavy]
prereqs: [hld/fundamentals/caching, hld/fundamentals/id-generation]
---
```

Companies to cover: Google, Amazon, Meta, Microsoft, Apple, Netflix, Uber, Airbnb, Stripe, Atlassian, LinkedIn, Salesforce, Adobe, Oracle, Walmart, Flipkart, Swiggy, Zomato, PhonePe, Razorpay, Goldman Sachs.

Caveat: company tags come from public interview reports (Blind, Glassdoor, LeetCode Discuss, prep sites), not from the companies. Show a "source / last seen" note per tag and treat it as a signal.

---

## 4.7 HLD curriculum v2 (Dec 2026, after syllabus research)

Research: Hello Interview (core concepts, key technologies, 7 patterns, 32 difficulty-tagged breakdowns), ByteByteGo (31 chapters, problem-first), Grokking (12 building blocks, problems by Basic/Advanced/Expert + AI systems), System Design Primer (free concept index), AlgoMaster (19 modules, 179 short lessons).

What we take as features, written in our own words:
- **Concept clusters, not micro-lessons.** One 20-35 min lesson per idea family (AlgoMaster splits these into 5-10 short pages).
- **A Patterns section** (Hello Interview's best idea): reusable interview moves that combine several building blocks.
- **Problems by difficulty** with prerequisites linked (Grokking/Hello Interview).
- **Our differentiators:** a simulator or step-through in every concept lesson; plain English first; "say it in the interview" soundbites; India-relevant problems (BookMyShow, Swiggy/Zomato, UPI, Flipkart sale) next to the classics; AI systems.

Track order (✓ = written):

**1. Foundations**: interview framework ✓, estimation + numbers to know ✓, networking ✓, APIs + real-time ✓, scalability and availability basics (SPOF, nines, horizontal vs vertical, stateless).

**2. Building blocks**: load balancing ✓ (sim), caching ✓ (sim), CDN ✓, databases + indexes + transactions ✓, replication ✓ (quorum sim), sharding, consistent hashing ✓ (3D), consistency models + CAP/PACELC, message queues + Kafka + delivery semantics, rate limiting (sim), idempotency + retries + circuit breakers, unique IDs, object storage + large files, search (inverted index), probabilistic structures (Bloom, HLL, count-min), geospatial (geohash, quadtree, S2/H3).

**3. Distributed systems**: consensus, leader election, distributed locks + fencing, clocks (Lamport/vector), gossip; distributed transactions (2PC, saga, outbox); microservices (gateway, discovery, BFF, sidecar, service mesh); event-driven (CDC, CQRS, event sourcing); batch vs stream processing; observability; security (authN/Z, OAuth, JWT, TLS, encryption at rest); deployments (canary, blue-green, feature flags, schema migrations).

**4. Patterns**: scaling reads, scaling writes, contention (bookings, flash sales), real-time fan-out, large files, long-running jobs + workflows, multi-step processes.

**5. Problems**
- Easy: URL shortener, rate limiter, distributed cache / KV store, notification system, typeahead, unique ID generator.
- Medium: news feed, chat (WhatsApp), Instagram, YouTube/Hotstar, Dropbox, web crawler, proximity (Yelp), BookMyShow/Ticketmaster, leaderboard + top-K, live comments, job scheduler, metrics + alerting, ad click aggregator, food delivery (Swiggy).
- Hard: Uber, Google Docs, payment system + UPI-style wallet, flash sale (Big Billion Days), stock exchange, distributed message queue, S3-like storage, Google Maps, LLM serving platform, RAG pipeline.

## 4.8 Format v2 (Dec 2026, after studying AlgoMaster lesson by lesson)

### What AlgoMaster's format actually is
- 19 modules, 179 items. Each module = 5-14 lessons + an Exercises page. Sidebar shows every lesson.
- Lessons are NOT short: 11-16 min listed, ~3,000-4,500 words. Granularity comes from splitting topics finer (caching = 8 lessons), not from tiny pages.
- Lesson template: scenario opener → numbered H2 sections → trade-off tables + "best for / not for" lines → 1-5 embedded simulations → Summary table → 10-question quiz → prev/next. Header: level tag, priority tag (High/Medium/Low), read time, Complete / Notes / Star buttons.
- Exercises page per module: 5-10 practice problems (calculations, simulations), easy/medium.
- Premium: header videos, listen mode, AI mock interviews, and full bodies of some advanced lessons (LSM trees, Raft locked).
- No labelled interview advice inside lessons; interview problems are a separate course.
- Seen in Chrome:
  - Their "simulations" are illustrated step-through animations (play, prev/next, scrubber, speed, fullscreen, a caption line). Same idea as our FlowAnimation, with nicer illustrations and controls. Caching Strategies has 5 (one per pattern).
  - Exercises are LeetCode-style coding problems (editor, test cases, Run/Submit to a server judge), e.g. "Calculate System Availability" as a class to implement.
  - Many lessons are locked behind premium, including core ones (Cache Invalidation, Cache Stampede, Cache Warming, LSM Trees, Raft).
  - Chrome around lessons: sidebar module progress counters (0/9), sub-group labels, lock icons, chapter search + filter; right TOC with "N min left"; sticky bottom bar (prev · Notes · Star · Complete · Ask AI · next); a separate 212-item animation library grouped into 23 categories.

### What we adopt
1. **Modules, ~12-min lessons.** One decision area per lesson (target 1,800-3,000 words). Current 25-35 min lessons split into 2-4 lessons each.
2. **Fixed template** (below), numbered sections, a scenario opener, a summary table.
3. **Priority + level tags** on every lesson: `must-know` / `good-to-know` / `deep-dive`, plus beginner/intermediate/advanced. Enables an "interview in 2 weeks" fast path.
4. **Practice page per module**: calculation questions with numeric answer checking, scenario MCQs, and "design decision" prompts with a reveal-able model answer.
5. **Progress tracking** (localStorage): Mark complete, sidebar checkmarks, module progress, "continue where you left off" on home.
6. **Roadmap page**: grid of all lessons with level, priority, minutes; filters.
7. **Better step-through player**: upgrade FlowAnimation with a scrubber, speed control, fullscreen and keyboard arrows; icon-style nodes (client, server, DB cylinder, cache, queue).
8. **Reading chrome**: "N min left" in the TOC, a sticky bottom bar (prev · Mark complete · next), module progress counts in the sidebar.
9. **Playground page**: every simulator and animation in one gallery, grouped by module (our version of their animation library; links back to the lesson).
10. **Practice without a server**: answers checked in the browser (numbers with tolerance, MCQ, ordering, reveal model answer). Optional later: small JS coding exercises run in a Web Worker.

### What we keep that they don't have
- Interview layer inside every lesson: "Say it in the interview" + **"Likely follow-ups"** (question → 2-line answer).
- Patterns + problems in the same track, linked both ways ("Used in: URL shortener, BookMyShow").
- Everything free, including the lessons they lock (invalidation, stampedes, LSM trees, Raft).
- India-relevant examples and problems.

### Not adopting (for now)
Videos, listen mode, AI mock interviews (dropped earlier), notes/bookmarks.

### Lesson template v2
1. Header: title, level, priority, minutes, asked-at, Mark complete.
2. Opener: a concrete scenario that breaks without this idea (3-6 sentences).
3. Numbered H2 sections; each trade-off ends with **Best for / Avoid when**.
4. 1-3 interactive widgets where behaviour matters.
5. Comparison table(s).
6. Say it in the interview + Likely follow-ups.
7. Common mistakes.
8. Summary (table or 5 bullets) + quiz (5-8 questions).
9. Related lessons + Used in problems.

### HLD module map (existing lessons → split)
| Module | Lessons |
|---|---|
| 1. Foundations | Interview framework · Estimation · **Scalability, availability, reliability (new)** · Practice |
| 2. Networking | DNS (from networking) · TCP, UDP, TLS and HTTP versions (from networking) · Proxies, reverse proxies and API gateways (new) · Practice |
| 3. APIs and communication | API styles: REST, gRPC, GraphQL + pagination (from apis) · Real-time: polling, SSE, WebSockets, webhooks (from apis) · Auth: sessions, JWT, OAuth, SSO (new) · Practice |
| 4. Load balancing | Load balancers and algorithms (sim) · Health checks, HA and autoscaling · Practice |
| 5. Caching | Why caching works + where caches live · Read/write patterns · Eviction (sim) · Invalidation and failure modes · CDN · Practice |
| 6. Databases | SQL vs NoSQL and database types · Indexes: B-tree vs LSM · Transactions, isolation, locking · Practice |
| 7. Scaling data | Leader-follower replication, lag, failover · Multi-leader and leaderless quorums (sim) · Sharding strategies · Hot spots, cross-shard queries, resharding · Consistent hashing (3D) · Consistency, CAP, PACELC · Practice |
| 8. Async messaging | Queues, pub/sub and logs · Kafka in depth · Delivery guarantees, DLQ, outbox · Practice |
| 9. Reliability | Rate limiting (sim) · Idempotency keys · Timeouts, retries, circuit breakers, bulkheads · Practice |
| 10. Storage and search | Unique IDs (sim) · Object storage and large files · Search and inverted indexes (sim) · Probabilistic structures (sim) · Geospatial (sim) · Practice |
| 11. Distributed systems | Failures, partitions, heartbeats, split brain · Clocks and ordering · Consensus: Raft (sim) · Leader election, locks, fencing · Gossip, CRDTs, OT · Distributed transactions: 2PC, saga, outbox · Practice |
| 12. Architecture | Monolith vs microservices vs serverless · Microservice patterns (gateway, discovery, BFF, sidecar, mesh) · Event-driven, CQRS, event sourcing · Practice |
| 13. Data pipelines | Batch vs stream · CDC and ETL · Lakes, warehouses, Lambda/Kappa · Practice |
| 14. Operations | Deployments and feature flags · Observability · Security: TLS, encryption, secrets, RBAC · Practice |
| 15. Patterns | Scaling reads · Scaling writes · Contention · Real-time fan-out · Large files · Long-running jobs and workflows |
| 16-18. Problems | Easy · Medium · Hard (list in 4.7) |

URLs: lessons move to `/hld/<module>/<lesson>/`. Every already-published URL gets a redirect in `astro.config.mjs`.

### What was built (Dec 2026)
- Measured our lessons: 900-2,000 words of prose each, already shorter than AlgoMaster's (3,000+). The old `minutes` values were 2-3x too high; now recomputed (words/200 + 2 min per interactive + 4). So only **caching** was split (patterns and placement / eviction, invalidation and failures). The rest stay whole.
- Modules are **sidebar groups defined in `src/data/hld-modules.mjs`** (single source for sidebar, roadmap, home, breadcrumbs). Lesson URLs did not change, so no redirects and no lost view counts. New modules get their own folders.
- 6 modules now: Foundations · Networking and APIs · Traffic and caching · Databases and scaling data · Async and reliability · Specialised storage. Each has a practice page under `/hld/practice/`.
- Built: priority tags, Mark complete + sidebar checks + module counts + roadmap/home progress (localStorage `sd-progress-v1`), TOC "N min left", FollowUps on every lesson, Practice component (number/choice/design), FlowAnimation v2 (step bar, speed, fullscreen, arrow keys, node icons), roadmap on `/hld/` with a must-know filter, `/playground/` with every simulator, auto-hiding scrollbars.
- Skipped for now: sticky bottom bar (prev/next + Mark complete at the end of each page cover it).

### Build order
1. Components: `LessonMeta` tags + Mark complete, sidebar progress, bottom bar, TOC time left, `Practice` (numeric/MCQ/reveal), `FollowUps`, FlowAnimation v2, roadmap + playground pages.
2. Restructure modules 1-10 (split, retemplate, add follow-ups + practice pages), add redirects, deploy.
3. New lessons in modules 1-3 (scalability, proxies/gateways, auth).
4. Modules 11-14, then Patterns, then Problems.

## 5. Lesson templates

**Concept lesson**
1. TL;DR (3 bullets)
2. Why it exists (the problem it solves)
3. How it works + animated / interactive diagram
4. Variants & tradeoffs table
5. Real-world usage (who uses what)
6. "Say this in the interview" soundbite
7. Common mistakes
8. Quick quiz (3–5 questions)
9. Used in problems → links

**Problem breakdown (HLD)**: follows the framework in 4.1. Each step is collapsible so **Interview mode** can hide everything and reveal one step at a time. Includes an architecture diagram built up step by step, deep dives with level tags (mid / senior / staff), and a self-grading rubric.

**Problem breakdown (LLD)**: requirements → entities → interactive class diagram → patterns used and why → code (synced language tabs) → concurrency → extensions ("what if we add EV charging?").

---

## 6. Features (rebuilding paid features for free)

### MVP (v1)
- [ ] Dark theme, reading-first typography (custom Starlight theme)
- [ ] Component kit:
  - `<StepPlayer>`: play / pause / step through animation frames, with a caption per step
  - `<FlowDiagram>`: React Flow nodes with animated "packets" along edges
  - `<Tradeoffs>`, `<Soundbite>`, `<Mistake>`, `<Callout>`
  - `<Quiz>`: MCQ with explanation, results saved locally
  - Synced code tabs for LLD
- [ ] Progress tracking: mark done, sidebar checkmarks, landing-page progress, "continue" link
- [ ] Question bank page: filter + sort by company / type / difficulty / frequency / done
- [ ] Company pages generated from frontmatter
- [ ] Pagefind search
- [ ] Deploy to Cloudflare Pages

### v2: interactive simulators (the differentiator)
- [ ] Consistent hashing ring: add/remove nodes, watch keys remap, toggle virtual nodes
- [ ] Load balancer: round robin vs least-conn vs hash, with a slow server
- [ ] Cache: LRU vs LFU eviction, hit-rate counter; cache-aside vs write-through flow
- [ ] Rate limiter: token bucket vs leaky bucket vs sliding window with a request burst slider
- [ ] Replication & quorum: tune N/R/W, kill nodes, see stale reads
- [ ] Kafka: partitions, consumer groups, rebalancing
- [ ] Sharding hotspot demo
- [ ] Back-of-envelope calculator (QPS, storage, bandwidth from DAU)
- [ ] Interview mode: 45-min timer, hidden solution, step-by-step reveal, self-rubric score saved

### v3: retention + practice
- [ ] Flashcards with spaced repetition (SM-2), cards auto-generated from lesson frontmatter
- [ ] Study plans (2 / 4 / 8 week) with daily checklist
- [ ] Last-24h revision sheet
- [ ] Personal notes per lesson (localStorage, export as Markdown)
- [ ] Concept ↔ problem graph view
- [ ] Whiteboard practice: Excalidraw embed per problem, saved locally

### Not planned
- AI mock interviewer (dropped by decision).

---

## 7. Project layout

```
system-design-course/
├─ astro.config.mjs
├─ src/
│  ├─ content.config.ts        # zod schema: type, difficulty, frequency, companies, patterns, prereqs
│  ├─ content/docs/
│  │  ├─ start/ interview-framework/
│  │  ├─ hld/fundamentals/ hld/problems/
│  │  ├─ lld/fundamentals/ lld/problems/
│  │  └─ cheatsheets/
│  ├─ components/
│  │  ├─ lesson/               # Soundbite, Tradeoffs, Mistake, Quiz (Astro, zero JS where possible)
│  │  ├─ viz/                  # StepPlayer, FlowDiagram, simulators (React islands)
│  │  └─ overrides/            # Starlight component overrides (sidebar w/ progress, etc.)
│  ├─ data/companies.ts
│  ├─ lib/progress.ts          # nanostores + localStorage
│  ├─ pages/questions.astro  companies/[slug].astro  playground/  flashcards.astro
│  └─ styles/theme.css         # dark palette, typography
└─ public/
```

---

## 8. Milestones

| # | Goal | Done when |
|---|---|---|
| M0 | Scaffold | Astro + Starlight + React + dark theme running locally, deployed to CF Pages |
| M1 | Golden templates | Component kit v1 + **Caching** (concept) + **URL Shortener** (HLD) + **Parking Lot** (LLD) look and feel final |
| M2 | Question bank | Frontmatter schema, `/questions` filters, company pages, progress tracking |
| M3 | Framework + fundamentals | Interview framework + HLD fundamentals 1–10 |
| M4 | Core problems | Top 10 HLD + top 10 LLD problems |
| M5 | Simulators | Consistent hashing, rate limiter, cache, LB, quorum |
| M6 | Retention | Flashcards, study plans, revision sheet |
| M7+ | Rest of content, AI mock interviewer | |

Content writing happens alongside: one lesson ≈ one session.

---

## 9. Decisions made
- **Content depth:** every lesson as detailed as paid courses (full sections, trade-off tables, code, quiz), in **simple language**.
- **Visuals:** every lesson gets animations; **3D** where it genuinely helps understanding.
- **Sections:** HLD and LLD are separate tracks, each with its own sidebar (starlight-sidebar-topics).
- **LLD code:** Java + Python, synced tabs.
- **Design:** minimal, dark-only.
- **Repo:** public on GitHub (`Arnav717/sysdesign`).
- **Hosting:** devdoq server, `sysdesign.vontrix.dev` (subdomain can still change).
- **Per-page view counter** on every lesson, track totals on overview pages.

## 10. Status
- [x] M0: scaffold, dark theme, HLD/LLD tracks, deploy setup
- [x] Component kit: FlowAnimation (step-through), CacheSim, HashRing3D, LatencyTower3D, EstimationCalc, Timeline, ClassDiagram, Quiz, Soundbite, Takeaways
- [x] Lessons: Introduction, How interviews work, HLD framework, Estimation, Caching, Consistent hashing, LLD framework, OOP
- [ ] Next: networking basics, load balancing, databases, replication, sharding (3D), CAP; LLD: UML relationships, SOLID, patterns
