# Wilson Collective Group — page system

The public site is one company. Ventures differ by what they are building, not by replacing the page chrome.

## Foundation

- Paper `#fafaf8`, warm paper `#f5f2ed`, ink `#1a1a18`, charcoal `#2a2a28`.
- Body and metadata on paper use `#52524c` or darker. `#5c5c56` is the lightest metadata color (`--color-muted-light`).
- Type: Source Serif 4 for titles and statements, IBM Plex Sans for interface text, IBM Plex Mono for labels.
- Content width follows `--content-max`. Editorial measure stays near 68 characters.
- Header and footer are the global WCG components. Venture pages do not replace them.

## Venture pages

Shared class: `.pf`.

Every portfolio venture uses the same hero, metadata row, sections, roadmap, journal list, and related links.

The only per-venture token is `--pf-accent`, used for the top rule and the kicker. Accents are dark enough to read on paper.

The closing statement is the one dark band (`#141413` with `#f5f5f3` type). Do not paint the rest of the page in the venture’s color.

BITHXR and Divergent Studios keep their own content modules. Their heroes and reading sections sit on the same paper. Burgundy and NOVA pink remain accents. A dark exhibition band is allowed when its type is light (`#f4f4f2` on `#0b0b0b`).

## Adding a venture

1. Add the venture record and editorial copy.
2. Add a theme class that sets only `--pf-accent`.
3. Do not set a page background, a second body font, or inverted text.
4. Put specialized galleries inside `.pf-section`. If a band must be dark, set both background and foreground on that band.

## Journal

One article template. Covers may be typographic. Marks on a `#101010` frame use `#eae6de`. Do not put that light mark on a paper frame.

## Motion

Short fades only. Honor `prefers-reduced-motion`.
