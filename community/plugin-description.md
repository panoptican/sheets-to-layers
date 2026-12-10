Fill your Figma designs with content from Google Sheets. One row can supply a product card’s name, price, and photo. When a price changes, edit it in the sheet and sync the same card again.

Give anyone with the link permission to view the sheet, then paste its URL into the plugin. A text layer named `#Price` reads from the Price column. To use one particular price, select the layer, choose **Current selection**, and click **Fetch**. Click the price in the preview, then choose **Review sync** and **Sync layers** to put it on the card.

For a whole grid, add `@#` to the name of the Auto Layout frame that holds your first card. The plugin repeats the card for each data row. Other columns can supply image URLs, choose component variants, or set layer colors.

Try the [Sheets to Layers Playground](https://www.figma.com/community/file/1712882526129001251) to fill a baseball scorecard and an eight-season batting table. The [designer guide](https://github.com/panoptican/sheets-to-layers/blob/main/DESIGNER_GUIDE.md) covers layer names, images, and working with multiple worksheet tabs.

Inspired by [Google Sheets Sync](https://docs.sheetssync.app/) by [Dave Williames](https://www.figma.com/@Dave).
