# SunPower Scene Card

[![hacs_badge](https://img.shields.io/badge/HACS-Custom-orange.svg)](https://hacs.xyz)

Scena animata dei **flussi di energia** per Home Assistant, in sola lettura: fotovoltaico, casa, batteria, rete, cielo giorno/notte, meteo, previsioni di oggi e bidoni della raccolta rifiuti (facoltativi). Funziona subito con l'integrazione [`sunpower_reserve_local`](https://github.com/stefanodr/sunpower_reserve_local), ma ogni sensore si può associare a mano, quindi va bene con qualsiasi inverter.

[English](README.md) | Italiano

## Caratteristiche

- **Rilevamento automatico dei sensori**: la scheda legge il registro entità (piattaforma + chiave di traduzione), quindi trova i sensori di `sunpower_reserve_local` anche se li hai rinominati o hai cambiato lingua. Rileva anche Solcast (sensori del picco), `sun.sun` e la prima entità `weather.*`.
- **Priorità per ogni sensore**: impostazione manuale → rilevato → nessuno. Il pulsante «Rileva sensori» nell'editor compila tutto con un clic. I sensori essenziali mancanti sono segnalati sulla scheda.
- **Nessuna dipendenza** (non serve button-card).
- **10 personalizzazioni** (tutte nell'editor visuale): rilevamento, soglie per flusso, pannelli nascondibili, nome della casa, bidoni e calendario rifiuti flessibili, luna calcolata dalla posizione di HA, testi italiano/inglese, temi colore, posizioni degli elementi, modalità del cielo.
- Sola lettura: mostra solo gli stati, non modifica nulla.

## Installazione (HACS)

1. HACS → Repository personalizzati → aggiungi questo repository, categoria **Dashboard**.
2. Installa **SunPower Scene Card** e ricarica il browser.
3. Aggiungi la scheda: *Modifica plancia → Aggiungi scheda → SunPower Scene Card* (oppure YAML qui sotto).

```yaml
type: custom:sunpower-scene-card
name: CASA
```

Installazione manuale: copia `sunpower-scene-card.js` in `/config/www/` e aggiungi la risorsa `/local/sunpower-scene-card.js` (modulo JavaScript).

## Opzioni

| Opzione | Predefinito | Descrizione |
|---|---|---|
| `name` | – | Testo scritto sulla casa |
| `language` | auto | `it` o `en` |
| `theme` | `default` | `default`, `contrast`, `soft` (i `colors:` singoli prevalgono) |
| `sky` | `auto` | `auto` (sole), `day`, `night` |
| `show_forecast_panel` / `show_night_panel` / `show_recap_panel` | `true` | Pannelli in basso |
| `show_chips` / `show_waste` / `show_weather` / `show_moon` | `true` | Barra riepilogo, bidoni, nuvole/pioggia, luna |
| `threshold_pv` / `_house` / `_battery` / `_grid` | 20/20/20/3 | Potenza (W) sotto cui il flusso è fermo |
| `invert_grid` / `invert_battery` | `false` | Inverte il segno se i tuoi sensori usano la convenzione opposta (attesa: rete negativa = immissione, batteria negativa = carica) |
| `entities` | auto | Sostituzione manuale di un sensore (chiavi nell'editor) |
| `waste_calendar`, `waste_bins` | auto | Vedi sotto |
| `house_x/y`, `battery_x/y`, `inverter_x/y`, `flow_x/y`, `tree_left_x`, `tree_right_x`, `waste_x/y` | 0 | Spostamenti degli elementi (unità SVG) |
| `scene_scale_x`, `max_height`, `animate_flows`, `flow_speed`, `transparent` | 1, none, true, 1, false | Dimensioni e animazioni |

Vedi [`examples/dashboard.yaml`](examples/dashboard.yaml).

### Raccolta rifiuti

Se è installata l'integrazione *Waste Collection Schedule*, sensori e calendario vengono rilevati da soli; tipo di bidone e colore sono dedotti dal nome (carta, vetro, organico, imballaggi, pannolini, indumenti, sfalci, indifferenziato). La raccolta di oggi è completata dal calendario, perché i sensori eliminano la data odierna dopo l'ora di cambio giorno. Per personalizzare usa `waste_bins` (`entity`, `name`, `icon`, `color`) e `waste_calendar`.

### Luna

Di default la posizione della luna è calcolata da latitudine e longitudine di Home Assistant (formule astronomiche standard, come in SunCalc; precisione circa 1°, sufficiente per il disegno). In alternativa imposta i sensori `moon_alt`/`moon_az` in `entities`.

## Requisiti

- Frontend di Home Assistant recente (il registro entità deve esporre `platform` e `translation_key`). Altrimenti imposta i sensori a mano.
- Per i pannelli di previsione: `sunpower_reserve_local` ≥ 0.5.0 (facoltativamente con Solcast).

## Licenza

MIT
