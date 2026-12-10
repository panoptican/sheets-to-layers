# Sheets to Layers Community media

Use the [cover](01-cover.png) for the plugin listing. The carousel includes three stills and a silent walkthrough. All five files are 1920 × 1080, the recommended size for Community previews. [Figma publishing guide](https://help.figma.com/hc/en-us/articles/360042293394-Publish-classic-plugins-to-the-Figma-Community)

- [From cell to scorecard](02-cell-to-scorecard.png) follows the 2024 home run total from the batting sheet into a text layer.
- [Bind a layer in the preview](03-bind-in-preview.png) shows which cell gives the selected layer its `#HR.7` binding.
- [Eight seasons, one sync](04-batting-table.png) shows the completed batting table with player photos and team badges.
- [Walkthrough](05-walkthrough.mp4) follows the redesigned Playground in 30 seconds. It finds 54 in the batting worksheet, binds the scorecard, fills the batting table, and ends on the layer name cheat sheet.

The video uses exports from all four boards of the [publishing Playground](https://www.figma.com/design/PigTDxenzwBEfuyUS8rS0V/Sheets-to-Layers-Playground?node-id=338-268). The [file thumbnail](https://www.figma.com/design/PigTDxenzwBEfuyUS8rS0V/Sheets-to-Layers-Playground?node-id=1-2549) shows the finished scorecard.

The plugin panels were captured from the built UI and sync engine running against a local text layer and a four-column excerpt of the sample sheet. That run used Current selection and changed `Home runs #HR.7` from a dash to `54`. The video animates that observed change on the exported scorecard. The batting-table reveal pairs the redesigned board’s template with the filled example from the earlier cover.

The [carousel artwork](source/artwork.html) and [walkthrough timeline](source/walkthrough.html) render with Playwright Chromium and FFmpeg. From the repository root, run `node community/source/render.mjs` to render both. Pass `--video` for the movie or `--stills` for the three carousel PNGs. Set `PLAYWRIGHT_CHROMIUM_PATH` to use a specific bundled browser. The listing cover is a separate Figma export.
