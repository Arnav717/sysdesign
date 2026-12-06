# sysdesign

A free, visual course for system design interviews: **High-Level Design** and **Low-Level Design**, explained in plain English with step-through animations, interactive simulators and 3D models.

Live: https://sysdesign.vontrix.dev

## Stack

- [Astro](https://astro.build) + [Starlight](https://starlight.astro.build): static site, MDX content, search (Pagefind)
- React islands for interactive pieces, loaded only when on screen
- [Motion](https://motion.dev) for 2D animations, [React Three Fiber](https://r3f.docs.pmnd.rs) for 3D
- `server/views.py`: tiny stdlib-only page-view counter (SQLite), behind nginx

## Develop

```sh
pnpm install      # also fetches the pinned Node version (see devEngines in package.json)
pnpm dev
pnpm build        # output in dist/
```

## Structure

```
src/content/docs/
  start/                  intro pages
  hld/foundations/        interview framework, estimation, …
  hld/building-blocks/    caching, consistent hashing, …
  lld/foundations/        LLD framework, OOP, …
src/components/
  viz/                    React visuals: FlowAnimation, CacheSim, HashRing3D, LatencyTower3D, Quiz, …
  lesson/                 Soundbite, Takeaways
  overrides/              Starlight overrides (dark-only theme, page meta + view counter)
server/views.py           view counter API
deploy/                   nginx site + systemd unit
scripts/deploy.sh         build + rsync to the server
```

## Writing a lesson

Every lesson follows the same shape: simple idea → visuals → trade-off tables → "say it in the interview" → common mistakes → quiz → key takeaways. See `src/content/docs/hld/building-blocks/caching.mdx` as the reference.

## Deploy

```sh
./scripts/deploy.sh            # site
./scripts/deploy.sh --server   # site + view counter service
```
