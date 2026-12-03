# SunPower Scene Card

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://hacs.xyz)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Scena animata dei **flussi di energia** per Home Assistant, in sola lettura: fotovoltaico, casa, batteria, rete, un cielo giorno/notte che segue il meteo reale, le previsioni di oggi e i bidoni della raccolta rifiuti (facoltativi). Funziona subito con l'integrazione [`sunpower_reserve_local`](https://github.com/stefanodr/sunpower_reserve_local) e ogni sensore si può associare a mano, quindi va bene anche con qualsiasi altro inverter.

[English](README.md) | Italiano

<p align="center"><img src="docs/day-sunny.png" alt="Giornata di sole con immissione in rete" width="820"></p>

| | |
|---|---|
| <img src="docs/day-rain.png" alt="Pioggia"><br><sub>Pioggia: il sole è nascosto, cadono le gocce, la batteria si scarica</sub> | <img src="docs/snow.png" alt="Neve"><br><sub>Neve: poca produzione solare e batteria quasi scarica</sub> |
| <img src="docs/night-moon.png" alt="Notte con luna"><br><sub>Notte: stelle, luna con la fase reale e batteria in scarica</sub> | <img src="docs/dusk.png" alt="Tramonto"><br><sub>Tramonto: cielo parzialmente nuvoloso</sub> |

## Caratteristiche

- **Rilevamento automatico dei sensori** — la scheda legge il registro entità (piattaforma + chiave di traduzione), quindi trova i sensori di `sunpower_reserve_local` anche se li hai rinominati o hai cambiato la lingua di Home Assistant. Rileva anche Solcast (sensori del picco), `sun.sun` e la tua entità meteo.
- **Priorità per ogni sensore** — prima l'impostazione manuale, poi il rilevamento automatico, poi nulla. Il pulsante **Rileva sensori** nell'editor compila tutto con un clic, e i sensori essenziali mancanti sono segnalati sulla scheda.
- **Scena dal vivo** — flussi animati (fotovoltaico → casa, batteria, rete), cielo di giorno / tramonto / notte, sole e luna nella posizione giusta, nuvole, pioggia, neve e temporali dalla tua entità meteo.
- **Pannelli di report** — previsione di oggi, autonomia di stanotte, bilancio di oggi e barra riepilogo.
- **Nessuna dipendenza** — non servono button-card né altre schede.
- **Tutto personalizzabile dall'editor visuale** — soglie per flusso, pannelli nascondibili, nome della casa, bidoni e calendario rifiuti, temi, posizioni, dimensioni e velocità delle animazioni.
- **Sola lettura** — mostra soltanto gli stati, non modifica nulla.

## Installazione

### HACS (consigliata)

1. HACS → ⋮ → **Repository personalizzati** → aggiungi `https://github.com/stefanodr/sunpower-scene-card`, categoria **Dashboard**.
2. Installa **SunPower Scene Card** e ricarica il browser.
3. *Modifica plancia → Aggiungi scheda → SunPower Scene Card*, poi premi **Rileva sensori** nell'editor.

### Manuale

Copia `sunpower-scene-card.js` in `/config/www/` e aggiungi la risorsa `/local/sunpower-scene-card.js` (tipo *Modulo JavaScript*) in *Impostazioni → Plance → Risorse*.

## Avvio rapido

```yaml
type: custom:sunpower-scene-card
name: CASA
```

Se usi `sunpower_reserve_local` non serve altro. Un esempio completo è in [`examples/dashboard.yaml`](examples/dashboard.yaml).

## Come vengono rilevati i sensori

| Scheda | Sensore di `sunpower_reserve_local` |
|---|---|
| Potenza fotovoltaico | `pv_power` |
| PV2 | `pv1_power`, `pv2_power` |
| Consumo casa | `house_load` |
| Potenza rete | `grid_power` |
| Potenza batteria | `battery_power` |
| Carica batteria | `battery_soc` |
| Energia giornaliera | `pv_energy_daily`, `house_energy_daily`, `grid_energy_import_daily`, `grid_energy_export_daily` |
| Energia batteria | `battery_stored_energy`, `battery_usable_energy` |
| Autoconsumo, autosufficienza | `self_consumption_daily`, `self_sufficiency_daily` |
| Temperatura inverter | `inverter_temperature` |
| Previsioni | `forecast_soc_midnight`, `forecast_pv_energy_today`, `forecast_house_energy_today`, `forecast_full_time`, `forecast_reserve_time` |

Vengono rilevati anche: `sun.sun`, la prima entità `weather.*` (`weather.home` se presente), i sensori Solcast `peak_forecast_today` e `peak_time_today`, e i sensori e il calendario di Waste Collection Schedule.

Convenzione dei segni attesa: **rete negativa = immissione**, **batteria negativa = carica**. Se i tuoi sensori usano quella opposta, imposta `invert_grid` / `invert_battery`.

## Opzioni

| Opzione | Predefinito | Descrizione |
|---|---|---|
| `name` | – | Testo scritto sulla casa |
| `language` | auto | `it` o `en` (predefinito: lingua di Home Assistant) |
| `theme` | `default` | `default`, `contrast`, `soft` (i `colors:` singoli prevalgono) |
| `sky` | `auto` | `auto` (segue il sole), `day`, `night` |
| `show_forecast_panel`, `show_night_panel`, `show_recap_panel` | `true` | Pannelli di report in basso |
| `show_chips`, `show_waste`, `show_weather`, `show_moon` | `true` | Barra riepilogo, bidoni, effetti meteo, luna |
| `moon_mode` | `arc` | `arc` (scenografico, da sinistra a destra) o `real` (posizione reale) |
| `threshold_pv`, `threshold_house`, `threshold_battery`, `threshold_grid` | 20, 20, 20, 3 | Potenza (W) sotto cui il flusso è fermo |
| `invert_grid`, `invert_battery` | `false` | Inverte la convenzione dei segni |
| `entities` | auto | Sostituzione manuale di qualsiasi sensore |
| `waste_calendar`, `waste_bins` | auto | Vedi [Raccolta rifiuti](#raccolta-rifiuti) |
| `house_x/y`, `battery_x/y`, `inverter_x/y`, `flow_x/y`, `tree_left_x`, `tree_right_x`, `waste_x/y` | 0 (alberi 64 / 820) | Spostamenti degli elementi (unità SVG) |
| `scene_scale_x`, `max_height`, `animate_flows`, `flow_speed`, `transparent` | 1, none, true, 1, false | Dimensioni e animazioni |

### Raccolta rifiuti

Se è installata l'integrazione *Waste Collection Schedule*, sensori e calendario vengono rilevati da soli; tipo di bidone e colore sono dedotti dal nome (carta, vetro, organico, imballaggi, pannolini, indumenti, sfalci, indifferenziato). La raccolta di oggi è completata dal calendario, perché i sensori eliminano la data odierna dopo l'ora di cambio giorno (le 10:00 di default). Per personalizzare:

```yaml
waste_calendar: calendar.waste_collection_schedule_mio_calendario
waste_bins:
  - entity: sensor.waste_collection_schedule_paper
    name: Carta
    icon: paper        # paper | packaging | diapers | general | clothes | organic | grass | glass
    color: "#d6b64c"
```

### Luna

La luna è disegnata solo di notte, con la sua **fase reale** (spicchio, quarto, gibbosa, piena; crescente o calante, specchiata nell'emisfero sud). Si disattiva con `show_moon: false`. Il percorso si sceglie con `moon_mode`:

| `moon_mode` | Comportamento |
|---|---|
| `arc` (predefinito) | Arco scenografico come il sole: sorge a sinistra, attraversa il cielo nel punto più alto e tramonta a destra. È guidato dall'angolo orario reale della luna, quindi si muove tutta la notte alla velocità reale e i tempi sono giusti; prima del sorgere e dopo il tramonto continua a spostarsi bassa nel cielo. È sempre visibile di notte. |
| `real` | Azimut e altezza reali (calcolati da latitudine e longitudine di Home Assistant, oppure dai tuoi sensori `moon_alt` / `moon_az` in `entities`). Sotto l'orizzonte è disegnata bassa nel cielo. |

Fase e posizione sono calcolate dalla tua posizione con formule astronomiche standard (come in SunCalc; precisione circa 1°).

## Risoluzione dei problemi

- **La scheda è troppo alta** — imposta `max_height` (per esempio `70vh` o `calc(100vh - 165px)`). Se restano vuoti i lati, aumenta `scene_scale_x` (per esempio `1.25`).
- **In basso compare «Sensori mancanti»** — premi **Rileva sensori** nell'editor, oppure scegli le entità a mano.
- **I sensori non vengono rilevati** — il rilevamento richiede un frontend recente che esponga `platform` e `translation_key` nel registro entità; altrimenti impostali a mano.
- **La raccolta di oggi sparisce dopo le 10:00** — imposta `waste_calendar` con il calendario di Waste Collection Schedule.
- **Il sole compare durante pioggia o neve** — viene nascosto quando l'entità meteo indica pioggia, neve, grandine o temporale; controlla di aver scelto l'entità `weather` giusta.

## Requisiti

- Frontend di Home Assistant recente.
- Per i pannelli di previsione: `sunpower_reserve_local` 0.5.0 o successiva (facoltativamente con Solcast).

## Crediti e licenza

Le formule della luna seguono i noti algoritmi di SunCalc. Rilasciato con [licenza MIT](LICENSE).
