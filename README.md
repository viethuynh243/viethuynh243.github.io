# viethuynh243.github.io

Personal site — the long version of the profile README. Static, no build step.

```bash
python -m http.server 8080   # http://localhost:8080
```

## Deploy

Repo must be named exactly `viethuynh243.github.io`.
Settings → Pages → Deploy from a branch → `main` / `(root)`.

## Files

| File | Holds |
|---|---|
| `index.html` | All content. Cards in page order. |
| `style.css` | Tokens in `:root` (light + dark), then one block per card type. |

## Layout

Metrics-card style: one card, one job. Colour carries information — a hue per project
domain (`--g1..--g4`), reused in the group heading and nowhere else.
Follows `prefers-color-scheme`; both themes use GitHub's own palette.

## Editing

- **Add a project** — copy a `<li>` in the right `.list`. Shape: `<b>` name,
  `<span>` one line on what it does, `<em>` stack. Colour comes from the parent group.
- **Language bar** — `.bar i` widths and `.legend` percentages must agree. Recompute
  from a fresh line count; they are not generated.
- **Numbers** — measured from local working copies on 2026-08-01, code lines only
  (Markdown excluded). Repo count from the GitHub API, forks excluded.

## Deliberately excluded

`Response2000-RE`, `spColumn-RE` and `security-lab` are kept off the site. The
capability appears under **What I bring** as "Binary & format analysis" — skill named,
repos not.
