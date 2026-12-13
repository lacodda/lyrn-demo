# Contributing to Lyrn Demo

## The gate

```console
$ pnpm install          # once
$ pnpm lint             # eslint + types + tests
$ pnpm build            # a production bundle in dist/
```

`pnpm lint` is the whole gate, and CI runs that same script rather than a
sequence of its own, so a green terminal means a green pull request.

## Adding a component

Primitives are copied in from the dowel registry into `src/components/ui/`,
with everything they are made of, from the dowel-ui this project installed:

```console
$ npx lyrn add badge
```

A lowercase file there is dowel's copy and stays dowel's: `pnpm lint` compares
each one with the registry of the dowel-ui this project installed, so an
upgrade that forgets to take the copies again fails the gate - `lyrn add` with
the same names takes them again. A component of this project's own is named in
PascalCase. A whole screen of dowel's - `lyrn add list-detail-screen` - lands
in `src/components/blocks/` and is this project's to change from then on. The
full set is listed at <https://lacodda.github.io/dowel>.

## The look

This project states one thing about its own appearance — its accent, in
`src/styles.css`:

```css
:root {
  --accent-base: #6E7079;
}
```

Everything else follows from it: the hover shade, the soft fill, the focus
ring, the tint the greys carry, and what colour text sits on an accent fill.

A component never writes a colour down; it names a token, so the theme can swap
it underneath. `pnpm lint` enforces this.

## Layout

| Path | What lives there |
| --- | --- |
| `src/` | The application |
| `src/App.tsx` | Which screen is showing |
| `src/pages/` | The screens |
| `src/components/ui/` | dowel's primitives, copied from the registry |
| `src/lib/utils.ts` | `cn()`, the class-name joiner the primitives use |
| `src/styles.css` | Tailwind, the dowel theme, this product's accent |
| `public/favicon.svg` | The mark at level S; the line's umbrella mark until this product has one |
| `tools/check-registry.mjs` | Holds the copies - primitives and favicon - to the installed dowel-ui |
| `tools/check-licenses.mjs` | Holds every production package to the accepted licenses |
| `assets/` | The mark's three master SVGs |
| `docs/adr/` | Architecture decisions, newest last |
| `.github/workflows/ci.yml` | The gate: lint, types, tests, build |
| `.github/workflows/audit.yml` | Advisories and licenses, on every push and every Monday |

## Commits

[Conventional Commits](https://www.conventionalcommits.org/), in English:
`feat:`, `fix:`, `docs:`, `chore:` and the rest. The changelog is generated
from them (`cliff.toml`), so a commit message is the line the release notes
will carry.

## Releasing

A release is the end of a stage, and furca's release engine runs it from
[`release.toml`](release.toml): `furca release plan` says what the next
release is and what stands in its way, and `furca release run` carries it
out - bump, changelog, gate, commit, push, green CI, tag, publish - then
checks what went out. The notes of every release end with
[`.github/release-notes.md`](.github/release-notes.md), a checklist ticked on
the release page once the release has reached a machine the way a user gets
it and has been run by hand; `lyrn check --release` says which boxes are
still empty.

## Decisions

An architectural decision gets a record in [`docs/adr/`](docs/adr/README.md):
one file, numbered, newest last, which `lyrn adr new "<title>"` starts and lists
in the index. A decision that replaces an earlier one says so, and the earlier
one is marked superseded rather than deleted.

## Dependencies

Updated by hand, at most once a week, in a commit of their own - Dependabot is
off on purpose ([ADR 0002](docs/adr/0002-dependabot-is-off.md)). The audit
workflow fails on a published advisory, and on a dependency whose license is
not on the accepted list.

## Assistant files

Instructions for coding assistants - `CLAUDE.md`, `AGENTS.md`, `.claude/`,
`.cursor/` and the like - stay on the machine they were written for, and
`.gitignore` keeps them out of the repository. What anyone needs to know about
the project, human or agent, is in this file and in [`llms.txt`](llms.txt).

## Conduct and security

Everyone taking part follows the [Code of Conduct](CODE_OF_CONDUCT.md). A
vulnerability is reported privately, as [SECURITY.md](SECURITY.md) describes -
never in a public issue.

## License

By contributing, you agree that your contributions are licensed under the
project's [MIT license](LICENSE).
