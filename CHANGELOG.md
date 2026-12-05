# Changelog

## 1.1.2

**EN**
- Moon (`arc` mode): it now always travels from left to right over the night, from dusk (low on the left) to dawn (low on the right), peaking at midnight. It no longer depends on where the real moon is, so it also moves on waning-moon evenings (before it was stuck on the right side).

**IT**
- Luna (modalità `arc`): ora percorre sempre la notte da sinistra a destra, dal tramonto (bassa a sinistra) all'alba (bassa a destra), con il punto più alto a mezzanotte. Non dipende più da dove si trova la luna reale, quindi si muove anche nelle sere di luna calante (prima restava bloccata a destra).

## 1.1.1

**EN**
- Moon (`arc` mode): it now keeps moving at the real speed all night, also before rising and after setting, instead of staying still on the left edge in the evening.

**IT**
- Luna (modalità `arc`): ora continua a spostarsi alla velocità reale per tutta la notte, anche prima del sorgere e dopo il tramonto, invece di restare ferma sul bordo sinistro la sera.

## 1.1.0

**EN**
- New `moon_mode` option: `arc` (default) moves the moon from left to right like the sun, driven by its real hour angle (it waits low on the left before rising and on the right after setting); `real` keeps the real azimuth/altitude. Selectable in the editor.
- Fixes the moon jumping from one edge to the other when its azimuth passes north.
- Your own `moon_alt` / `moon_az` sensors are now used only in `real` mode.

**IT**
- Nuova opzione `moon_mode`: `arc` (predefinita) muove la luna da sinistra a destra come il sole, guidata dal suo angolo orario reale (aspetta bassa a sinistra prima di sorgere e a destra dopo il tramonto); `real` mantiene azimut e altezza reali. Selezionabile nell'editor.
- Corregge il salto della luna da un bordo all'altro quando l'azimut passa dal nord.
- I sensori `moon_alt` / `moon_az` personali sono ora usati solo in modalità `real`.

## 1.0.1

**EN**
- The moon now shows its real phase (crescent, quarter, gibbous, full; waxing or waning).
- At night the moon is always drawn, even when it is below the horizon (it stays low in the sky); it is hidden during the day.
- Rain and snow: the sun is hidden and precipitation is denser.
- Improved bilingual README with example screenshots (sun, rain, night, snow, dusk).

**IT**
- La luna mostra ora la fase reale (spicchio, quarto, gibbosa, piena; crescente o calante).
- Di notte la luna è sempre disegnata, anche sotto l'orizzonte (resta bassa nel cielo); di giorno è nascosta.
- Pioggia e neve: il sole viene nascosto e le precipitazioni sono più fitte.
- README bilingue migliorato, con screenshot di esempio (sole, pioggia, notte, neve, tramonto).

## 1.0.0

**EN**
- First release: standalone card (no button-card), auto-detection of `sunpower_reserve_local`, Solcast, sun and weather entities, "Detect sensors" editor button.
- Per-flow thresholds, sign inversion, hideable panels, house name, flexible waste bins/calendar, moon from HA location, EN/IT texts, color themes, element positions, sky mode.

**IT**
- Prima versione: scheda autonoma (senza button-card), rilevamento automatico di `sunpower_reserve_local`, Solcast, sole e meteo, pulsante «Rileva sensori» nell'editor.
- Soglie per flusso, inversione segno, pannelli nascondibili, nome della casa, bidoni/calendario rifiuti flessibili, luna dalla posizione di HA, testi IT/EN, temi colore, posizioni degli elementi, modalità del cielo.
