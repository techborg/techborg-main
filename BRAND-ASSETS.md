# Brand artwork

Source: user-supplied `Techborg-Brand-Toolkit-v6.zip`, `Logos/`.
The SVG files in `public/brand/` are unmodified masters. The suffix names
the intended background, as described in the toolkit README.

The website follows the supplied v7 interface guidelines. Parent, Digital Labs,
Studios and Games artwork comes from the supplied v6 toolkit. Icons render at
72 px with 18 px clear space; compact artwork renders at least 72 px high.
Narrow headers use a plain text label rather than shrinking the artwork.

The v7 product artwork uses distinct product symbols. Light-background SVGs are
used in light mode; white (reversed) SVGs are used in dark mode so product
logos stay visible on dark card backgrounds.

Dark/light mode is implemented via `src/hooks/useTheme.js`, which reads
`data-theme` on `<html>`, persists the choice to `localStorage`, and respects
`prefers-color-scheme`. Logo `src` attributes switch automatically based on
theme. A toggle button in the navbar switches themes.

A dedicated Research and innovation logo was developed (`Research-Logo-light.svg` and
`Research-Logo-white.svg`) featuring an atom/nucleus symbol with the Techborg Digital Labs
wordmark. It renders in the Research section header with light/dark variants matching the
active theme.

OS, Drones and Robotics remain hidden via `src/data/visibility.js`.
