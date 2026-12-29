# synscan-setup

A static web page that uses your phone or laptop to provide the information needed during the initialization process of a Sky-Watcher SynScan V5 Hand Controller, so that alignment can be completed. This information includes location, time zone, elevation, date, time, and daylight saving.

To fill in your location automatically, the page needs your browser's permission to access it. Note - You can also enter your coordinates manually.

All information entered into the page is handled and stored locally in your browser. The page does not send your location or any other information you enter to any server.

<img src="screenshot.jpg" alt="SynScan setup page in night red mode, showing the values to enter on the hand controller" width="300">

## How to use

1. **Open the page:** https://niallmcl.github.io/synscan-setup/
2. Tap **Use this device's location**, or type in your coordinates manually.
3. Provide the webpage with permission to access your device's location, if requested.
4. Check the elevation**, or type it in if your device doesn't provide it.
5. Enter each value on the hand controller in the order shown.

You can save regular observing sites, and switch to a red display for use in the dark.

## Offline use

Open the page once while online. When the bottom of the page says it is saved on your device, it will open without a connection.

## Limitations

- Prompts and their order may differ with other firmware versions.
- The time comes from your device's clock. Please make sure it is correct.
- **Elevation from a device can be off by tens of metres. The controller only uses it to correct for atmospheric refraction, so an exact value may not be necessary.
- The Polaris check only applies to equatorial mounts in the northern hemisphere, and it cannot detect a wrong latitude.

## Disclaimer

This is an unofficial personal project and is not affiliated with or endorsed by Sky-Watcher.

## Note

- This project was vibe-coded with Claude.
- The initialization steps were tested on a Sky-Watcher SynScan V5 Hand Controller (firmware version 06.00.07) with a Sky-Watcher AZ-GTi mount.
