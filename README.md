# viethuynh243.github.io

Personal site. Static — no build step.

## Run locally

```bash
python -m http.server 8080
# http://localhost:8080
```

## Deploy

Push to `main` on a repo named exactly `viethuynh243.github.io`, then
Settings → Pages → Source: **Deploy from a branch** → `main` / `(root)`.
Live at `https://viethuynh243.github.io` within a minute.

## Files

| File | What it holds |
|---|---|
| `index.html` | All content. Edit project cards here. |
| `style.css` | Design tokens at the top (`:root`), then sections in page order. |
| `app.js` | Borehole-log rail: scroll → drill depth, active stratum, card reveal. |

## Design notes

- **Palette** is an FEA stress spectrum (blue → teal → amber → red). Colour is not
  decoration: each stop maps to one project domain, and the same stop is reused in
  the rail, the section heading, the cards and the title block.
- **Left rail** is a borehole log. Scrolling drills from 0.0 to 48.0 m; each stratum
  is 12 m and one domain. Hatch fills follow drawing conventions (concrete stipple,
  45° steel, courses, sand).
- **Footer** is a drawing title block.

## Adding a project

Copy one `<article class="card">` inside the right `<section class="band bN">`.
Keep the shape: `h3` name, `.does` one line on what it does, `.how` two lines on how,
`.meta` three facts. Colour comes from the parent band — nothing to set per card.

## Stats

Numbers in the title block were measured from local working copies on 2026-08-01,
not from the GitHub API. Re-measure before changing them.
