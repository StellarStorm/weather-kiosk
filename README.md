# Weather Kiosk

Turn an old phone into a dedicated, always-on weather display. Weather Kiosk is a full-screen weather page built to run on a phone on a stand, in landscape, launched from the home screen so it looks like an appliance rather than an app.

No build step, backend, account or API key. It's static files, so you can use the hosted copy, host your own on GitHub Pages, or serve it from your own computer.

**Live version:** [stellarstorm.github.io/weather-kiosk](https://stellarstorm.github.io/weather-kiosk/)

**Original project:** [badscrew/weather-kiosk](https://github.com/badscrew/weather-kiosk)

## Three looks

Switch between them on the device (tap the location name, then **Display**) or in `config.js`.

**Modern:** smooth type on a dark blue background.

![Modern theme](imgs/theme-modern.png)

**Panel:** an instrument-panel look with condensed type, flat charcoal and printed labels.

![Panel theme](imgs/theme-panel.png)

**LCD:** a classic home weather station with seven-segment digits and faint unlit segments.

![LCD theme](imgs/theme-lcd.png)

## Features

- Current conditions at a glance: a large temperature and icon, feels-like, today's high and low, wind speed and direction, humidity, chance and amount of rain, sunrise, sunset and moon phase
- Rain chance for the next 4 hours in 15-minute steps, shown where a model provides real 15-minute data (the US, France and central Europe)
- Tap the temperature panel to see today hour by hour
- Optional forecast for the next 3 or 7 days
- Large clock and date
- Fills the whole screen of any phone held sideways
- Settings on the device itself: location, language, style, units, 12- or 24-hour clock, upcoming days, and where the current temperature comes from
- **US accuracy options:** NOAA's National Blend of Models for the forecast, and measured readings from nearby National Weather Service stations for "now"
- French weather alerts (Météo-France Vigilance) for locations in France
- Refreshes every 15 minutes; no account, tracking or API key

## Getting started

There are three ways to run it. Whichever you pick, the phone setup afterwards is the same.

### Option 1: Use the hosted version (easiest)

Nothing to install or host. On the phone, open [stellarstorm.github.io/weather-kiosk](https://stellarstorm.github.io/weather-kiosk/) and follow [Setting up an old phone as the display](#setting-up-an-old-phone-as-the-display).

Then set it up on the phone:

1. Tap the location name at the top left. Search for your city, or tap **Use my location**.
2. In the same window, tap **Display** to choose the style, units, clock and the other options.

Your choices are saved on that phone only, so they don't affect anyone else using the same address. The hosted copy updates when its owner publishes changes. To control updates yourself, use option 2.

### Option 2: Host your own copy on GitHub Pages

Do this if you want to change the defaults in `config.js` or the code itself.

1. Fork this repository on GitHub.
2. Edit `config.js` in your fork (see [Configuration](#configuration)). At minimum, set your coordinates and units.
3. In your fork, go to **Settings → Pages**. Set **Source** to "Deploy from a branch", choose your branch (for example `main`) and the `/ (root)` folder, then click **Save**.
4. After a minute or two the site is live at `https://<your-username>.github.io/<repo-name>/`.

Every push to that branch republishes the site within a couple of minutes. GitHub Pages serves over HTTPS, so **Use my location** works.

### Option 3: Run it on your own computer

Handy for trying changes before publishing them. Any static file server works; Python's is built into macOS and most Linux systems. In the project folder, run:

```bash
python3 -m http.server 8000
```

- **On the same computer:** open <http://localhost:8000>.
- **On a phone on the same Wi-Fi:** open `http://<your-computer's-IP>:8000`, for example `http://192.168.1.20:8000`. On a Mac, the IP address is in **System Settings → Wi-Fi → Details**.

Things to know about running locally:

- The computer has to stay on and running the server for the phone to keep working, so for a permanent display use option 1 or 2.
- **Use my location** only works over HTTPS or on `localhost`, so from another device you'll need to search for your city instead.
- Opening `index.html` directly as a file also works in a desktop browser, but a phone can't open files on your computer.

## Setting up an old phone as the display

The best setup is the page saved to the phone's home screen, opened from that icon, with the phone on a stand on its side and plugged in. Any phone from roughly the last eight years works; an iPhone 8 or newer is plenty.

### iPhone

1. **Open the page in Safari** (it has to be Safari for the next step).
2. **Add it to the home screen:** tap **Share** → **Add to Home Screen** → **Add**. Launched from that icon, it runs full screen with no address bar.
3. **Open it from the home-screen icon** and turn the phone on its side.
4. **Keep the screen on:** **Settings → Display & Brightness → Auto-Lock → Never**.
5. **Lock the phone to this page** (recommended): turn on **Settings → Accessibility → Guided Access**. Open the weather page, then triple-click the side button (or the home button on an iPhone 8) and tap **Start**. This stops stray taps and swipes from leaving the page. Triple-click again and enter the passcode to exit.
6. **Silence it:** turn on a Focus such as **Do Not Disturb** that's always on, so notifications don't pop up over the display.
7. **Look after the battery:** keep it plugged in and turn on **Settings → Battery → Battery Health & Charging → Optimized Battery Charging**, which holds the battery below full most of the time.

iPhones can only lock rotation in portrait, so on its side the screen can still rotate if the phone is picked up. On a stand this doesn't matter.

### Android

The same idea works in Chrome:

1. Open the page in Chrome, then tap the **⋮** menu → **Add to Home screen** (or **Install app**).
2. Open it from the home-screen icon and turn the phone on its side.
3. Keep the screen on by setting **Settings → Display → Screen timeout** to the longest option. Many phones also have **Developer options → Stay awake** to keep the screen on while charging.
4. Use **Screen pinning** (**Settings → Security → App pinning**) to lock the phone to the page.

### After an update

A page opened from the home screen keeps the version it loaded until it's relaunched. After you publish a change, close the app (swipe it away in the app switcher) and open it again from the icon.

### Troubleshooting

- **An empty band along the bottom on an iPhone:** iOS sometimes reports a too-short screen when a home-screen page opens while the phone is already on its side. Turn the phone upright and back, or close and reopen the app.
- **Taps don't seem to land:** if the phone was rotated while the page was loading, give it a second to resize. If it's still off, close and reopen the app.
- **The display shows old settings after a change to `config.js`:** settings chosen on the phone take priority over `config.js`. Tap the location name → **Display** → **Reset to defaults**.

## Configuration

`config.js` sets the defaults for every device that loads your copy:

```js
window.KIOSK_CONFIG = {
  locationName: "",                  // "" lets the geocoder fill in the city name
  latitude: 40.7128,                  // your location in decimal degrees
  longitude: -74.0060,
  units: "imperial",                  // "imperial" (°F, mph, in) or "metric" (°C, km/h, mm)
  showForecast: false,                // true adds the upcoming-days forecast
  layout: "display",                  // "display" for a phone on a stand; "kiosk" is the original 800x480 layout
  theme: "lcd",                       // "modern", "panel" or "lcd"
  forecastModel: "ncep_nbm_conus",    // US only: NOAA's National Blend of Models; "" for Open-Meteo's default
  useNwsObservations: true,           // US only: measured "now" readings from nearby NWS stations
  clockFormat: "12h",                 // "12h" or "24h"
  timezone: "auto",                   // IANA timezone, or "auto" from the coordinates
  refreshMinutes: 15,
};
```

Choices made on a phone are saved on that phone and take priority over `config.js`:

- **Location and language** (tap the location name): saved as `kiosk.location` and `kiosk.lang`.
- **Style, units, clock, upcoming days and current-temperature source** (tap the location name, then **Display**): saved as `kiosk.settings`. **Reset to defaults** in that window goes back to `config.js`.

The US options fall back automatically elsewhere: `forecastModel` uses Open-Meteo's default model when the chosen one has no data for your location, and `useNwsObservations` keeps the model's values when there are no National Weather Service stations nearby.

### How "now" is worked out in the US

With `useNwsObservations` on, the current temperature, humidity and wind come from the four nearest National Weather Service stations. Readings older than 90 minutes are ignored. Each remaining reading is adjusted by how much the forecast says the temperature has changed since it was taken, then the readings are averaged, with closer and fresher stations counting more. Wind comes from the closest station that reports it. The browser console logs which stations were used on each refresh.

## Data sources

- Weather forecast and 15-minute rain chance: [Open-Meteo](https://open-meteo.com/) (no key)
- Current conditions in the US: [National Weather Service API](https://www.weather.gov/documentation/services-web-api) (no key)
- City search: [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api)
- City name from coordinates: [BigDataCloud client API](https://www.bigdatacloud.com/free-api/free-reverse-geocode-to-city-api) (no key)
- French département from coordinates: [geo.api.gouv.fr](https://geo.api.gouv.fr/)
- French weather alerts: Météo-France Vigilance (`webservice.meteofrance.com/v3/warning/full`). This uses the public mobile-app token; if Météo-France ever changes it, alerts stop appearing while everything else keeps working.
- Fonts for the panel and LCD styles: [Barlow Semi Condensed](https://fonts.google.com/specimen/Barlow+Semi+Condensed) and [DSEG](https://github.com/keshikan/DSEG), loaded from jsDelivr

## Customization tips

- **Colours and sizes for each style** are near the end of `style.css`, under the `.theme-panel` and `.theme-lcd` sections. The modern style uses the `.display-layout` rules above them.
- **How visible the LCD's unlit segments are** is the last number in `--lcd-ghost` in `style.css`; larger is more visible.
- **Weather icons** are mapped from weather codes in the `WMO_ICONS` table in `app.js`; condition names come from `i18n.js`.
- **To add a language**, extend `UI`, `WMO_LABELS` and `ALERT_LABELS` in `i18n.js`, then add an `<option>` to the language list in `index.html`. Untranslated interface text falls back to English.

## Acknowledgements

- [Open-Meteo](https://open-meteo.com/): free weather forecast API for the forecast and the 15-minute rain strip
- [National Weather Service](https://www.weather.gov/): free station observations for current conditions in the US
- [Open-Meteo Geocoding](https://open-meteo.com/en/docs/geocoding-api): city search in the location window
- [BigDataCloud](https://www.bigdatacloud.com/): keyless reverse geocoding for the city name
- [geo.api.gouv.fr](https://geo.api.gouv.fr/): French government geocoding, used for the Vigilance lookup
- [Météo-France Vigilance](https://vigilance.meteofrance.fr/): official French weather alerts
- [DSEG](https://github.com/keshikan/DSEG) (SIL Open Font License) and [Barlow](https://github.com/jpt/barlow) (SIL Open Font License): fonts for the LCD and panel styles

Weather icons in the `icons/` folder are hand-drawn SVGs released under the same license as the rest of this repository. Emoji are avoided so the display looks the same on every device.

## License

Copyright (C) 2026 badscrew

Weather Kiosk is free software: you can redistribute it and/or modify it under
the terms of the GNU General Public License as published by the Free Software
Foundation, either version 3 of the License, or (at your option) any later
version.

This program is distributed in the hope that it will be useful, but WITHOUT ANY
WARRANTY; without even the implied warranty of MERCHANTABILITY or FITNESS FOR A
PARTICULAR PURPOSE. See the GNU General Public License for more details.

You should have received a copy of the GNU General Public License along with
this program. See the [`LICENSE`](LICENSE) file or
<https://www.gnu.org/licenses/>.

The hand-drawn SVG icons in `icons/` are released under the same GPL-3.0 license
as the rest of this repository.
