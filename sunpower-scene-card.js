/*!
 * SunPower Scene Card — animated energy-flow scene for Home Assistant.
 * Standalone custom card (no dependencies). Auto-detects the entities of the
 * "sunpower_reserve_local" integration. Read-only: it only displays states.
 * Moon position uses standard astronomical formulas (as in SunCalc, BSD-2).
 * License: MIT
 */
const CARD_VERSION = '1.1.2';
const CARD_TAG = 'sunpower-scene-card';

/* ---------- translations ---------- */
const I18N = {
  it: {
    check23_pred:'23: prevista ', check23_real:'% | reale ', pending:'in attesa', check23_none:'23: verifica non ancora disponibile',
    fv_no_solcast:'FV: Solcast non configurato', fv_na:'FV atteso: dato non disponibile', fv_expected:'FV atteso: ',
    peak_none:'Picco FV: —', peak:'Picco: ', at:' alle ', load_na:'Consumo atteso: dato non disponibile', load_expected:'Consumo atteso: ',
    battery_full:'Batteria piena: ', max_na:'Carica max: dato non disponibile', max_charge:'Carica max: ',
    soc_na:'Carica batteria: dato non disponibile', autonomy_na:'Autonomia notturna non stimabile', soc_now:'Carica attuale: ',
    at_reserve:'La batteria è già alla riserva.', house_on_grid:'La casa usa la rete.', soc_short:'Carica: ', usable_sep:'% | utili: ',
    reserve_at:'Riserva prevista: ', reserve_na:'Ora della riserva: dato non disponibile', time_left:'Tempo residuo: ', time_passed:'Orario previsto già trascorso',
    pv_short:'FV: ', home_sep:' | Casa: ', grid_import:'Rete: prelievo ', grid_export:' | immissione ', selfuse:'Autoconsumo: ', selfsuff_sep:'% | Autosuff.: ',
    panel_forecast:'PREVISIONE DI OGGI', panel_night:'AUTONOMIA STANOTTE', panel_recap:'BILANCIO DI OGGI',
    today_up:'OGGI', tomorrow_up:'DOMANI', none:'Nessuna', st_import:'PRELIEVO', st_export:'IMMISSIONE', st_grid:'RETE',
    st_charging:'IN CARICA', st_discharging:'IN SCARICA', st_battery:'BATTERIA', box_pv:'FOTOVOLTAICO', box_house:'CASA', today:'oggi ',
    mix_pv:'FV/BATTERIA ', mix_grid:'% | RETE ', mix_min:'CONSUMO CASA MINIMO', usable:' utili',
    chip_selfuse:'AUTOCONSUMO', chip_selfsuff:'AUTOSUFFICIENZA', chip_prod:'PRODUZIONE OGGI', chip_grid:'RETE OGGI',
    missing:'Sensori mancanti: ',
    w_paper:'Carta', w_packaging:'Imballaggi', w_diapers:'Pannolini', w_general:'Indifferenziato', w_clothes:'Indumenti', w_organic:'Organico', w_grass:'Sfalci', w_glass:'Vetro',
    // editor
    e_title:'Editor — SunPower Scene Card', e_intro:'Lascia vuoto un campo per usare il sensore rilevato automaticamente. Premi «Rileva sensori» per compilarli tutti.',
    e_detect:'Rileva sensori', e_detected:'Sensori rilevati: ', e_none_detected:'Nessun sensore rilevato: scegli le entità a mano.',
    e_sec_entities:'Sensori', e_sec_display:'Aspetto e pannelli', e_sec_thresholds:'Soglie dei flussi', e_sec_colors:'Colori', e_sec_pos:'Posizioni', e_sec_waste:'Raccolta rifiuti', e_sec_size:'Dimensioni e animazioni',
    e_auto:'auto: ', e_manual:'manuale', e_missing:'non trovato',
    e_name:'Nome della casa', e_language:'Lingua', e_lang_auto:'Automatica (da Home Assistant)', e_theme:'Tema colori', e_sky:'Cielo', e_sky_auto:'Automatico (sole)', e_sky_day:'Sempre giorno', e_sky_night:'Sempre notte',
    e_theme_default:'Predefinito', e_theme_contrast:'Alto contrasto', e_theme_soft:'Morbido',
    e_show_forecast:'Pannello «Previsione di oggi»', e_show_night:'Pannello «Autonomia stanotte»', e_show_recap:'Pannello «Bilancio di oggi»', e_show_chips:'Barra riepilogo in basso',
    e_show_waste:'Raccolta rifiuti', e_show_weather:'Effetti meteo (nuvole, pioggia)', e_show_moon:'Luna', e_moon_mode:'Percorso della luna', e_moon_arc:'Arco scenografico (da sinistra a destra)', e_moon_real:'Posizione reale',
    e_th_pv:'Soglia fotovoltaico (W)', e_th_house:'Soglia consumo casa (W)', e_th_batt:'Soglia batteria (W)', e_th_grid:'Soglia rete (W)',
    e_inv_grid:'Inverti segno della rete', e_inv_batt:'Inverti segno della batteria',
    e_waste_cal:'Calendario raccolta (opzionale)', e_waste_found:'Contenitori rilevati: ', e_waste_hint:'Per personalizzare nomi, icone e colori usa lo YAML (chiave waste_bins). Vedi il README.',
    e_waste_off:'Nessun sensore Waste Collection Schedule trovato.',
    e_reset:'Ripristina impostazioni iniziali',
    e_height:'Altezza massima (CSS, es. 70vh o none)', e_scale:'Scala orizzontale', e_speed:'Velocità flussi (0,25–3)', e_anim:'Animazioni dei flussi',
    e_colors:{pv:'Fotovoltaico',house:'Casa',grid:'Rete',bat:'Batteria in carica',dis:'Batteria in scarica',txt:'Testo principale',sub:'Testo secondario',panel:'Pannelli'},
    e_pos:{house_x:'Casa — X',house_y:'Casa — Y',battery_x:'Batteria — X',battery_y:'Batteria — Y',inverter_x:'Inverter — X',inverter_y:'Inverter — Y',flow_x:'Flussi — X',flow_y:'Flussi — Y',tree_left_x:'Albero sinistro — X',tree_right_x:'Albero destro — X',waste_x:'Rifiuti — X',waste_y:'Rifiuti — Y'},
    e_groups:{prod:'Produzione e consumi',day:'Energia giornaliera',fc:'Previsioni',sky:'Cielo e meteo'},
    e_ent:{pv:'Potenza fotovoltaico',pv1:'Stringa PV1',pv2:'Stringa PV2',house:'Consumo casa',grid:'Potenza rete',battery:'Potenza batteria',soc:'Carica batteria (SOC)',
      pv_day:'Produzione FV oggi',house_day:'Consumo casa oggi',import_day:'Energia prelevata oggi',export_day:'Energia immessa oggi',stored:'Energia in batteria',usable_battery:'Energia utilizzabile',self_use:'Autoconsumo oggi',self_sufficiency:'Autosufficienza oggi',inverter_temp:'Temperatura inverter',
      midnight_soc:'SOC previsto a mezzanotte',forecast_pv:'Produzione FV prevista',forecast_house:'Consumo previsto',battery_full:'Batteria piena (previsione)',battery_reserve:'Batteria alla riserva (previsione)',solcast_peak:'Solcast: picco di oggi',solcast_peak_time:'Solcast: ora del picco',
      sun:'Sole',weather:'Meteo',moon_alt:'Altitudine luna (facoltativo)',moon_az:'Azimut luna (facoltativo)'}
  },
  en: {
    check23_pred:'23: predicted ', check23_real:'% | actual ', pending:'pending', check23_none:'23: check not available yet',
    fv_no_solcast:'PV: Solcast not configured', fv_na:'Expected PV: n/a', fv_expected:'Expected PV: ',
    peak_none:'PV peak: —', peak:'Peak: ', at:' at ', load_na:'Expected load: n/a', load_expected:'Expected load: ',
    battery_full:'Battery full: ', max_na:'Max charge: n/a', max_charge:'Max charge: ',
    soc_na:'Battery charge: n/a', autonomy_na:'Night autonomy not available', soc_now:'Current charge: ',
    at_reserve:'The battery is already at reserve.', house_on_grid:'The house runs on the grid.', soc_short:'Charge: ', usable_sep:'% | usable: ',
    reserve_at:'Reserve expected: ', reserve_na:'Reserve time: n/a', time_left:'Time left: ', time_passed:'Expected time already passed',
    pv_short:'PV: ', home_sep:' | Home: ', grid_import:'Grid: import ', grid_export:' | export ', selfuse:'Self-use: ', selfsuff_sep:'% | Self-suff.: ',
    panel_forecast:"TODAY'S FORECAST", panel_night:'TONIGHT AUTONOMY', panel_recap:"TODAY'S BALANCE",
    today_up:'TODAY', tomorrow_up:'TOMORROW', none:'None', st_import:'IMPORT', st_export:'EXPORT', st_grid:'GRID',
    st_charging:'CHARGING', st_discharging:'DISCHARGING', st_battery:'BATTERY', box_pv:'SOLAR', box_house:'HOME', today:'today ',
    mix_pv:'PV/BATTERY ', mix_grid:'% | GRID ', mix_min:'MINIMAL HOME LOAD', usable:' usable',
    chip_selfuse:'SELF-USE', chip_selfsuff:'SELF-SUFFICIENCY', chip_prod:"TODAY'S PRODUCTION", chip_grid:"TODAY'S GRID",
    missing:'Missing sensors: ',
    w_paper:'Paper', w_packaging:'Packaging', w_diapers:'Diapers', w_general:'General waste', w_clothes:'Clothes', w_organic:'Organic', w_grass:'Grass', w_glass:'Glass',
    e_title:'Editor — SunPower Scene Card', e_intro:'Leave a field empty to use the automatically detected sensor. Press "Detect sensors" to fill them all.',
    e_detect:'Detect sensors', e_detected:'Sensors detected: ', e_none_detected:'No sensor detected: pick the entities manually.',
    e_sec_entities:'Sensors', e_sec_display:'Look and panels', e_sec_thresholds:'Flow thresholds', e_sec_colors:'Colors', e_sec_pos:'Positions', e_sec_waste:'Waste collection', e_sec_size:'Size and animations',
    e_auto:'auto: ', e_manual:'manual', e_missing:'not found',
    e_name:'House name', e_language:'Language', e_lang_auto:'Automatic (from Home Assistant)', e_theme:'Color theme', e_sky:'Sky', e_sky_auto:'Automatic (sun)', e_sky_day:'Always day', e_sky_night:'Always night',
    e_theme_default:'Default', e_theme_contrast:'High contrast', e_theme_soft:'Soft',
    e_show_forecast:'"Today\'s forecast" panel', e_show_night:'"Tonight autonomy" panel', e_show_recap:'"Today\'s balance" panel', e_show_chips:'Summary bar at the bottom',
    e_show_waste:'Waste collection', e_show_weather:'Weather effects (clouds, rain)', e_show_moon:'Moon', e_moon_mode:'Moon path', e_moon_arc:'Scenic arc (left to right)', e_moon_real:'Real position',
    e_th_pv:'Solar threshold (W)', e_th_house:'Home load threshold (W)', e_th_batt:'Battery threshold (W)', e_th_grid:'Grid threshold (W)',
    e_inv_grid:'Invert grid sign', e_inv_batt:'Invert battery sign',
    e_waste_cal:'Collection calendar (optional)', e_waste_found:'Bins detected: ', e_waste_hint:'To customise names, icons and colors use YAML (waste_bins key). See the README.',
    e_waste_off:'No Waste Collection Schedule sensor found.',
    e_reset:'Reset to defaults',
    e_height:'Maximum height (CSS, e.g. 70vh or none)', e_scale:'Horizontal scale', e_speed:'Flow speed (0.25–3)', e_anim:'Flow animations',
    e_colors:{pv:'Solar',house:'Home',grid:'Grid',bat:'Battery charging',dis:'Battery discharging',txt:'Main text',sub:'Secondary text',panel:'Panels'},
    e_pos:{house_x:'House — X',house_y:'House — Y',battery_x:'Battery — X',battery_y:'Battery — Y',inverter_x:'Inverter — X',inverter_y:'Inverter — Y',flow_x:'Flows — X',flow_y:'Flows — Y',tree_left_x:'Left tree — X',tree_right_x:'Right tree — X',waste_x:'Waste — X',waste_y:'Waste — Y'},
    e_groups:{prod:'Production and consumption',day:'Daily energy',fc:'Forecasts',sky:'Sky and weather'},
    e_ent:{pv:'Solar power',pv1:'PV1 string',pv2:'PV2 string',house:'Home consumption',grid:'Grid power',battery:'Battery power',soc:'Battery charge (SOC)',
      pv_day:'PV production today',house_day:'Home consumption today',import_day:'Energy imported today',export_day:'Energy exported today',stored:'Energy in battery',usable_battery:'Usable battery energy',self_use:'Self-consumption today',self_sufficiency:'Self-sufficiency today',inverter_temp:'Inverter temperature',
      midnight_soc:'Predicted SOC at midnight',forecast_pv:'Predicted PV production',forecast_house:'Predicted consumption',battery_full:'Battery full (forecast)',battery_reserve:'Battery at reserve (forecast)',solcast_peak:'Solcast: today peak',solcast_peak_time:'Solcast: peak time',
      sun:'Sun',weather:'Weather',moon_alt:'Moon altitude (optional)',moon_az:'Moon azimuth (optional)'}
  }
};
const langOf = (hass, cfg) => {
  const l = String((cfg && cfg.language && cfg.language !== 'auto' && cfg.language) || (hass && ((hass.locale && hass.locale.language) || hass.language)) || 'en').toLowerCase();
  return l.startsWith('it') ? 'it' : 'en';
};
const makeT = (lang) => (k) => (I18N[lang][k] !== undefined ? I18N[lang][k] : (I18N.en[k] !== undefined ? I18N.en[k] : k));

/* ---------- entities and auto-detection ---------- */
const ENTITY_KEYS = {
  prod: ['pv','pv1','pv2','house','grid','battery','soc'],
  day: ['pv_day','house_day','import_day','export_day','stored','usable_battery','self_use','self_sufficiency','inverter_temp'],
  fc: ['midnight_soc','forecast_pv','forecast_house','battery_full','battery_reserve','solcast_peak','solcast_peak_time'],
  sky: ['sun','weather','moon_alt','moon_az']
};
// card key -> translation_key of the sunpower_reserve_local sensor
const SUNPOWER_KEYS = {
  pv:'pv_power', pv1:'pv1_power', pv2:'pv2_power', house:'house_load', grid:'grid_power', battery:'battery_power', soc:'battery_soc',
  pv_day:'pv_energy_daily', house_day:'house_energy_daily', import_day:'grid_energy_import_daily', export_day:'grid_energy_export_daily',
  stored:'battery_stored_energy', usable_battery:'battery_usable_energy', self_use:'self_consumption_daily', self_sufficiency:'self_sufficiency_daily',
  inverter_temp:'inverter_temperature', midnight_soc:'forecast_soc_midnight', forecast_pv:'forecast_pv_energy_today', forecast_house:'forecast_house_energy_today',
  battery_full:'forecast_full_time', battery_reserve:'forecast_reserve_time'
};
const SOLCAST_PATTERNS = { solcast_peak:/peak_forecast_today$/, solcast_peak_time:/peak_time_today$/ };

function detectEntities(hass) {
  const out = {};
  if (!hass) return out;
  const registry = hass.entities || {};
  const byKey = {};
  const solcast = [];
  for (const [eid, r] of Object.entries(registry)) {
    if (!r) continue;
    if (r.platform === 'sunpower_reserve_local' && r.translation_key) byKey[r.translation_key] = eid;
    if (r.platform === 'solcast_solar') solcast.push(eid);
  }
  for (const [key, tk] of Object.entries(SUNPOWER_KEYS)) if (byKey[tk]) out[key] = byKey[tk];
  for (const [key, re] of Object.entries(SOLCAST_PATTERNS)) {
    const hit = solcast.find((e) => re.test(e));
    if (hit) out[key] = hit;
  }
  const states = hass.states || {};
  if (states['sun.sun']) out.sun = 'sun.sun';
  const weathers = Object.keys(states).filter((e) => e.startsWith('weather.')).sort();
  if (weathers.length) out.weather = weathers.includes('weather.home') ? 'weather.home' : weathers[0];
  return out;
}
const resolveEntities = (hass, cfg) => {
  const auto = cfg.auto_detect === false ? {} : detectEntities(hass);
  const manual = cfg.entities || {};
  const out = {};
  for (const group of Object.values(ENTITY_KEYS)) for (const k of group) {
    const m = typeof manual[k] === 'string' ? manual[k].trim() : '';
    out[k] = m || auto[k] || '';
  }
  return out;
};

/* ---------- waste bins ---------- */
const WASTE_COLORS = {paper:'#d6b64c',packaging:'#ffca28',diapers:'#8d6e63',general:'#78909c',clothes:'#ab47bc',organic:'#43a047',grass:'#7cb342',glass:'#26a69a'};
const WASTE_WORDS = {
  paper:/paper|carta|cartone|giornali|papier|papel/, packaging:/packag|imball|plastic|plastica|lattine|multimat|leggero/, diapers:/diaper|pannol/,
  clothes:/cloth|indument|abiti|vestiti/, organic:/organic|organico|umido|bio|food|cucina/, grass:/grass|sfalc|verde|garden|giardino|potature/,
  glass:/glass|vetro|vetri/, general:/general|residual|indifferenz|secco|rifiut|waste|mixed/
};
const guessKind = (text) => {
  const s = String(text || '').toLowerCase();
  for (const k of ['diapers','paper','glass','organic','grass','clothes','packaging','general']) if (WASTE_WORDS[k].test(s)) return k;
  return 'general';
};
function wasteConfig(hass, cfg, t) {
  const states = (hass && hass.states) || {};
  let bins = [];
  if (Array.isArray(cfg.waste_bins) && cfg.waste_bins.length) {
    bins = cfg.waste_bins.filter((b) => b && b.entity).map((b) => {
      const kind = b.icon && WASTE_COLORS[b.icon] ? b.icon : guessKind(b.name || b.entity);
      return {entity:b.entity, kind, name:b.name || t('w_' + kind), color:b.color || WASTE_COLORS[kind]};
    });
  } else if (cfg.auto_detect !== false) {
    const reg = (hass && hass.entities) || {};
    const ids = Object.keys(states).filter((e) => e.startsWith('sensor.') &&
      ((reg[e] && reg[e].platform === 'waste_collection_schedule') || e.startsWith('sensor.waste_collection_schedule_'))).sort();
    bins = ids.map((e) => {
      const fname = (states[e].attributes && states[e].attributes.friendly_name) || e;
      const kind = guessKind(e.replace('sensor.waste_collection_schedule_', '') + ' ' + fname);
      return {entity:e, kind, name:t('w_' + kind), color:WASTE_COLORS[kind]};
    });
  }
  let cal = cfg.waste_calendar || '';
  if (!cal && cfg.auto_detect !== false) cal = Object.keys(states).filter((e) => e.startsWith('calendar.waste_collection_schedule')).sort()[0] || '';
  return {bins, cal};
}

/* ---------- moon position (standard formulas, see SunCalc) ---------- */
function moonPosition(date, lat, lng) {
  const rad = Math.PI / 180, e = rad * 23.4397;
  const d = date.valueOf() / 86400000 - 0.5 + 2440588 - 2451545;
  const L = rad * (218.316 + 13.176396 * d), M = rad * (134.963 + 13.064993 * d), F = rad * (93.272 + 13.229350 * d);
  const l = L + rad * 6.289 * Math.sin(M), b = rad * 5.128 * Math.sin(F);
  const dec = Math.asin(Math.sin(b) * Math.cos(e) + Math.cos(b) * Math.sin(e) * Math.sin(l));
  const ra = Math.atan2(Math.sin(l) * Math.cos(e) - Math.tan(b) * Math.sin(e), Math.cos(l));
  const phi = rad * lat, H = rad * (280.16 + 360.9856235 * d) - rad * -lng - ra;
  let h = Math.asin(Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(H));
  h += rad * 0.017 / Math.tan(h + rad * 10.26 / (h + rad * 5.10)); // atmospheric refraction
  const az = Math.atan2(Math.sin(H), Math.cos(H) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi));
  // illumination (fraction of the disc that is lit) and waxing / waning
  const sM = rad * (357.5291 + 0.98560028 * d), sC = rad * (1.9148 * Math.sin(sM) + 0.02 * Math.sin(2 * sM) + 0.0003 * Math.sin(3 * sM));
  const sL = sM + sC + rad * 102.9372 + Math.PI;
  const sDec = Math.asin(Math.sin(sL) * Math.sin(e)), sRa = Math.atan2(Math.sin(sL) * Math.cos(e), Math.cos(sL));
  const dist = 385001 - 20905 * Math.cos(M), sDist = 149598000;
  const phiS = Math.acos(Math.sin(sDec) * Math.sin(dec) + Math.cos(sDec) * Math.cos(dec) * Math.cos(sRa - ra));
  const inc = Math.atan2(sDist * Math.sin(phiS), dist - sDist * Math.cos(phiS));
  const ang = Math.atan2(Math.cos(sDec) * Math.sin(sRa - ra), Math.sin(sDec) * Math.cos(dec) - Math.cos(sDec) * Math.sin(dec) * Math.cos(sRa - ra));
  // night progress (0 = dusk, 1 = dawn) from the sun's hour angle: drives the scenic arc left -> right
  const sH = rad * (280.16 + 360.9856235 * d) + rad * lng - sRa, sHa = Math.atan2(Math.sin(sH), Math.cos(sH));
  const cosH0 = Math.max(-1, Math.min(1, (Math.sin(rad * -4) - Math.sin(phi) * Math.sin(sDec)) / (Math.cos(phi) * Math.cos(sDec)))), h0 = Math.acos(cosH0);
  let nh = sHa; if (nh < 0) nh += 2 * Math.PI;
  const night = Math.max(0, Math.min(1, (nh - h0) / (2 * Math.PI - 2 * h0)));
  return {alt: h / rad, az: (az / rad + 180 + 360) % 360, ha: Math.atan2(Math.sin(H), Math.cos(H)), night, fraction: (1 + Math.cos(inc)) / 2, waxing: ang < 0, south: lat < 0};
}

/* ---------- colors, themes, defaults ---------- */
const THEMES = {
  default: {pv:'#ffb300',house:'#b388ff',grid:'#4aa3ff',bat:'#3ddc84',dis:'#ff9f43',txt:'#f1f7fc',sub:'#a9bfd3',panel:'#14243a'},
  contrast: {pv:'#ffd000',house:'#d0a8ff',grid:'#5cb8ff',bat:'#4dff9a',dis:'#ffa94d',txt:'#ffffff',sub:'#dbe8f3',panel:'#0a1626'},
  soft: {pv:'#f2c14e',house:'#a99bd6',grid:'#7fb2e5',bat:'#7ecb9a',dis:'#e8a76c',txt:'#e8eef4',sub:'#9fb1c3',panel:'#1b2a3d'}
};
const DEFAULTS = {
  max_height:'none', scene_scale_x:1, animate_flows:true, flow_speed:1,
  threshold_pv:20, threshold_house:20, threshold_battery:20, threshold_grid:3,
  house_x:0, house_y:0, battery_x:0, battery_y:0, inverter_x:0, inverter_y:0, flow_x:0, flow_y:0, tree_left_x:64, tree_right_x:820, waste_x:0, waste_y:0
};
const num = (v, d) => (v === undefined || v === null || v === '' || !Number.isFinite(Number(v)) ? d : Number(v));

class SunPowerSceneCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode: 'open'});
    this._config = {};
    this._sig = '';
    this._tick = null;
  }
  setConfig(config) {
    this._config = {...(config || {})};
    this._sig = '';
    this._build();
    this._draw();
  }
  set hass(hass) {
    this._hass = hass;
    this._draw();
  }
  connectedCallback() {
    this._tick = setInterval(() => this._draw(true), 60000);
  }
  disconnectedCallback() { clearInterval(this._tick); }
  getCardSize() { return 8; }
  getGridOptions() { return {columns: 12, rows: 'auto', min_columns: 6}; }
  static getConfigElement() { return document.createElement(CARD_TAG + '-editor'); }
  static getStubConfig() { return {type: 'custom:' + CARD_TAG, name: 'HOME'}; }

  _build() {
    const c = this._config;
    this.shadowRoot.innerHTML = '<style>:host{display:block;width:100%;min-width:0}ha-card{overflow:hidden;' +
      (c.transparent ? 'background:none;box-shadow:none;border:none;' : '') + '}#scene{width:100%;overflow:hidden}svg{display:block}</style>' +
      '<ha-card><div id="scene"></div></ha-card>';
    this._el = this.shadowRoot.getElementById('scene');
  }
  _ctx(force) {
    const hass = this._hass, c = this._config, states = hass.states;
    const lang = langOf(hass, c), t = makeT(lang);
    const ST = resolveEntities(hass, c);
    const waste = wasteConfig(hass, c, t);
    const themeColors = THEMES[c.theme] || THEMES.default;
    const colors = {...themeColors, ...(c.colors || {})};
    const pos = {
      houseX:num(c.house_x,0), houseY:num(c.house_y,0), batteryX:num(c.battery_x,0), batteryY:num(c.battery_y,0),
      inverterX:num(c.inverter_x,0), inverterY:num(c.inverter_y,0), flowX:num(c.flow_x,0), flowY:num(c.flow_y,0),
      treeLeftX:num(c.tree_left_x,64), treeRightX:num(c.tree_right_x,820),
      wasteTodayX:num(c.waste_x,0), wasteTomorrowX:0, wasteY:num(c.waste_y,0),
      animate:c.animate_flows !== false, flowSpeed:Math.max(0.25, Math.min(3, num(c.flow_speed,1))),
      pvTh:Math.max(0,num(c.threshold_pv,20)), houseTh:Math.max(0,num(c.threshold_house,20)),
      battTh:Math.max(0,num(c.threshold_battery,20)), gridTh:Math.max(0,num(c.threshold_grid,3)),
      maxHeight:String(c.max_height || 'none').replace(/['"<>;]/g,''),
      scaleX:Math.max(0.6, Math.min(1.8, num(c.scene_scale_x,1)))
    };
    const cfgLoc = hass.config || {};
    const moon = moonPosition(new Date(), Number(cfgLoc.latitude) || 0, Number(cfgLoc.longitude) || 0);
    return {states, hass, cfg:c, ST, t, lang, colors, pos, moon, wasteBins:waste.bins, wasteCal:waste.cal, guessKind,
      requestRender:() => { this._sig = ''; this._draw(true); }};
  }
  _signature(ctx) {
    const ids = new Set(Object.values(ctx.ST).filter(Boolean));
    ctx.wasteBins.forEach((b) => ids.add(b.entity));
    if (ctx.wasteCal) ids.add(ctx.wasteCal);
    let sig = '';
    ids.forEach((id) => { const s = ctx.states[id]; sig += id + (s ? s.state + '@' + s.last_updated : '-') + ';'; });
    return sig + Math.floor(Date.now() / 300000) + Object.keys(ctx.hass.entities || {}).length + (ctx.hass.language || '');
  }
  _draw(force) {
    if (!this._hass || !this._el) return;
    const ctx = this._ctx();
    const sig = this._signature(ctx);
    if (!force && sig === this._sig) return;
    this._sig = sig;
    try {
      this._el.innerHTML = buildScene(ctx);
    } catch (err) {
      this._el.innerHTML = '<div style="padding:16px;color:var(--error-color,#db4437)">SunPower Scene Card: ' + String(err && err.message || err) + '</div>';
      console.error('sunpower-scene-card', err);
    }
  }
}

/* ---------- scene (SVG generated from the current states) ---------- */
function buildScene(ctx) {

  const {states, hass, cfg, ST, t, lang, requestRender} = ctx;
  const ent = (k) => (ST[k] ? states[ST[k]] : undefined);
  const xmlText = (v) => String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
  const get = (entityOrId) => {
    const e = typeof entityOrId === 'string' ? states[entityOrId] : entityOrId;
    if (!e || e.state === 'unknown' || e.state === 'unavailable') return 0;
    const n = Number.parseFloat(e.state);
    return Number.isFinite(n) ? n : 0;
  };
  const pv = get(ent('pv'));
  const pv1 = get(ent('pv1'));
  const pv2 = get(ent('pv2'));
  const house = get(ent('house'));
  const grid = get(ent('grid')) * (cfg.invert_grid ? -1 : 1);
  const batt = get(ent('battery')) * (cfg.invert_battery ? -1 : 1);
  const soc = get(ent('soc'));
  const pvDay = get(ent('pv_day'));
  const houseDay = get(ent('house_day'));
  const impDay = get(ent('import_day'));
  const expDay = get(ent('export_day'));
  const stored = get(ent('stored'));
  const selfUse = get(ent('self_use'));
  const selfSuff = get(ent('self_sufficiency'));
  const inverterTemp = get(ent('inverter_temp'));
  const midForecast = ent('midnight_soc');
  const predictedPv = ent('forecast_pv');
  const predictedHouse = ent('forecast_house');
  const batteryFull = ent('battery_full');
  const batteryReserve = ent('battery_reserve');
  const usableBattery = ent('usable_battery');
  const solcastPeak = ent('solcast_peak');
  const solcastPeakTime = ent('solcast_peak_time');

  const sun = ent('sun');
  const sunAlt = sun && sun.attributes ? Number(sun.attributes.elevation) : 0;
  const sunAz = sun && sun.attributes ? Number(sun.attributes.azimuth) : 180;
  const moonPos = (ent('moon_alt') && ent('moon_az')) ? {alt:get(ent('moon_alt')), az:get(ent('moon_az'))} : ctx.moon;
  const moonAlt = moonPos.alt, moonAz = moonPos.az;
  const weather = cfg.show_weather === false ? null : ent('weather');
  const condition = weather ? String(weather.state).toLowerCase() : 'unknown';
  const cloudCover = weather && weather.attributes && Number.isFinite(Number(weather.attributes.cloud_coverage))
    ? Math.max(0, Math.min(100, Number(weather.attributes.cloud_coverage)))
    : (condition === 'cloudy' ? 90 : (condition === 'partlycloudy' ? 45 : 0));

  const C = ctx.colors;
  const P = ctx.pos;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const fmt = (w) => Math.abs(w) >= 1000 ? (Math.abs(w)/1000).toFixed(2) + ' kW' : Math.round(Math.abs(w)) + ' W';
  const kwh = (v) => Number(v).toFixed(1) + ' kWh';
  const TH = P.houseTh, PTH = P.pvTh, BTH = P.battTh, GTH = P.gridTh;
  const pvOn = pv > PTH, houseOn = house > TH, imp = grid > GTH, exp = grid < -GTH, chg = batt < -BTH, dis = batt > BTH;
  let night = sunAlt < -4, dusk = sunAlt >= -4 && sunAlt < 8;
  if (cfg.sky === 'day') { night = false; dusk = false; } else if (cfg.sky === 'night') { night = true; dusk = false; }
  const sky = night ? ['#040a17','#10234a'] : (dusk ? ['#23386b','#f2994a'] : ['#1f5fa8','#8fd0f5']);
  const mist = night ? '#0b1a33' : (dusk ? '#8a5a52' : '#5aa3d6');
  const mapX = (az) => 35 + clamp((az - 45) / 270, 0, 1) * 930;
  const mapY = (alt) => 292 - clamp(Number.isFinite(alt) ? alt : 0, -6, 75) * 2.8;
  const sunX = mapX(sunAz), sunY = mapY(sunAlt);
  let moonX, moonY;
  if (cfg.moon_mode === 'real') {
    // real position; below the horizon it is still drawn (it is a representation): keep it in the sky, away from the house
    moonX = mapX(moonAz); moonY = mapY(moonAlt);
    if (moonAlt < 12) moonY = mapY(22);
    [[25,305,0,165],[360,640,0,175],[755,945,60,170]].forEach((bx) => {
      if (moonX > bx[0] && moonX < bx[1] && moonY > bx[2] - 24 && moonY < bx[3] + 24) moonY = bx[3] + 28;
    });
    if (moonX > 340 && moonX < 660 && moonY > 150) moonX = moonX < 500 ? 335 : 665;
  } else {
    // scenic arc, like the sun: appears low on the left at dusk, is highest at midnight and sets on the right at dawn.
    // Driven by the night progress (sun hour angle), so it always travels left -> right whatever the real moon does.
    const np = ctx.moon.night;
    moonX = 70 + np * 860;
    moonY = mapY(8 + 52 * Math.sin(np * Math.PI));
  }
  const moonPhase = (cx, cy, r) => {
    const m = ctx.moon, f = Math.max(0, Math.min(1, m.fraction));
    const litRight = m.waxing !== !!m.south;
    const rx = r * Math.abs(1 - 2 * f);
    let lit = '';
    if (f > 0.02) {
      const top = (cx) + ' ' + (cy - r), bottom = (cx) + ' ' + (cy + r), gibbous = f > 0.5;
      lit = litRight
        ? 'M ' + top + ' A ' + r + ' ' + r + ' 0 0 1 ' + bottom + ' A ' + rx.toFixed(2) + ' ' + r + ' 0 0 ' + (gibbous ? 1 : 0) + ' ' + top + ' Z'
        : 'M ' + top + ' A ' + r + ' ' + r + ' 0 0 0 ' + bottom + ' A ' + rx.toFixed(2) + ' ' + r + ' 0 0 ' + (gibbous ? 0 : 1) + ' ' + top + ' Z';
    }
    return '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#26324d" stroke="rgba(245,240,216,0.35)" stroke-width="1"/>' +
      (lit ? '<path d="' + lit + '" fill="#f5f0d8"/>' : '');
  };
  const showSun = !night && sunAlt > -6 && !['rainy','pouring','lightning-rainy','lightning','hail','snowy','snowy-rainy'].includes(condition);
  const showMoon = cfg.show_moon !== false && night;
  const glowR = 30 + clamp(pv, 0, 5000) / 5000 * 40;
  const isRain = ['rainy','pouring','lightning-rainy','hail','snowy-rainy'].includes(condition);
  const isSnow = condition === 'snowy' || condition === 'snowy-rainy';
  const isStorm = condition === 'lightning' || condition === 'lightning-rainy';
  const clouded = cloudCover > 12 || ['cloudy','partlycloudy','fog','windy-variant'].includes(condition) || isRain || isSnow || isStorm;
  const cloudOpacity = clamp(0.18 + cloudCover * 0.006, 0.2, 0.82);

  const celestial =
    (showSun ? '<circle cx="' + sunX + '" cy="' + sunY + '" r="' + (glowR + 24) + '" fill="url(#sunglow)"/><circle cx="' + sunX + '" cy="' + sunY + '" r="24" fill="#ffd54a"/>' : '') +
    (showMoon ? moonPhase(moonX, moonY, 24) : '');
  const cloudFill = night ? '#a9b8cf' : '#ffffff';
  const clouds = clouded
    ? '<g fill="' + cloudFill + '" opacity="' + cloudOpacity + '">' +
      '<g class="cloud1"><ellipse cx="300" cy="80" rx="42" ry="13"/><ellipse cx="325" cy="70" rx="26" ry="13"/><ellipse cx="275" cy="73" rx="22" ry="10"/></g>' +
      '<g class="cloud2"><ellipse cx="720" cy="120" rx="48" ry="14"/><ellipse cx="745" cy="108" rx="28" ry="14"/><ellipse cx="695" cy="112" rx="24" ry="10"/></g>' +
      (cloudCover > 72 ? '<g class="cloud3"><ellipse cx="500" cy="60" rx="40" ry="12"/><ellipse cx="524" cy="51" rx="24" ry="13"/></g>' : '') + '</g>'
    : '';
  const precipitation = isRain || isSnow
    ? Array.from({length:22}, (_,i) => {
        const x = 40 + ((i*43)%920), y = 70 + ((i*37)%220);
        const delay = ((Date.now()/1000 + i*0.19)%1.25).toFixed(2);
        return isSnow
          ? '<circle class="snow" cx="' + x + '" cy="' + y + '" r="2.6" fill="#fff" style="animation-delay:-' + delay + 's"/>'
          : '<path class="rain" d="M ' + x + ' ' + y + ' l -5 13" stroke="#bce7ff" stroke-width="2" stroke-linecap="round" style="animation-delay:-' + delay + 's"/>';
      }).join('')
    : '';
  const lightning = isStorm ? '<path class="lightning" d="M 735 145 l -12 22 h 10 l -7 18 l 21 -27 h -11 l 8 -13 Z" fill="#fff2a6"/>' : '';
  const starPoints = [[100,50],[190,118],[390,50],[500,112],[610,56],[810,92],[885,42],[710,60],[140,172],[555,42]];
  const stars = night ? starPoints.map((p,i) =>
    '<circle class="tw" cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i%3 ? 1.4 : 2) + '" fill="#fff" style="animation-delay:-' + ((Date.now()/1000+i*.37)%3).toFixed(2) + 's"/>'
  ).join('') : '';

  const dur = (w) => Math.max(0.9, 3.4 - Math.min(Math.abs(w),5000)/5000*2.5) / Math.max(0.25, P.flowSpeed); 
  const flow = (d, color, active, w) => {
    if (!active) return '';
    const seconds = dur(w), phase = (Date.now()/1000)%seconds;
    const base = '<path d="' + d + '" stroke="' + color + '" stroke-opacity="0.32" stroke-width="5" fill="none" stroke-linecap="round" filter="url(#glow)"/>';
    if (!P.animate) return base;
    return base +
      [0,1,2].map(i => '<circle r="5" fill="' + color + '"><animateMotion dur="' + seconds.toFixed(2) + 's" begin="-' + ((phase+i*seconds/3)%seconds).toFixed(2) + 's" repeatCount="indefinite" path="' + d + '"/></circle>').join('');
  };
  const track = (d) => '<path d="' + d + '" stroke="rgba(255,255,255,0.16)" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" fill="none"/>';
  const pvPath = 'M 500 215 C 440 205 320 235 292 318';
  const invHouse = 'M 319 350 L 402 350';
  const battPath = chg ? 'M 265 352 L 205 352' : 'M 205 352 L 265 352';
  const gridPath = imp
    ? 'M 828 395 C 822 401 810 407 790 407 L 335 407 C 315 407 300 397 292 386'
    : 'M 292 386 C 300 397 315 407 335 407 L 790 407 C 810 407 822 401 828 395';
  const wireHouse = imp ? 'M 802 236 Q 700 275 603 305' : 'M 603 305 Q 700 275 802 236';

  const pill = (cx,y,w,color,label,value,sub,active) =>
    '<g><rect x="' + (cx-w/2) + '" y="' + y + '" width="' + w + '" height="62" rx="18" fill="rgba(8,18,34,0.78)" stroke="' + (active?color:'rgba(255,255,255,0.18)') + '" stroke-width="' + (active?2:1) + '"/><text x="' + cx + '" y="' + (y+18) + '" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.8" fill="' + color + '">' + label + '</text><text x="' + cx + '" y="' + (y+43) + '" text-anchor="middle" font-size="25" font-weight="700" fill="' + C.txt + '">' + value + '</text><text x="' + cx + '" y="' + (y+57) + '" text-anchor="middle" font-size="10.5" fill="' + C.sub + '">' + sub + '</text></g>';
  const reportNumber = (e) => {
    if (!e || e.state === 'unknown' || e.state === 'unavailable' || e.state === '') return null;
    const n = Number(e.state);
    return Number.isFinite(n) ? n : null;
  };
  const reportFmt = (n) => n === null ? '—' : (lang === 'it' ? n.toFixed(1).replace('.', ',') : n.toFixed(1));
  const reportTime = (e) => {
    if (!e || e.state === 'unknown' || e.state === 'unavailable') return null;
    const d = new Date(e.state);
    return Number.isNaN(d.getTime()) ? null : d.toLocaleTimeString(lang === 'it' ? 'it-IT' : 'en-GB', {hour:'2-digit',minute:'2-digit',hour12:false});
  };
  const midnightAttrs = midForecast && midForecast.attributes ? midForecast.attributes : {};
  const hourlyForecast = Array.isArray(midnightAttrs.hourly) ? midnightAttrs.hourly : [];
  const endToday = new Date(); endToday.setHours(24,0,0,0);
  const chargePoints = hourlyForecast
    .filter(p => p && p.time && Number.isFinite(Number(p.charge)) && new Date(p.time) <= endToday)
    .map(p => Number(p.charge));
  const maxChargeToday = chargePoints.length ? Math.max(...chargePoints) : null;
  const pvExpected = reportNumber(predictedPv), houseExpected = reportNumber(predictedHouse);
  const peakExpected = reportNumber(solcastPeak), peakTime = reportTime(solcastPeakTime);
  const fullTime = reportTime(batteryFull), reserveTime = reportTime(batteryReserve);
  const usableKwh = reportNumber(usableBattery);
  const reserveHours = batteryReserve && reserveTime ? (new Date(batteryReserve.state) - new Date()) / 3600000 : null;
  const todayKey = (() => {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth()+1).padStart(2,'0') + '-' + String(d.getDate()).padStart(2,'0');
  })();
  const check23 = (midnightAttrs.check_23h || {})[todayKey];
  const verify23 = check23 && check23.predicted_23 !== null && check23.predicted_23 !== undefined
    ? t('check23_pred') + Math.round(check23.predicted_23) + t('check23_real') +
      (check23.actual_23 === null || check23.actual_23 === undefined ? t('pending') : Math.round(check23.actual_23) + '%')
    : t('check23_none');
  const todayForecastLines = [
    pvExpected === null ? (midnightAttrs.solar_forecast === false ? t('fv_no_solcast') : t('fv_na'))
      : t('fv_expected') + reportFmt(pvExpected) + ' kWh',
    peakExpected === null ? t('peak_none') : t('peak') + reportFmt(peakExpected/1000) + ' kW' + (peakTime ? t('at') + peakTime : ''),
    houseExpected === null ? t('load_na') : t('load_expected') + reportFmt(houseExpected) + ' kWh',
    fullTime ? t('battery_full') + fullTime : (maxChargeToday === null ? t('max_na') : t('max_charge') + Math.round(maxChargeToday) + '%')
  ];
  const forecastSoc = reportNumber(ent('soc'));
  const nightLines = forecastSoc === null
    ? [t('soc_na'), t('autonomy_na')]
    : forecastSoc <= 11
      ? [t('soc_now') + Math.round(forecastSoc) + '%', t('at_reserve'), t('house_on_grid')]
      : [
          t('soc_short') + Math.round(forecastSoc) + t('usable_sep') + reportFmt(usableKwh) + ' kWh',
          reserveTime ? t('reserve_at') + reserveTime : t('reserve_na'),
          reserveTime && Number.isFinite(reserveHours) ? (reserveHours >= 0 ? t('time_left') + reportFmt(reserveHours) + ' h' : t('time_passed')) : t('autonomy_na')
        ];
  const recapLines = [
    t('pv_short') + reportFmt(pvDay) + t('home_sep') + reportFmt(houseDay) + ' kWh',
    t('grid_import') + reportFmt(impDay) + t('grid_export') + reportFmt(expDay),
    t('selfuse') + Math.round(selfUse) + t('selfsuff_sep') + Math.round(selfSuff) + '%',
    verify23
  ];
  const reportPanel = (x,title,color,lines) =>
    '<g><rect x="' + x + '" y="426" width="280" height="104" rx="14" fill="rgba(8,18,34,0.88)" stroke="' + color + '" stroke-opacity="0.72" stroke-width="1.4"/>' +
    '<text x="' + (x+14) + '" y="444" font-size="9.8" font-weight="700" letter-spacing="0.8" fill="' + color + '">' + title + '</text>' +
    lines.map((line,i) => '<text x="' + (x+14) + '" y="' + (471+i*15) + '" font-size="9" fill="' + C.txt + '">' + line + '</text>').join('') + '</g>';
  const panelColor = (watts) => {
    const t = clamp(watts/450,0,1), a = [20,36,58], b = [255,179,0];
    return '#' + a.map((v,i) => Math.round(v+(b[i]-v)*t).toString(16).padStart(2,'0')).join('');
  };
  const cell = (x,y,w,h,count,total) => Array.from({length:count},(_,i) => {
    const perPanel = clamp(Math.max(0,total)/count,0,450);
    const color = panelColor(perPanel), edge = perPanel > 8 ? '#ffe082' : '#3a5578';
    return '<rect x="' + (x+i*(w/count)+1) + '" y="' + y + '" width="' + (w/count-2) + '" height="' + h + '" rx="2" fill="' + color + '" stroke="' + edge + '" stroke-width="1"/>';
  }).join('');

  const wasteSensors = (ctx.wasteBins || []).map((b) => ({id:b.entity, entity:states[b.entity], label:b.name, short:b.name, kind:b.kind, color:b.color}));
  const wasteDateKey = (offset) => {
    const d = new Date(); d.setHours(12,0,0,0); d.setDate(d.getDate()+offset);
    return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  };
  // Waste Collection Schedule sensors drop today's collection after the day switch time (default 10:00),
  // while its calendar keeps it for the whole day: today's items are completed from the calendar.
  const wasteCalId = ctx.wasteCal || '';
  const wasteCal = wasteCalId ? states[wasteCalId] : null;
  const wasteSlug = (x) => String(x).toLowerCase().trim().replace(/[^a-z0-9]+/g,'_');
  window.__sceneWaste = window.__sceneWaste || {ts:0, day:'', cal:'', events:null, busy:false};
  const wc = window.__sceneWaste, sceneToday = wasteDateKey(0);
  if (wasteCalId && hass && hass.callWS && !wc.busy && (wc.cal !== wasteCalId || wc.day !== sceneToday || Date.now() - wc.ts > 600000)) {
    wc.busy = true;
    const st = new Date(); st.setHours(0,0,0,0);
    const en = new Date(st.getTime() + 86400000);
    hass.callWS({type:'call_service', domain:'calendar', service:'get_events', target:{entity_id:wasteCalId},
      service_data:{start_date_time:st.toISOString(), end_date_time:new Date(en.getTime() - 1000).toISOString()}, return_response:true})
      .then((r) => {
        const ev = (r && r.response && r.response[wasteCalId] && r.response[wasteCalId].events) || [];
        wc.events = ev.filter((x) => {
          const sd = String(x.start || '').slice(0,10), ed = String(x.end || '').slice(0,10);
          return sd !== '' && sd <= sceneToday && (ed > sceneToday || sd === sceneToday);
        }).map((x) => x.summary);
      })
      .catch(() => {})
      .finally(() => { wc.day = sceneToday; wc.cal = wasteCalId; wc.ts = Date.now(); wc.busy = false; requestRender(); });
  }
  const wasteCalendarToday = () => {
    if (wc.day === sceneToday && wc.cal === wasteCalId && Array.isArray(wc.events)) return wc.events;
    const a = wasteCal && wasteCal.attributes ? wasteCal.attributes : null;
    return a && a.message && String(a.start_time || '').slice(0,10) === sceneToday ? [a.message] : [];
  };
  const wasteForDay = (offset) => {
    const key = wasteDateKey(offset);
    const items = wasteSensors.flatMap((def) => {
      const e = def.entity, attrs = e && e.attributes ? e.attributes : {};
      return Object.prototype.hasOwnProperty.call(attrs,key)
        ? [{...def, fullName:String(attrs.friendly_name || def.label), dateValue:String(attrs[key])}]
        : [];
    });
    if (offset === 0) {
      wasteCalendarToday().forEach((summary) => {
        const slug = wasteSlug(summary), guess = ctx.guessKind(summary);
        const def = wasteSensors.find((d) => d.id.endsWith('_' + slug)) || wasteSensors.find((d) => wasteSlug(d.entity && d.entity.attributes && d.entity.attributes.friendly_name || '') === slug) || wasteSensors.find((d) => d.kind !== 'general' && d.kind === guess);
        if (def && !items.some((i) => i.id === def.id)) items.push({...def, fullName:def.label, dateValue:key});
      });
    }
    return items;
  };
  const wastePaths = {
    paper:'<path d="M3 1.5h5.5L12 5v8H3z M8.5 1.5V5H12 M5 7h5 M5 9.5h5 M5 12h4"/>',
    packaging:'<path d="M2 4 7 1.5 12 4 7 6.5z M2 4v6l5 2.5 5-2.5V4 M7 6.5V12.5"/>',
    diapers:'<path d="M2.5 3.5Q7 1.5 11.5 3.5L10 12H4z M2.5 3.5 5.5 7H8.5l3-3.5 M5.5 7 5 12 M8.5 7 9 12"/>',
    general:'<path d="M4 4h6l-.7 8.5H4.7z M3 3h8 M5.5 2h3 M6 6v4 M8 6v4"/>',
    clothes:'<path d="M5 2 7 3l2-1 3 2-1.5 3L9 4.5V13H5V4.5L3.5 7 2 4z"/>',
    organic:'<path d="M2 12Q3 3 12 2 11 11 2 12z M2 12 9 5"/>',
    grass:'<path d="M2 13 4 7l1 6 2-10 1 10 3-7 1 7"/>',
    glass:'<path d="M5 1.5h4v3l1 2V13H4V6.5l1-2z M5 4.5h4 M4 8h6"/>'
  };
  const wasteSymbol = (kind,x,y,size,color) =>
    '<g transform="translate('+x+' '+y+') scale('+(size/14)+')" fill="none" stroke="'+color+'" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'+(wastePaths[kind] || wastePaths.general)+'</g>';
  // One distinct bin per collection (up to 3 per day) on a dark badge, so the labels stay readable by day too.
  const HALO = ' paint-order="stroke" stroke="rgba(5,14,28,0.95)" stroke-width="3" stroke-linejoin="round"';
  const WBIN = 42;
  const wasteGroupWidth = (items) => Math.max(66, Math.min(items.length, 3) * WBIN + 12);
  const wasteDayPanel = (left,heading,dayKey,items) => {
    const shown = items.slice(0,3), extra = items.length - shown.length;
    const gw = wasteGroupWidth(items), mid = left + gw/2;
    const canTop=368, canBottom=398, hw=13;
    const bins = (shown.length ? shown : [null]).map((it,i,arr) => {
      const cx = mid + (i - (arr.length-1)/2) * WBIN;
      const color = it ? it.color : '#6d8196';
      const body = 'M '+(cx-hw+2)+' '+canTop+' H '+(cx+hw-2)+' L '+(cx+hw-5)+' '+canBottom+' H '+(cx-hw+5)+' Z';
      const lid = '<path d="M '+(cx-hw-2)+' '+(canTop-3)+' H '+(cx+hw+2)+' M '+(cx-hw+2)+' '+(canTop-5)+' H '+(cx+hw-2)+'" stroke="'+color+'" stroke-width="2" stroke-linecap="round"/>';
      const label = it ? xmlText(it.short) : t('none');
      const lines = label.length > 11 && label.indexOf(' ') > 0 ? [label.slice(0,label.indexOf(' ')), label.slice(label.indexOf(' ')+1)] : [label];
      const text = lines.map((t,k) => '<text x="'+cx+'" y="'+(349+k*8.5)+'" text-anchor="middle" font-size="7.6" font-weight="800" fill="'+(it ? '#f4f9ff' : '#c2d2e2')+'"'+HALO+'>'+t+'</text>').join('');
      return '<g>'+(it ? '<title>'+xmlText(it.fullName)+'</title>' : '')+lid+
        '<path d="'+body+'" fill="'+color+'" stroke="rgba(5,14,28,0.55)" stroke-width="1.2"/>'+
        wasteSymbol(it ? it.kind : 'general', cx-4, canTop+10, 8, '#f8fbff')+text+'</g>';
    }).join('');
    const more = extra > 0 ? '<text x="'+(left+gw-6)+'" y="'+(canTop-6)+'" text-anchor="end" font-size="9" font-weight="800" fill="#f4f9ff"'+HALO+'>+'+extra+'</text>' : '';
    return '<g>'+
      '<text x="'+mid+'" y="337" text-anchor="middle" font-size="9.5" font-weight="800" letter-spacing="0.8" fill="'+(dayKey==='today'?'#ffd54a':'#7cc4ff')+'"'+HALO+'>'+heading+'</text>'+
      bins+more+'</g>';
  };
  const wasteItemsToday=wasteForDay(0), wasteItemsTomorrow=wasteForDay(1);
  const wasteLeftToday = 612 + P.wasteTodayX;
  const wasteLeftTomorrow = wasteLeftToday + wasteGroupWidth(wasteItemsToday) + 8 + P.wasteTomorrowX;
  const wasteWidget='<g transform="translate(0 '+P.wasteY+')">'+wasteDayPanel(wasteLeftToday,t('today_up'),'today',wasteItemsToday)+wasteDayPanel(wasteLeftTomorrow,t('tomorrow_up'),'tomorrow',wasteItemsTomorrow)+'</g>';

  const missing = ['pv','house','grid','battery','soc'].filter((k) => !ST[k] || !states[ST[k]]);
  const socColor = soc < 20 ? '#ff5252' : (soc < 50 ? C.pv : C.bat);
  const level = clamp(soc,0,100)*0.8;
  const winColor = night ? '#ffd27a' : '#74d6ff';
  const winFrame = night ? '#755a31' : '#f2fcff';
  const selfWatts = Math.min(Math.max(0,house),Math.max(0,pv)+Math.max(0,batt));
  const selfPct = house > TH ? clamp(selfWatts/house*100,0,100) : 0;
  const gridState = imp ? t('st_import') : (exp ? t('st_export') : t('st_grid'));
  const batteryState = chg ? t('st_charging') : (dis ? t('st_discharging') : t('st_battery'));
  const chip = (x,w,label,value,color) =>
    '<g><rect x="' + x + '" y="544" width="' + w + '" height="36" rx="12" fill="rgba(8,18,34,0.68)" stroke="rgba(255,255,255,0.14)"/><text x="' + (x+14) + '" y="559" font-size="10" font-weight="700" letter-spacing="1.25" fill="' + color + '">' + label + '</text><text x="' + (x+14) + '" y="574" font-size="14" font-weight="700" fill="' + C.txt + '">' + value + '</text></g>';

  return '<svg viewBox="0 0 1000 600" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Roboto, Helvetica, Arial, sans-serif" style="display:block;width:100%;height:auto;max-height:' + P.maxHeight + ';transform:scaleX(' + P.scaleX + ');transform-origin:center center">' +
    '<defs>' +
      '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sky[0] + '"/><stop offset="1" stop-color="' + sky[1] + '"/></linearGradient>' +
      '<radialGradient id="sunglow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffd54a" stop-opacity="0.65"/><stop offset="1" stop-color="#ffd54a" stop-opacity="0"/></radialGradient>' +
      '<linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + (night?'#0e2a2a':'#2a6b4a') + '"/><stop offset="1" stop-color="' + (night?'#071518':'#143a2b') + '"/></linearGradient>' +
      '<filter id="glow" filterUnits="userSpaceOnUse" x="0" y="0" width="1000" height="520"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
      '<style>.cloud1{animation:drift 60s linear infinite alternate;animation-delay:-' + ((Date.now()/1000)%60).toFixed(2) + 's}.cloud2{animation:drift 80s linear infinite alternate-reverse;animation-delay:-' + ((Date.now()/1000)%80).toFixed(2) + 's}.cloud3{animation:drift 70s linear infinite alternate}.rain{animation:fall 1.25s linear infinite}.snow{animation:fall 3s linear infinite}.tw{animation:tw 3s ease-in-out infinite}.lightning{animation:flash 3.5s steps(1,end) infinite}@keyframes drift{from{transform:translateX(-28px)}to{transform:translateX(38px)}}@keyframes fall{from{transform:translateY(-10px);opacity:.1}to{transform:translateY(24px);opacity:.85}}@keyframes tw{50%{opacity:.35}}@keyframes flash{0%,94%,100%{opacity:0}95%,97%{opacity:.9}}</style>' +
    '</defs>' +
    '<rect width="1000" height="520" fill="url(#sky)"/>' + stars + celestial + clouds + precipitation + lightning +
    '<path d="M 0 360 Q 120 300 260 345 T 520 335 T 780 340 T 1000 320 L 1000 420 L 0 420 Z" fill="' + mist + '" opacity="0.5"/>' +
    '<path d="M 0 385 Q 200 340 400 380 T 800 370 T 1000 365 L 1000 430 L 0 430 Z" fill="' + (night?'#0a2230':'#3a8a5d') + '" opacity="0.8"/><rect x="0" y="398" width="1000" height="202" fill="url(#ground)"/>' +
    '<g fill="' + (night?'#102f2d':'#245b3c') + '" stroke="' + (night?'#1b4840':'#3d8051') + '" stroke-width="1.5"><g transform="translate(' + P.treeLeftX + ' 405)"><path d="M 0 -92 L -25 -52 H -14 L -33 -24 H 33 L 14 -52 H 25 Z"/><rect x="-4" y="-24" width="8" height="24" fill="#594a35" stroke="none"/></g><g transform="translate(' + P.treeRightX + ' 405) scale(0.82)"><path d="M 0 -92 L -25 -52 H -14 L -33 -24 H 33 L 14 -52 H 25 Z"/><rect x="-4" y="-24" width="8" height="24" fill="#594a35" stroke="none"/></g><g transform="translate(956 405) scale(0.66)"><path d="M 0 -92 L -25 -52 H -14 L -33 -24 H 33 L 14 -52 H 25 Z"/><rect x="-4" y="-24" width="8" height="24" fill="#594a35" stroke="none"/></g></g>' +
    track(pvPath) + track(invHouse) + track(battPath) + track(gridPath) + track(wireHouse) +
    '<g stroke="#8aa3bd" stroke-width="3" stroke-linecap="round" fill="none"><path d="M 822 398 L 850 200 L 878 398 M 835 308 L 865 308 M 828 352 L 872 352 M 835 308 L 872 352 M 865 308 L 828 352 M 800 236 L 900 236 M 815 272 L 885 272 M 850 200 L 850 170"/></g>' +
    '<g fill="#8aa3bd"><circle cx="802" cy="236" r="3.5"/><circle cx="898" cy="236" r="3.5"/><circle cx="817" cy="272" r="3.5"/><circle cx="883" cy="272" r="3.5"/></g>' +
    '<path d="M 898 236 Q 950 262 1000 250 M 883 272 Q 940 292 1000 280 M 802 236 Q 700 275 603 305 M 817 272 Q 720 300 603 322" stroke="#8aa3bd" stroke-opacity="0.55" stroke-width="1.5" fill="none"/>' +
    '<g transform="translate(' + P.houseX + ' ' + P.houseY + ')"><polygon points="378,278 500,168 622,278" fill="#26385a" stroke="#4a6a96" stroke-width="2"/><rect x="400" y="278" width="200" height="120" fill="#1c2c47" stroke="#4a6a96" stroke-width="2"/>' +
    (pvOn ? '<rect x="410" y="216" width="180" height="60" rx="10" fill="' + C.pv + '" opacity="' + (0.06+Math.min(pv,4500)/4500*0.2) + '" filter="url(#glow)"/>' : '') +
    cell(440,224,120,20,4,pv1) + cell(412,248,176,20,6,pv2) +
    '<path d="M 378 278 L 500 168 L 622 278 L 600 278 L 600 398 L 400 398 L 400 278 Z" pathLength="100" fill="none" stroke="' + C.grid + '" stroke-width="7" stroke-linejoin="round"/>' +
    '<path d="M 378 278 L 500 168 L 622 278 L 600 278 L 600 398 L 400 398 L 400 278 Z" pathLength="100" fill="none" stroke="' + C.pv + '" stroke-width="7" stroke-linejoin="round" stroke-dasharray="' + selfPct.toFixed(1) + ' ' + (100-selfPct).toFixed(1) + '"/>' +
    '<rect x="418" y="296" width="30" height="30" rx="3" fill="' + winColor + '" stroke="' + winFrame + '" stroke-width="1.5" opacity="1"/><rect x="552" y="296" width="30" height="30" rx="3" fill="' + winColor + '" stroke="' + winFrame + '" stroke-width="1.5" opacity="1"/>' +
    '<path d="M 433 296 L 433 326 M 418 311 L 448 311 M 567 296 L 567 326 M 552 311 L 582 311" stroke="' + winFrame + '" stroke-opacity="0.92" stroke-width="2"/><path d="M 421 299 L 427 299 L 421 307 Z M 555 299 L 561 299 L 555 307 Z" fill="#ffffff" opacity="' + (night?0.28:0.78) + '"/>' +
    '<g opacity="' + (night?0.38:0) + '"><path d="M 494 313 L 460 389 H 548 L 506 313 Z" fill="#ffd27a" opacity="0.22"/><ellipse cx="532" cy="361" rx="27" ry="24" fill="url(#sunglow)" opacity="0.72"/></g>' +
    '<g><rect x="483" y="328" width="34" height="64" rx="4" fill="#594536" stroke="#e3cfaa" stroke-width="1.8"/><rect x="488" y="334" width="24" height="20" rx="2" fill="#273b4d" stroke="#b89d73" stroke-width="1.2"/><path d="M 488 358 H 512 M 488 385 H 512" stroke="#b89d73" stroke-width="1.1"/><rect x="488" y="361" width="24" height="21" rx="2" fill="#4b3a2f" stroke="#b89d73" stroke-width="1.1"/><circle cx="508" cy="359" r="1.6" fill="#b89d73"/><path d="M 479 394 H 521" stroke="#b89d73" stroke-width="2.5" stroke-linecap="round"/></g>' +
    '<g><rect x="494" y="302" width="12" height="3" rx="1.5" fill="#44536a" stroke="#a9bfd3" stroke-width="0.7"/><path d="M 495 305 H 505 L 508 312 H 492 Z" fill="' + (night?'#ffd27a':'#8795a8') + '" stroke="#52627a" stroke-width="0.8"/><rect x="497" y="307" width="6" height="3" rx="1" fill="' + (night?'#fff0b3':'#aab4c2') + '"' + (night?' filter="url(#glow)"':'') + '/></g>' +
    '<g><rect x="526" y="342" width="12" height="15" rx="2" fill="#34465e" stroke="#b89d73" stroke-width="1"/><path d="M 528 346 H 536 M 528 348 H 536" stroke="#d8c49d" stroke-width="0.8"/><circle cx="535" cy="353" r="0.8" fill="#d8c49d"/></g>' +
    '<rect x="395" y="396" width="210" height="6" rx="3" fill="#4a6a96"/>' +
    '<text x="500" y="291" text-anchor="middle" font-size="9.5" font-weight="800" letter-spacing="1.1" fill="#a9fbff" stroke="#29dfff" stroke-width="0.45" paint-order="stroke">' + (cfg.name ? xmlText(cfg.name) : '') + '</text></g>' +
    '<g transform="translate(' + P.inverterX + ' ' + P.inverterY + ')"><g><rect x="265" y="318" width="54" height="68" rx="10" fill="#0c2036" stroke="#4aa3ff" stroke-opacity="0.8" stroke-width="2"/><path d="M 273 346 q 5 -14 10 0 t 10 0 t 10 0" stroke="' + C.sub + '" stroke-width="2" fill="none" stroke-linecap="round"/><text x="292" y="364" text-anchor="middle" font-size="8.5" font-weight="700" fill="' + C.sub + '">INVERTER</text><text x="292" y="378" text-anchor="middle" font-size="9" fill="' + C.sub + '">' + (ent('inverter_temp') ? Math.round(inverterTemp) + '°C' : '') + '</text><circle cx="308" cy="328" r="3" fill="' + ((pvOn||imp||exp||chg||dis)?C.bat:'#556') + '" class="tw"/></g>' +
    '<rect x="289" y="386" width="6" height="14" fill="#33506f"/></g>' +
    '<g transform="translate(' + P.batteryX + ' ' + P.batteryY + ')"><g><rect x="125" y="312" width="80" height="92" rx="12" fill="#0c2036" stroke="' + (soc<20?'#ff5252':(soc<50?C.pv:C.bat)) + '" stroke-width="2"/><rect x="152" y="305" width="26" height="8" rx="3" fill="' + (soc<20?'#ff5252':(soc<50?C.pv:C.bat)) + '"/><rect x="133" y="' + (396-level) + '" width="64" height="' + level + '" rx="7" fill="' + (soc<20?'#ff5252':(soc<50?C.pv:C.bat)) + '" opacity="0.85"/>' +
    [1,2,3,4].map(i=>'<line x1="133" x2="197" y1="' + (396-i*20) + '" y2="' + (396-i*20) + '" stroke="#0c2036" stroke-opacity="0.55" stroke-width="2"/>').join('') +
    '<text x="165" y="390" text-anchor="middle" font-size="22" font-weight="800" fill="#fff" stroke="#0c2036" stroke-width="3" paint-order="stroke">' + Math.round(soc) + '%</text></g></g>' +
    '<g transform="translate(' + P.flowX + ' ' + P.flowY + ')">' + flow(pvPath,C.pv,pvOn,pv) + flow(invHouse,C.house,houseOn,house) + flow(battPath,dis?C.dis:C.bat,chg||dis,batt) + '</g>' +
    '<g><rect x="55" y="30" width="220" height="104" rx="18" fill="rgba(8,18,34,0.82)" stroke="' + (pvOn?C.pv:'rgba(255,255,255,0.18)') + '" stroke-width="' + (pvOn?2:1) + '"/><text x="165" y="48" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.8" fill="' + C.pv + '">' + t('box_pv') + '</text><text x="165" y="73" text-anchor="middle" font-size="25" font-weight="700" fill="' + C.txt + '">' + fmt(pv) + '</text><text x="165" y="90" text-anchor="middle" font-size="10.5" fill="' + C.sub + '">' + t('today') + kwh(pvDay) + '</text>' +
    '<g font-size="10" font-weight="700" fill="' + C.txt + '" text-anchor="middle"><text x="110" y="112">PV1 ' + Math.round(Math.max(0,pv1)) + ' W</text><text x="220" y="112">PV2 ' + Math.round(Math.max(0,pv2)) + ' W</text></g></g>' +
    '<g><rect x="390" y="30" width="220" height="104" rx="18" fill="rgba(8,18,34,0.88)" stroke="' + C.house + '" stroke-width="2"/><text x="500" y="48" text-anchor="middle" font-size="11" font-weight="700" letter-spacing="1.8" fill="' + C.house + '">' + t('box_house') + '</text><text x="500" y="77" text-anchor="middle" font-size="25" font-weight="700" fill="' + C.txt + '">' + fmt(house) + '</text><text x="500" y="101" text-anchor="middle" font-size="10.5" fill="' + C.sub + '">' + t('today') + kwh(houseDay) + '</text></g>' +
    '<g><rect x="365" y="139" width="270" height="22" rx="10" fill="rgba(8,18,34,0.78)" stroke="rgba(255,255,255,0.16)"/><text x="500" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="' + (selfPct>=99?C.pv:C.grid) + '">' + (house > TH ? t('mix_pv') + Math.round(selfPct) + t('mix_grid') + Math.round(100-selfPct) + '%' : t('mix_min')) + '</text></g>' +
    (cfg.show_forecast_panel !== false ? reportPanel(50,t('panel_forecast'),C.pv,todayForecastLines) : '') +
    (cfg.show_night_panel !== false ? reportPanel(360,t('panel_night'),C.house,nightLines) : '') +
    (cfg.show_recap_panel !== false ? reportPanel(670,t('panel_recap'),C.grid,recapLines) : '') +
    flow(gridPath,C.grid,imp||exp,grid) +
    (cfg.show_waste === false ? '' : wasteWidget) +

    pill(165,232,170,soc<20?'#ff5252':(soc<50?C.pv:C.bat),batteryState,fmt(batt),kwh(usableBattery && Number.isFinite(parseFloat(usableBattery.state)) ? parseFloat(usableBattery.state) : stored)+t('usable'),chg||dis) +
    pill(850,96,160,C.grid,gridState,fmt(grid),'↓ '+kwh(impDay)+' ↑ '+kwh(expDay),true) +
    (cfg.show_chips === false ? '' : chip(45,215,t('chip_selfuse'),Math.round(selfUse)+' %',C.pv) +
    chip(260,215,t('chip_selfsuff'),Math.round(selfSuff)+' %',C.bat) +
    chip(490,215,t('chip_prod'),kwh(pvDay),C.pv) +
    chip(705,250,t('chip_grid'),'↓ '+kwh(impDay)+' ↑ '+kwh(expDay),C.grid)) +
    (missing.length ? '<text x="500" y="596" text-anchor="middle" font-size="9" font-weight="700" fill="#ffb74d"' + HALO + '>⚠ ' + xmlText(t('missing') + missing.join(', ')) + '</text>' : '') +
    '</svg>';

}

/* ---------- visual editor ---------- */
class SunPowerSceneCardEditor extends HTMLElement {
  constructor() { super(); this.attachShadow({mode: 'open'}); this._config = {}; this._hass = null; }
  set hass(hass) { const first = !this._hass; this._hass = hass; if (first && this._config) this._render(); else this._sync(); }
  setConfig(config) { this._config = structuredClone(config || {}); if (this._hass) this._render(); }
  _t() { return makeT(langOf(this._hass, this._config)); }
  _sync() {
    this.shadowRoot.querySelectorAll('ha-entity-picker').forEach((p) => { p.hass = this._hass; });
  }
  _render() {
    const c = this._config, hass = this._hass, lang = langOf(hass, c), t = makeT(lang), L = I18N[lang];
    const auto = detectEntities(hass), found = Object.keys(auto).length;
    const wasteInfo = wasteConfig(hass, c, t);
    const groups = Object.entries(ENTITY_KEYS).map(([g, keys]) =>
      '<details ' + (g === 'prod' ? 'open' : '') + '><summary>' + L.e_groups[g] + '</summary><div class="grid">' + keys.map((k) => {
        const manual = (c.entities || {})[k];
        const state = manual ? t('e_manual') : (auto[k] ? t('e_auto') + auto[k] : t('e_missing'));
        return '<label>' + L.e_ent[k] + '<ha-entity-picker data-entity="' + k + '" allow-custom-entity></ha-entity-picker>' +
          '<span class="state ' + (manual || auto[k] ? '' : 'miss') + '">' + state + '</span></label>';
      }).join('') + '</div></details>').join('');
    const check = (key, label, def = true) => '<label class="check"><span>' + label + '</span><input type="checkbox" data-bool="' + key + '" ' + ((c[key] === undefined ? def : c[key]) ? 'checked' : '') + '></label>';
    const number = (key, label, def, min, max, step = 1) => '<label>' + label + '<input type="number" data-num="' + key + '" min="' + min + '" max="' + max + '" step="' + step + '" value="' + (c[key] ?? def) + '"></label>';
    const select = (key, label, opts, def) => '<label>' + label + '<select data-sel="' + key + '">' + opts.map(([v, n]) => '<option value="' + v + '" ' + ((c[key] || def) === v ? 'selected' : '') + '>' + n + '</option>').join('') + '</select></label>';
    const colors = {...THEMES[c.theme || 'default'], ...(c.colors || {})};
    const esc = (v) => String(v ?? '').replace(/"/g, '&quot;');
    this.shadowRoot.innerHTML = '<style>' +
      ':host{display:block;color:var(--primary-text-color)}.wrap{padding:8px 0;font-size:14px}h3{font-size:16px;margin:8px 0}' +
      'details{border:1px solid var(--divider-color);border-radius:10px;margin:8px 0;padding:8px 12px;background:var(--card-background-color)}summary{font-weight:600;cursor:pointer}' +
      '.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;padding:12px 0 4px}label{display:flex;flex-direction:column;gap:6px;font-size:13px;color:var(--secondary-text-color)}' +
      'input,select{box-sizing:border-box;width:100%;padding:8px;border-radius:8px;border:1px solid var(--divider-color);background:var(--secondary-background-color);color:var(--primary-text-color)}' +
      'input[type=color]{height:38px;padding:3px}label.check{flex-direction:row;align-items:center;justify-content:space-between}label.check input{width:auto}' +
      '.hint{font-size:12px;color:var(--secondary-text-color);line-height:1.45;margin:6px 0 12px}.state{font-size:11px;color:var(--success-color,#43a047);word-break:break-all}.state.miss{color:var(--warning-color,#f9a825)}' +
      'button{cursor:pointer;border:0;border-radius:8px;padding:9px 14px;font-size:13px;font-weight:600;background:var(--primary-color);color:var(--text-primary-color,#fff)}button.sec{background:var(--secondary-background-color);color:var(--primary-text-color);border:1px solid var(--divider-color)}' +
      '.bar{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:8px 0}ha-entity-picker{display:block;min-width:0}' +
      '</style><div class="wrap"><h3>' + t('e_title') + '</h3><p class="hint">' + t('e_intro') + '</p>' +
      '<div class="bar"><button id="detect" type="button">' + t('e_detect') + '</button><span class="hint">' + (found ? t('e_detected') + found : t('e_none_detected')) + '</span></div>' +
      '<details open><summary>' + t('e_sec_entities') + '</summary>' + groups + '</details>' +
      '<details open><summary>' + t('e_sec_display') + '</summary><div class="grid">' +
        '<label>' + t('e_name') + '<input data-text="name" value="' + esc(c.name) + '"></label>' +
        select('language', t('e_language'), [['', t('e_lang_auto')], ['it', 'Italiano'], ['en', 'English']], '') +
        select('theme', t('e_theme'), [['default', t('e_theme_default')], ['contrast', t('e_theme_contrast')], ['soft', t('e_theme_soft')]], 'default') +
        select('moon_mode', t('e_moon_mode'), [['arc', t('e_moon_arc')], ['real', t('e_moon_real')]], 'arc') +
        select('sky', t('e_sky'), [['auto', t('e_sky_auto')], ['day', t('e_sky_day')], ['night', t('e_sky_night')]], 'auto') +
        check('show_forecast_panel', t('e_show_forecast')) + check('show_night_panel', t('e_show_night')) + check('show_recap_panel', t('e_show_recap')) +
        check('show_chips', t('e_show_chips')) + check('show_waste', t('e_show_waste')) + check('show_weather', t('e_show_weather')) + check('show_moon', t('e_show_moon')) +
        check('transparent', 'Transparent background', false) +
      '</div></details>' +
      '<details><summary>' + t('e_sec_thresholds') + '</summary><div class="grid">' +
        number('threshold_pv', t('e_th_pv'), 20, 0, 500) + number('threshold_house', t('e_th_house'), 20, 0, 500) +
        number('threshold_battery', t('e_th_batt'), 20, 0, 500) + number('threshold_grid', t('e_th_grid'), 3, 0, 500) +
        check('invert_grid', t('e_inv_grid'), false) + check('invert_battery', t('e_inv_batt'), false) +
      '</div></details>' +
      '<details><summary>' + t('e_sec_colors') + '</summary><div class="grid">' + Object.entries(L.e_colors).map(([k, n]) => '<label>' + n + '<input type="color" data-color="' + k + '" value="' + colors[k] + '"></label>').join('') + '</div></details>' +
      '<details><summary>' + t('e_sec_pos') + '</summary><div class="grid">' + Object.entries(L.e_pos).map(([k, n]) => number(k, n, DEFAULTS[k], -1000, 1000)).join('') + '</div></details>' +
      '<details><summary>' + t('e_sec_waste') + '</summary><div class="grid">' +
        '<label>' + t('e_waste_cal') + '<ha-entity-picker data-waste-cal="1" allow-custom-entity></ha-entity-picker></label></div>' +
        '<p class="hint">' + (wasteInfo.bins.length ? t('e_waste_found') + wasteInfo.bins.map((b) => b.name).join(', ') : t('e_waste_off')) + '<br>' + t('e_waste_hint') + '</p></details>' +
      '<details><summary>' + t('e_sec_size') + '</summary><div class="grid">' +
        '<label>' + t('e_height') + '<input data-text="max_height" value="' + esc(c.max_height || 'none') + '"></label>' +
        number('scene_scale_x', t('e_scale'), 1, 0.6, 1.8, 0.05) + number('flow_speed', t('e_speed'), 1, 0.25, 3, 0.05) + check('animate_flows', t('e_anim')) +
      '</div></details>' +
      '<div class="bar"><button class="sec" id="reset" type="button">' + t('e_reset') + '</button></div></div>';
    this.shadowRoot.querySelectorAll('ha-entity-picker[data-entity]').forEach((p) => {
      p.hass = hass; p.value = (c.entities || {})[p.dataset.entity] || '';
      p.addEventListener('value-changed', (ev) => {
        const entities = {...(this._config.entities || {})};
        if (ev.detail.value) entities[p.dataset.entity] = ev.detail.value; else delete entities[p.dataset.entity];
        this._config.entities = entities; this._fire();
      });
    });
    const cal = this.shadowRoot.querySelector('ha-entity-picker[data-waste-cal]');
    if (cal) {
      cal.hass = hass; cal.value = c.waste_calendar || '';
      cal.includeDomains = ['calendar'];
      cal.addEventListener('value-changed', (ev) => { if (ev.detail.value) this._config.waste_calendar = ev.detail.value; else delete this._config.waste_calendar; this._fire(); });
    }
    this.shadowRoot.getElementById('detect').addEventListener('click', () => {
      this._config.entities = {...(this._config.entities || {}), ...detectEntities(this._hass)};
      this._render(); this._fire();
    });
    this.shadowRoot.getElementById('reset').addEventListener('click', () => {
      this._config = {type: this._config.type || 'custom:' + CARD_TAG}; this._render(); this._fire();
    });
    this.shadowRoot.querySelectorAll('input,select').forEach((el) => el.addEventListener('change', () => this._changed(el)));
  }
  _changed(el) {
    const d = el.dataset;
    if (d.color) this._config.colors = {...(this._config.colors || {}), [d.color]: el.value};
    else if (d.bool) this._config[d.bool] = el.checked;
    else if (d.num) this._config[d.num] = Number(el.value);
    else if (d.text) { if (el.value === '') delete this._config[d.text]; else this._config[d.text] = el.value; }
    else if (d.sel) { if (el.value === '') delete this._config[d.sel]; else this._config[d.sel] = el.value; }
    this._fire();
    if (d.sel === 'theme' || d.sel === 'language') this._render();
  }
  _fire() { this.dispatchEvent(new CustomEvent('config-changed', {detail: {config: this._config}, bubbles: true, composed: true})); }
}

if (!customElements.get(CARD_TAG)) customElements.define(CARD_TAG, SunPowerSceneCard);
if (!customElements.get(CARD_TAG + '-editor')) customElements.define(CARD_TAG + '-editor', SunPowerSceneCardEditor);
window.customCards = window.customCards || [];
window.customCards.push({type: CARD_TAG, name: 'SunPower Scene Card', description: 'Animated energy-flow scene with automatic sensor detection (SunPower Reserve Local).', preview: false});
console.info('%c SUNPOWER-SCENE-CARD %c v' + CARD_VERSION + ' ', 'color:#fff;background:#ff9800;font-weight:700', 'color:#ff9800;background:#222');
