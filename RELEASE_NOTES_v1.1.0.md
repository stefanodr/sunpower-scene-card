## SunPower Scene Card v1.1.0

### English
- New `moon_mode` option: `arc` (default) moves the moon from **left to right like the sun**, driven by its real hour angle (it waits low on the left before rising and on the right after setting); `real` keeps the real azimuth/altitude. Selectable in the editor.
- Fixes the moon jumping from one edge to the other when its azimuth passes north.
- Your own `moon_alt` / `moon_az` sensors are now used only in `real` mode.

### Italiano
- Nuova opzione `moon_mode`: `arc` (predefinita) muove la luna **da sinistra a destra come il sole**, guidata dal suo angolo orario reale (aspetta bassa a sinistra prima di sorgere e a destra dopo il tramonto); `real` mantiene azimut e altezza reali. Selezionabile nell'editor.
- Corregge il salto della luna da un bordo all'altro quando l'azimut passa dal nord.
- I sensori `moon_alt` / `moon_az` personali sono ora usati solo in modalità `real`.
