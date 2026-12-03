# SunPower Scene Card

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://hacs.xyz)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

An animated, read-only **energy-flow scene** for Home Assistant: solar, house, battery, grid, a day/night sky that follows the real weather, today's forecast and optional waste-collection bins. It works out of the box with the [`sunpower_reserve_local`](https://github.com/stefanodr/sunpower_reserve_local) integration, and every sensor can be mapped by hand, so it also works with any other inverter.

English | [Italiano](README.it.md)

<p align="center"><img src="docs/day-sunny.png" alt="Sunny day with solar export" width="820"></p>

| | |
|---|---|
| <img src="docs/day-rain.png" alt="Rain"><br><sub>Rain: the sun is hidden, drops fall, the battery discharges</sub> | <img src="docs/snow.png" alt="Snow"><br><sub>Snow: low solar production and low battery</sub> |
| <img src="docs/night-moon.png" alt="Night with moon"><br><sub>Night: stars, the moon with its real phase and the battery discharging</sub> | <img src="docs/dusk.png" alt="Dusk"><br><sub>Dusk: partly cloudy sky</sub> |

## Features

- **Automatic sensor detection** — the card reads the entity registry (platform + translation key), so it finds the `sunpower_reserve_local` sensors even if you renamed them or changed the Home Assistant language. It also detects Solcast (peak sensors), `sun.sun` and your weather entity.
- **Per sensor priority** — manual setting, then auto-detected, then none. A **Detect sensors** button in the editor fills everything in one click, and missing essential sensors are flagged on the card.
- **Live scene** — animated flows (solar → house, battery, grid), day / dusk / night sky, sun and moon in the right place, clouds, rain, snow and storms from your weather entity.
- **Report panels** — today's forecast, tonight's autonomy, today's balance and a summary bar.
- **No dependencies** — no button-card or other card needed.
- **Fully customisable from the visual editor** — thresholds per flow, hideable panels, house name, waste bins and calendar, themes, positions, size and animation speed.
- **Read-only** — it only displays states, it never changes anything.

## Installation

### HACS (recommended)

1. HACS → ⋮ → **Custom repositories** → add `https://github.com/stefanodr/sunpower-scene-card`, category **Dashboard**.
2. Install **SunPower Scene Card** and reload the browser.
3. *Edit dashboard → Add card → SunPower Scene Card*, then press **Detect sensors** in the editor.

### Manual

Copy `sunpower-scene-card.js` to `/config/www/` and add the resource `/local/sunpower-scene-card.js` (type *JavaScript module*) in *Settings → Dashboards → Resources*.

## Quick start

```yaml
type: custom:sunpower-scene-card
name: HOME
```

Nothing else is needed if you use `sunpower_reserve_local`. A complete example is in [`examples/dashboard.yaml`](examples/dashboard.yaml).

## How the sensors are detected

| Card | `sunpower_reserve_local` sensor |
|---|---|
| Solar power | `pv_power` |
| PV1 | `pv1_power`, `pv2_power` |
| Home consumption | `house_load` |
| Grid power | `grid_power` |
| Battery power | `battery_power` |
| Battery charge | `battery_soc` |
| Daily energy | `pv_energy_daily`, `house_energy_daily`, `grid_energy_import_daily`, `grid_energy_export_daily` |
| Battery energy | `battery_stored_energy`, `battery_usable_energy` |
| Self-use, self-sufficiency | `self_consumption_daily`, `self_sufficiency_daily` |
| Inverter temperature | `inverter_temperature` |
| Forecast | `forecast_soc_midnight`, `forecast_pv_energy_today`, `forecast_house_energy_today`, `forecast_full_time`, `forecast_reserve_time` |

Also detected: `sun.sun`, the first `weather.*` entity (`weather.home` if present), Solcast `peak_forecast_today` and `peak_time_today`, and the Waste Collection Schedule sensors and calendar.

Expected sign convention: **grid negative = export**, **battery negative = charging**. If your sensors use the opposite one, set `invert_grid` / `invert_battery`.

## Options

| Option | Default | Description |
|---|---|---|
| `name` | – | Text written on the house |
| `language` | auto | `it` or `en` (default: Home Assistant language) |
| `theme` | `default` | `default`, `contrast`, `soft` (single `colors:` still override) |
| `sky` | `auto` | `auto` (follows the sun), `day`, `night` |
| `show_forecast_panel`, `show_night_panel`, `show_recap_panel` | `true` | Bottom report panels |
| `show_chips`, `show_waste`, `show_weather`, `show_moon` | `true` | Summary bar, bins, weather effects, moon |
| `moon_mode` | `arc` | `arc` (scenic, left to right) or `real` (real position) |
| `threshold_pv`, `threshold_house`, `threshold_battery`, `threshold_grid` | 20, 20, 20, 3 | Power (W) below which a flow is idle |
| `invert_grid`, `invert_battery` | `false` | Flip the sign convention |
| `entities` | auto | Manual override of any sensor |
| `waste_calendar`, `waste_bins` | auto | See [Waste collection](#waste-collection) |
| `house_x/y`, `battery_x/y`, `inverter_x/y`, `flow_x/y`, `tree_left_x`, `tree_right_x`, `waste_x/y` | 0 (trees 64 / 820) | Element offsets (SVG units) |
| `scene_scale_x`, `max_height`, `animate_flows`, `flow_speed`, `transparent` | 1, none, true, 1, false | Size and animation |

### Waste collection

If the *Waste Collection Schedule* integration is installed, its sensors and calendar are detected automatically; the bin type and color are guessed from the name (paper, glass, organic, packaging, diapers, clothes, grass, general waste). Today's collection is completed from the calendar, because the sensors drop today's date after the day-switch time (10:00 by default). To customise:

```yaml
waste_calendar: calendar.waste_collection_schedule_my_calendar
waste_bins:
  - entity: sensor.waste_collection_schedule_paper
    name: Paper
    icon: paper        # paper | packaging | diapers | general | clothes | organic | grass | glass
    color: "#d6b64c"
```

### Moon

The moon is drawn at night only, with its **real phase** (crescent, quarter, gibbous, full; waxing or waning, mirrored in the southern hemisphere). Turn it off with `show_moon: false`. Its path is chosen with `moon_mode`:

| `moon_mode` | Behaviour |
|---|---|
| `arc` (default) | Scenic arc like the sun: it rises on the left, crosses the sky at its highest point and sets on the right. Driven by the real moon hour angle, so it moves all night at the real speed and the timing is right; before rising and after setting it keeps moving low in the sky. It is always visible at night. |
| `real` | Real azimuth and altitude (computed from your Home Assistant latitude and longitude, or from your own `moon_alt` / `moon_az` sensors in `entities`). Below the horizon it is drawn low in the sky. |

The phase and the position are computed from your location with standard astronomical formulas (as in SunCalc; accuracy about 1°).

## Troubleshooting

- **The card is too tall** — set `max_height` (for example `70vh` or `calc(100vh - 165px)`). If the sides are left empty, raise `scene_scale_x` (for example `1.25`).
- **"Missing sensors" appears at the bottom** — press **Detect sensors** in the editor, or choose the entities by hand.
- **Sensors are not detected** — the detection needs a recent frontend that exposes `platform` and `translation_key` in the entity registry; otherwise set them manually.
- **Today's waste collection disappears after 10:00** — set `waste_calendar` to the Waste Collection Schedule calendar.
- **The sun is shown during rain or snow** — it is hidden when the weather entity reports rain, snow, hail or storm; check that the right `weather` entity is selected.

## Requirements

- A recent Home Assistant frontend.
- For the forecast panels: `sunpower_reserve_local` 0.5.0 or later (optionally with Solcast).

## Credits and license

Moon formulas follow the well-known SunCalc algorithms. Released under the [MIT License](LICENSE).
