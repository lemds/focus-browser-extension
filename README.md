# Focus Mode Browser Extension (JavaScript)

A Chrome/Edge extension (Manifest V3) that blocks distracting websites while Focus Mode is on.
You choose the block list from the popup.

## Requirements
- Chrome, Edge or any Chromium-based browser

## Install (developer mode)
1. Open `chrome://extensions`
2. Enable **Developer mode**
3. Click **Load unpacked** and select this folder
4. Pin the extension and click its icon to toggle Focus Mode

## How it works
- The popup saves `enabled` and `sites` in `chrome.storage.local`
- `background.js` converts them into `declarativeNetRequest` redirect rules
- Blocked pages are redirected to `blocked.html`

## Ideas to extend
- Timer (Pomodoro) that turns focus mode off automatically
- Daily statistics of blocked attempts
