# AGENTS.md

## Common rules (same in every PilcQ repo)

- Do not read the whole repository. Start with the files under "What to read first" and read more only when the task needs it.
- Search large files before reading them, and read only the relevant part.
- For bugs, find the cause first: read the failing code and every caller. For security reviews, read all related code.
- Make the smallest change that solves the task. No unrelated refactoring or new dependencies without asking.
- Run the tests before saying a change works. Say what you could not run.
- The repo is public: never commit secrets, private keys, tokens or personal data.
- Work on a branch and open a pull request. Do not push to `main`, tag or release without permission.
- Update `README.md` when behaviour, setup or files change.

## What to read first

Dashboard card for the Eduskunta integration (PilcQ/ha-eduskunta).

1. `README.md` (only the sections the task needs)
2. `eduskunta-card.js` (search first)
3. `tests/card.test.js`

## Where things are

- The whole card: `eduskunta-card.js`
- Release notes: `.github/release-notes/`

## Test

```bash
npm ci
node --check eduskunta-card.js
npm test
```

## Do not break

- PilcQ/ha-eduskunta bundles the latest release of this card, so update it there after a release.
- Pushing a `v*` tag publishes a release.
- Distribution is the Home Assistant Marketplace, not HACS. Once accepted to the Marketplace, the major version is at least 1.
- Releases are GitHub Releases with a downloadable file attached.
- `README.md` keeps its badges and, at the bottom, the support info with the Buy Me a Coffee (pilcq) link and badge.
