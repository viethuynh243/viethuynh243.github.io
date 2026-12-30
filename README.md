# viethuynh243.github.io

Personal site, the long version of the profile README. Static, no build step.

```bash
python -m http.server 8080   # http://localhost:8080
```

## Deploy

The repo must be named exactly `viethuynh243.github.io`.
Settings, then Pages, then Deploy from a branch, `main` / `(root)`.

## Files

| File | Holds |
|---|---|
| `index.html` | All content. Cards in page order. |
| `style.css` | Tokens in `:root` for light and dark, then one block per card type. |

## Layout

Metrics-card style: one card, one job. Colour carries information, a hue per project
domain (`--g1` to `--g4`), reused in the group heading and nowhere else.
Follows `prefers-color-scheme`, and both themes use GitHub's own palette.

## Editing

- **Add a project**: copy a `<li>` in the right `.list`. Shape is `<b>` name,
  `<span>` one line on what it does, `<em>` stack. Colour comes from the parent group.
  Keep the text in step with the `featured` projects in `data/projects.json` of the
  profile repo.
- **Numbers**: commits, languages and the date are fetched from `data/stats.json` in the
  profile repo. The values in the HTML are only fallbacks. Languages under 0.1% are hidden.

## Deliberately excluded

Reverse-engineering work and the security lab: the skill is named, the repositories are not.
