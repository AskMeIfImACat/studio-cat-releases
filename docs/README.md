# The StudioCat website

One static page, with no build step, for GitHub Pages to serve from this folder.

- `index.html` and `style.css`: the page.
- `demo.js`: the display that follows the room's light. It also sets the colors of the whole page.
- `downloads.js`: the links to the latest release.
- `favicon.ico` and `assets/icon.png`: the app's icon. The display in the page is the same drawing, with pupils.

To see it locally, from this folder:

```bash
python3 -m http.server 8000
```

## The demo

`demo.js` has a copy of the app's default brightness levels and of how it learns, from `BrightnessCurve.cs`. If they
change in the app, change them here too. The demo skips the app's waits, and says so.

The page's colors go from night to sunlight with the light slider. They jump over the middle shades, where neither white
nor dark text would be easy to read. The starting colors are also in `style.css`, for before the script runs: keep the
two in step.

## Downloads

`downloads.js` asks GitHub for the latest release and links to its files named `StudioCat-<tag>-win-x64.zip` and
`StudioCat-<tag>-win-arm64.zip`. A release can have only one of them. If there's no such file, or GitHub doesn't answer,
the page links to the releases page instead. Before the first release, it says how to hear about it. Nothing to change on the page for a new release.

With the first release, remove the note at the top of the repository's `README.md`.
