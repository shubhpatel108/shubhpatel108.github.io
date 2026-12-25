# Atlas by night (parked preview)

Work-in-progress night version of the US map. Not wired to the theme switch yet:
on this branch the US plate always uses the night map.

- `assets/travel-map-night.svg`: recoloured US map + city lights, stars and moon
- `assets/night.css`: night overrides for the travel page
- `tools/night-map/night.mjs`: regenerates the night SVG from `assets/travel-map.svg`
  (run from a folder with `d3-geo`, `topojson-client` and `us-atlas` installed:
  `node night.mjs out.svg`)

To finish: load the night map and night.css only in dark mode, add the theme switch
to the atlas, refine the visited-state fill, then make India, SE Asia and world maps.
