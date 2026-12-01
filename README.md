# SunPower Scene Card

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://hacs.xyz)

An animated, read-only **energy-flow scene** for Home Assistant: solar, house, battery, grid, day/night sky, weather, today's forecast and optional waste-collection bins. It is built to work out of the box with the [`sunpower_reserve_local`](https://github.com/stefanodr/sunpower_reserve_local) integration, but every sensor can be mapped by hand, so it works with any inverter.

English | [Italiano](README.it.md)

## Features

- **Automatic sensor detection**: the card reads the entity registry (platform + translation key), so it finds the `sunpower_reserve_local` sensors even if you renamed them or changed the HA language. Also detects Solcast (peak sensors), `sun.sun` and the first `weather.*` entity.
- **Priority per sensor**: manual setting → auto-detected → none. A "Detect sensors" button in the editor fills everything in one click. Missing essentials are flagged on the card.
- **No dependencies** (no button-card needed).
- **10 customisations** (all in the visual editor): detection, per-flow thresholds, hideable panels, house name, flexible waste bins and calendar, moon computed from your HA location, Italian/English texts, color themes, element positions, sky mode.
- Read-only: it only displays states, it never changes anything.

## Installation (HACS)

1. HACS → Custom repositories → add this repository, category **Dashboard**.
2. Install **SunPower Scene Card** and reload the browser.
3. Add the card: *Edit dashboard → Add card → SunPower Scene Card* (or YAML below).

```yaml
type: custom:sunpower-scene-card
name: HOME
```

Manual install: copy `sunpower-scene-card.js` to `/config/www/` and add the resource `/local/sunpower-scene-card.js` (JavaScript module).

## Options

| Option | Default | Description |
|---|---|---|
| `name` | – | Text written on the house |
| `language` | auto | `it` or `en` |
| `theme` | `default` | `default`, `contrast`, `soft` (individual `colors:` still override) |
| `sky` | `auto` | `auto` (sun), `day`, `night` |
| `show_forecast_panel` / `show_night_panel` / `show_recap_panel` | `true` | Bottom report panels |
| `show_chips` / `show_waste` / `show_weather` / `show_moon` | `true` | Summary bar, bins, clouds/rain, moon |
| `threshold_pv` / `_house` / `_battery` / `_grid` | 20/20/20/3 | Power (W) under which a flow is idle |
| `invert_grid` / `invert_battery` | `false` | Flip the sign if your sensors use the opposite convention (expected: grid negative = export, battery negative = charging) |
| `entities` | auto | Manual override of any sensor (keys in the editor) |
| `waste_calendar`, `waste_bins` | auto | See below |
| `house_x/y`, `battery_x/y`, `inverter_x/y`, `flow_x/y`, `tree_left_x`, `tree_right_x`, `waste_x/y` | 0 | Element offsets (SVG units) |
| `scene_scale_x`, `max_height`, `animate_flows`, `flow_speed`, `transparent` | 1, none, true, 1, false | Size and animation |

See [`examples/dashboard.yaml`](examples/dashboard.yaml).

### Waste collection

If the *Waste Collection Schedule* integration is installed, its sensors and calendar are auto-detected; bin type and color are guessed from the name (paper, glass, organic, packaging, diapers, clothes, grass, general). Today's collection is completed from the calendar, because the sensors drop today's date after the day-switch time. To customise, use `waste_bins` (`entity`, `name`, `icon`, `color`) and `waste_calendar`.

### Moon

By default the moon position is computed from your Home Assistant latitude/longitude (standard astronomical formulas, as in SunCalc; accuracy about 1°, enough for the drawing). Optionally set `moon_alt`/`moon_az` sensors in `entities`.

## Requirements

- A recent Home Assistant frontend (the entity registry must expose `platform` and `translation_key`). Without it, set the sensors by hand.
- For the forecast panels: `sunpower_reserve_local` ≥ 0.5.0 (optionally with Solcast).

## License

MIT
