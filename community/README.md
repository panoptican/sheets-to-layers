# Sheets to Layers Community media

Use the [cover](01-cover.png) for the plugin listing. The carousel includes three stills and a silent walkthrough. All five files are 1920 × 1080, the recommended size for Community previews. [Figma publishing guide](https://help.figma.com/hc/en-us/articles/360042293394-Publish-classic-plugins-to-the-Figma-Community)

- [From cell to scorecard](02-cell-to-scorecard.png) follows the 2024 home run total from the batting sheet into a text layer.
- [Bind a layer in the preview](03-bind-in-preview.png) shows which cell gives the selected layer its `#HR.7` binding.
- [Eight seasons, one sync](04-batting-table.png) shows the completed batting table with player photos and team badges.
- [Walkthrough](05-walkthrough.mp4) shows the binding, review, and result in 22 seconds.

The Playground includes an editable version of the illustrated scorecard. The video uses captures from a successful run of the built UI and sync engine against a local text layer and a four-column excerpt of the demo sheet. Its final reveal pairs the empty Playground table with the filled example from the earlier cover. [Walkthrough](https://www.figma.com/design/PigTDxenzwBEfuyUS8rS0V/Sheets-to-Layers-Playground?node-id=338-268) · [File thumbnail](https://www.figma.com/design/PigTDxenzwBEfuyUS8rS0V/Sheets-to-Layers-Playground?node-id=1-2549)

The stills and video share the [editable artwork](source/artwork.html). From the repository root, run `node community/source/render.mjs` with Playwright Chromium and FFmpeg installed. Set `PLAYWRIGHT_CHROMIUM_PATH` to use a specific bundled browser. Pass `--stills` to render just the three carousel PNGs. The listing cover is a separate Figma export.
