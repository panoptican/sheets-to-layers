# Sheets to Layers

Fill a Figma design with data from Google Sheets. The same batting sheet can supply one number on a scorecard or eight seasons of stats, player photos, and team badges for a table. When the numbers change, edit the sheet and sync again.

[Open the Figma plugin](https://www.figma.com/community/plugin/1583237911043000951) · [Try the Playground](https://www.figma.com/community/file/1712882526129001251) · [Report a bug or request a feature](https://github.com/panoptican/sheets-to-layers/issues/new/choose)

![The 2024 row of the batting worksheet shows 54 in the HR column. An arrow points from that cell to 54 on Shohei Ohtani’s Figma scorecard.](community/02-cell-to-scorecard.png)

## Try the scorecard

1. Duplicate the Playground and copy the URL of its sample Google Sheet. In your copy of the Figma file, select the dash above **Home runs** on the editable scorecard.
2. Open **Sheets to Layers**, paste the URL, choose **Current selection**, and click **Fetch**. In the preview, find the 2024 row on the **batting** tab.
3. Click **54** in the **HR** column. The text layer’s name now ends in `#HR.7`, which tells the plugin to use the seventh data row. Click **Review sync**, then **Sync layers**. The dash on the card becomes **54**.

To fill all eight seasons, select the batting table, reopen the plugin, and choose **Current selection** and **Fetch & Sync**. Look for the same 54 beside the LAD badge in the 2024 row. [Watch the 30-second walkthrough](community/05-walkthrough.mp4)

## Using it in your own file

For a product card, give your sheet a Price column and a Photo column, with one product per row below the headers. In Google Sheets, set sharing to **Anyone with the link → Viewer** and copy the sheet URL.

In Figma, name a text layer `#Price` to show the price and a rectangle `#Photo` to load the image from the URL in the Photo column. Select the card, paste the sheet URL into the plugin, choose **Current selection**, and click **Fetch & Sync**.

For a grid of cards, put one card inside an Auto Layout frame and add `@#` to the frame’s name. The plugin uses that card as the template for the other rows. The [designer guide](DESIGNER_GUIDE.md) covers repeating layouts, component swaps, styling, and working with multiple worksheet tabs.

After you edit the sheet, choose **Re-Sync Google Sheets Data** in the same Figma file to repeat the last completed sync with its saved scope and settings.

The hosted plugin sends sheet and image requests through a Cloudflare Worker run by the maintainer. For details about storage, logs, and running your own proxy, see [where your data goes](DESIGNER_GUIDE.md#where-your-data-goes).

## Troubleshooting and support

- **The plugin can’t open the sheet.** Try opening the sheet link in a signed-out browser window. If Google asks for access, check the sheet’s sharing settings.
- **A layer shows the wrong row.** Click the intended cell in the preview to bind that row. Row numbers start at 1 below the header, so `#Price.2` uses the second price.
- **Some layers changed before you cancelled.** Use Figma’s **Undo** to reverse the changes the plugin had already applied.

[More troubleshooting](DESIGNER_GUIDE.md#troubleshooting) · [Search existing issues](https://github.com/panoptican/sheets-to-layers/issues)

## Development

Use the Node.js version in [.nvmrc](.nvmrc). Run these commands from the project folder to install the dependencies and build the plugin.

```sh
npm ci
npm run build
```

In Figma Desktop, choose **Plugins → Development → Import plugin from manifest** and select this project’s `manifest.json`. Open **Sheets to Layers** from the Development menu. While editing, use `npm run dev` to rebuild on save.

Run `npm run typecheck` and `npm test` to check your changes. The [development guide](DEVELOPMENT.md) covers the browser tests, build, and Worker setup.

## License

[MIT](LICENSE). Inspired by [Google Sheets Sync](https://docs.sheetssync.app/) by [Dave Williames](https://www.figma.com/@Dave).
