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
