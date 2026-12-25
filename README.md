# Text Clock

A Chrome extension that replaces the new tab page with the current time, written out in words. 13:42 reads "thirteen forty-two".

- The hour starts each hour heavy and hands its weight to the minutes as they pass.
- The red dot is the second hand. It crosses the window once a minute.
- Black on light grey, or the reverse, following the system appearance.
- Move the pointer to show the twenty-four hour switch. Off gives a twelve-hour clock.

## Install

1. Open `chrome://extensions` and turn on Developer mode.
2. Choose "Load unpacked" and select the `chrome-extension` folder.

## Develop

There is no build step. Edit the files and open a new tab.

```sh
node --test
```

The typeface is [Kalnia](https://github.com/fridamedrano/Kalnia-Typeface), bundled under the SIL Open Font License.
