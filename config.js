// Weather Kiosk configuration
// Edit these values to match your setup. The picker dialog can override
// any of these at runtime (and persists the choice in localStorage), so
// the values below are just the initial defaults.
window.KIOSK_CONFIG = {
  // Display name shown in the header.
  // Set to "" to use the resolved city name from coordinates.
  locationName: "",

  // Coordinates (decimal degrees). Defaults to the Royal Observatory,
  // Greenwich. Use the picker dialog or edit these values to your city.
  latitude: 51.4779,
  longitude: 0.0015,

  // "metric" => °C, km/h, mm | "imperial" => °F, mph, inch
  units: "imperial",

  // Show the upcoming-days forecast next to today's panel.
  // false => today only (the today panel fills the screen)
  showForecast: false,

  // "kiosk"   => original 800x480 dashboard look
  // "display" => for a dedicated screen like an old phone on a stand:
  //              fills the screen, no card boxes, big temperature
  layout: "display",

  // Look of the "display" layout:
  // "modern" => smooth iPhone-style type on a dark blue background
  // "panel"  => instrument panel: condensed type, flat charcoal, text labels
  // "lcd"    => classic home weather station LCD with segment digits
  theme: "panel",

  // Open-Meteo forecast model. "" = Open-Meteo's default blend.
  // "ncep_nbm_conus" = NOAA's National Blend of Models, the basis of official
  // US forecasts (US only; other locations fall back to the default).
  forecastModel: "ncep_nbm_conus",

  // US only: show the nearest National Weather Service station's measured
  // temperature, humidity and wind instead of the model estimate.
  // Ignored automatically outside the US.
  useNwsObservations: true,

  // 12-hour or 24-hour clock
  clockFormat: "24h", // "12h" or "24h"

  // IANA timezone, or "auto" to derive from coordinates
  timezone: "auto",

  // Auto-refresh interval (minutes)
  refreshMinutes: 15,
};
