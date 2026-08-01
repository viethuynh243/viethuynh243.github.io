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
- **Language bar**: the `.bar i` widths and the `.legend` percentages must agree.
  Recompute both from a fresh line count. They are not generated.
- **Numbers**: commits are commits I authored, not repository totals. Re-measure with
  `git rev-list --count --all --author='viethuynh243'`. Line counts exclude prose.
  Repository count comes from the GitHub API with forks excluded.

## Deliberately excluded

`Response2000-RE`, `spColumn-RE` and `security-lab` stay off the site. The capability
still appears under **What I bring** as binary and format analysis: skill named,
repositories not.
