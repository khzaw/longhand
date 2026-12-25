# Longhand

A Chrome extension that replaces the new tab page with the current time, written out in words. 13:42 reads THIRTEEN FORTY TWO.

The words sit on a grid of twelve columns and five rows. Twelve, because the longest numbers are twelve characters. Twelve by five is sixty cells, so the grid is also the second hand: each second lights the next cell, in red, and leaves a brighter dot behind it.

- Black and white, following the system appearance.
- Move the pointer to switch between 24-hour and 12-hour.

## Install

1. Open `chrome://extensions` and turn on Developer mode.
2. Choose "Load unpacked" and select the `chrome-extension` folder.

## Develop

There is no build step. Edit the files and open a new tab.

```sh
node --test
```

The typeface is [Barlow](https://github.com/jpt/barlow), bundled under the SIL Open Font License.
