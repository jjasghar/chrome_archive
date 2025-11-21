# Archive.ph Chrome Extension

>[!IMPORTANT]
> This is for educational purposes only. This shows how easy it is to put link to open in via the right hand click.

A Chrome extension that allows you to right-click on any link and open it via archive.ph.

## Features

- Right-click on any link to see "Open in Archive.ph" option
- Automatically opens the link in a new tab via archive.ph

## Installation

### Direct Installation (Development)

1. Open Chrome and navigate to `chrome://extensions/`
2. Enable **"Developer mode"** in the top right corner
3. Click **"Load unpacked"** button
4. Navigate to this extension folder and select it
5. The extension will be loaded and ready to use

## Usage

1. Right-click on any link on a webpage
2. Select "Open in Archive.ph" from the context menu
3. A new tab will open with the link archived via archive.ph

## Development

This extension uses the Chrome Extensions API (Manifest V3) and is designed for Chrome. The code is compatible with:
- Chrome (primary target)
- Edge (Chromium-based, should work with minor adjustments if needed)

## Files

- `manifest.json` - Extension manifest file (Chrome Manifest V3 format)
- `background.js` - Background service worker that handles context menu clicks
- `icons/` - Extension icons
- `README.md` - This file

## Notes

- The extension requires permissions for `contextMenus` and `tabs`
- It only appears in the context menu when right-clicking on links
- The archive.ph URL format is: `https://archive.ph/<original-url>`

## License

Licensed under the Apache License, Version 2.0. See [LICENSE](LICENSE) for details.

