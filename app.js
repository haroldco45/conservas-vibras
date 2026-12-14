/* Conservas Vibras · Vibras Positivas HM */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const TZ = 'America/Bogota';
let LANG = localStorage.getItem('cv_lang') || 'es';
const store = {
  get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};

/* ---------- textos ---------- */
const T = {
 es:{actualizar:'Actualizar',kicker:'Del mercado al frasco · Caucasia',heroT:'Conservas artesanales que se venden solas',heroP:'Recetas, seguridad, costos y ventas en un solo lugar para montar tu línea de frascos.',verRecetas:'Ver recetas',calcular:'Calcular precio',hoyT:'Hoy',catsT:'Explora por línea',reglasT:'Las 5 reglas que no se negocian',recetasT:'Recetario',buscarPh:'Busca: mango, ají, cebolla, queso...',prodT:'Producción y ventas',prodP:'Anota cada lote: la app te dice cuándo está listo, cuándo vence y cuánto te queda en bodega.',tLotes:'Lotes',tVentas:'Ventas',tPlan:'Plan semanal',nuevoLote:'Nuevo lote',receta:'Receta',fecha:'Fecha',frascos:'Frascos',reposo:'Reposo (días)',costoU:'Costo por frasco',precioU:'Precio de venta',tam:'Tamaño',guardarLote:'Guardar lote',nuevaVenta:'Registrar venta',lote:'Lote',cant:'Cantidad',cliente:'Cliente',guardarVenta:'Guardar venta',preciosT:'La ganancia en cada frasco',preciosP:'Pon los números de tu lote. Nada de adivinar: ingredientes, empaque, gas y tu tiempo.',cNombre:'Producto',cIng:'Ingredientes del lote ($)',cMerma:'Merma del vegetal (%)',cFrascos:'Frascos que salen',cEmp:'Frasco + tapa nueva + etiqueta + sello ($ c/u)',cGas:'Gas y agua (% sobre ingredientes)',cSeg:'Margen de seguridad (%)',cHoras:'Horas de trabajo del lote',cHora:'Valor de tu hora ($)',horaNota:'Referencia: salario mínimo 2026 de $1.750.905 (Decreto 1469 de 2025) con jornada de 42 horas semanales ≈ $9.727 la hora.',segK:'Seguridad alimentaria',segT:'Un frasco seguro es un cliente que vuelve',venK:'Ventas',venT:'Que el frasco se venda con la mirada',catalogoT:'Catálogo por WhatsApp',catalogoP:'Arma el mensaje con lo que tienes en bodega y precios, y compártelo en estados, grupos del barrio o a un cliente.',enviarWa:'Abrir en WhatsApp',copiar:'Copiar texto',nHoy:'Hoy',nRecetas:'Recetas',nProd:'Lotes',nPrecios:'Precios',nSeguro:'Seguro',nVender:'Vender',pie:'Fotos: Unsplash. Recetas adaptadas para producción casera; respeta siempre las reglas de seguridad.',
  cats:{todas:'Todas',enc:'Encurtidos',ace:'En aceite',chu:'Chutneys y relish',lux:'Lujo y exóticas',con:'Condimentos y sales',aji:'Ajíes',esp:'Especiales de nevera',fav:'Mis favoritas'},
  catsD:{enc:'Crocantes, ácidos, de larga duración',ace:'Antipastos para tablas y asados',chu:'Dulces, ácidos y brillantes',lux:'Para regalo y precio alto',con:'Sales, aceites, mostazas',aji:'Salsas y ajíes en vinagre',esp:'Carnes, quesos y huevos'},
  tipo:{acido:'Conserva ácida: con vinagre al 5 % y baño María dura el tiempo indicado cerrada. Abierta, a la nevera.',aceite:'Conserva en aceite: el aceite no protege contra el botulismo. Ingredientes bien secos, siempre cubiertos de aceite y a la nevera después de abrir.',nevera:'Producto de nevera: guárdalo siempre refrigerado (0–4 °C) y respeta la duración corta. No lo dejes en estante.',seco:'Conserva seca o en miel/sal: lugar fresco, seco y sin luz directa.'},
  cerrado:'Cerrado',abierto:'Después de abrir',ingr:'Ingredientes',prep:'Preparación',lotesX:'Lote x',producir:'Producir este lote',calcEste:'Calcular su precio',fav:'Guardar en favoritas',favOk:'En favoritas',volver:'Volver',compartir:'Compartir',recetas:'recetas',
  diaT:'Receta del día',hoyLotesT:'Tus lotes hoy',sinLotes:'Aún no tienes lotes. Elige una receta y dale "Producir este lote".',listo:'Listo para vender',enReposo:'En reposo',venceProx:'Vence pronto',vencido:'Vencido',faltan:'faltan',dias:'días',stock:'Frascos en bodega',lotesAct:'Lotes activos',ventasMes:'Ventas del mes',recetasN:'Recetas',
  fechaEspT:'Próxima fecha que vende',prepara:'Empieza a producir 3 semanas antes. Ventana ideal:',quedan:'faltan',hoyEs:'¡Es hoy!',
  loteOk:'Lote guardado',ventaOk:'Venta registrada',borrar:'Borrar',vender1:'Vender',quedanF:'quedan',de:'de',listoEl:'listo el',venceEl:'vence el',sinVentas:'Sin ventas registradas.',total:'Total',unid:'frascos',ganancia:'Ganancia estimada',
  costoTot:'Costo por frasco',ingF:'Ingredientes',empF:'Empaque',gasF:'Gas y agua',moF:'Mano de obra',segF:'Seguridad',m100:'Ganancia 100 %',m150:'Ganancia 150 %',m200:'Ganancia 200 %',rec:'recomendado',ferias:'ferias y volumen',directa:'venta directa y kits',gourmet:'gourmet y reventa',loteVal:'Si vendes el lote a 150 %, te quedan',guardarCalc:'Usar en un lote',tablaT:'Tabla rápida de precios',costo:'Costo',
  copiado:'Texto copiado',elige:'Elige lo que quieres ofrecer',actualizado:'Actualizado',
  weekdays:['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado']},
 en:{actualizar:'Refresh',kicker:'From market to jar · Caucasia',heroT:'Artisan preserves that sell themselves',heroP:'Recipes, safety, costs and sales in one place to launch your own jar line.',verRecetas:'See recipes',calcular:'Price a jar',hoyT:'Today',catsT:'Browse by line',reglasT:'5 non-negotiable rules',recetasT:'Recipe book',buscarPh:'Search: mango, chili, onion, cheese...',prodT:'Production and sales',prodP:'Log every batch: the app tells you when it is ready, when it expires and how much stock is left.',tLotes:'Batches',tVentas:'Sales',tPlan:'Weekly plan',nuevoLote:'New batch',receta:'Recipe',fecha:'Date',frascos:'Jars',reposo:'Resting (days)',costoU:'Cost per jar',precioU:'Sale price',tam:'Size',guardarLote:'Save batch',nuevaVenta:'Log a sale',lote:'Batch',cant:'Quantity',cliente:'Customer',guardarVenta:'Save sale',preciosT:'The profit in every jar',preciosP:'Enter your batch numbers. No guessing: ingredients, packaging, gas and your time.',cNombre:'Product',cIng:'Batch ingredients ($)',cMerma:'Vegetable waste (%)',cFrascos:'Jars per batch',cEmp:'Jar + new lid + label + seal ($ each)',cGas:'Gas and water (% of ingredients)',cSeg:'Safety margin (%)',cHoras:'Labor hours per batch',cHora:'Your hourly rate ($)',horaNota:'Reference: 2026 Colombian minimum wage of $1,750,905 (Decree 1469 of 2025) with a 42-hour week ≈ $9,727 per hour.',segK:'Food safety',segT:'A safe jar brings the customer back',venK:'Sales',venT:'Let the jar sell at first sight',catalogoT:'WhatsApp catalog',catalogoP:'Build a message with your stock and prices and share it in statuses, neighborhood groups or with a customer.',enviarWa:'Open in WhatsApp',copiar:'Copy text',nHoy:'Today',nRecetas:'Recipes',nProd:'Batches',nPrecios:'Pricing',nSeguro:'Safety',nVender:'Sell',pie:'Photos: Unsplash. Recipes adapted for home production; always follow the safety rules.',
  cats:{todas:'All',enc:'Pickles',ace:'In oil',chu:'Chutneys & relish',lux:'Luxury & exotic',con:'Condiments & salts',aji:'Chili sauces',esp:'Fridge specials',fav:'My favorites'},
  catsD:{enc:'Crunchy, tangy, long shelf life',ace:'Antipasti for boards and BBQ',chu:'Sweet, sour and glossy',lux:'Gift-ready, high price',con:'Salts, oils, mustards',aji:'Hot sauces and pickled chilies',esp:'Meats, cheeses and eggs'},
  tipo:{acido:'Acidified preserve: with 5 % vinegar and a water bath it keeps closed for the stated time. Once open, refrigerate.',aceite:'Oil preserve: oil does not protect against botulism. Use very dry ingredients, keep them covered in oil and refrigerate after opening.',nevera:'Fridge product: always keep refrigerated (0–4 °C) and respect the short shelf life. Never on a shelf.',seco:'Dry, salt or honey preserve: keep cool, dry and away from direct light.'},
  cerrado:'Sealed',abierto:'After opening',ingr:'Ingredients',prep:'Method (in Spanish)',lotesX:'Batch x',producir:'Make this batch',calcEste:'Price it',fav:'Save to favorites',favOk:'In favorites',volver:'Back',compartir:'Share',recetas:'recipes',
  diaT:'Recipe of the day',hoyLotesT:'Your batches today',sinLotes:'No batches yet. Pick a recipe and tap "Make this batch".',listo:'Ready to sell',enReposo:'Resting',venceProx:'Expires soon',vencido:'Expired',faltan:'in',dias:'days',stock:'Jars in stock',lotesAct:'Active batches',ventasMes:'Sales this month',recetasN:'Recipes',
  fechaEspT:'Next big selling date',prepara:'Start producing 3 weeks ahead. Ideal window:',quedan:'in',hoyEs:'It is today!',
  loteOk:'Batch saved',ventaOk:'Sale logged',borrar:'Delete',vender1:'Sell',quedanF:'left',de:'of',listoEl:'ready on',venceEl:'expires on',sinVentas:'No sales yet.',total:'Total',unid:'jars',ganancia:'Estimated profit',
  costoTot:'Cost per jar',ingF:'Ingredients',empF:'Packaging',gasF:'Gas and water',moF:'Labor',segF:'Safety margin',m100:'100 % markup',m150:'150 % markup',m200:'200 % markup',rec:'recommended',ferias:'fairs and volume',directa:'direct sales and kits',gourmet:'gourmet and resale',loteVal:'Selling the batch at 150 % leaves you',guardarCalc:'Use in a batch',tablaT:'Quick price table',costo:'Cost',
  copiado:'Text copied',elige:'Choose what to offer',actualizado:'Updated',
  weekdays:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']}
};
const t = k => (T[LANG][k] ?? T.es[k] ?? k);

/* ---------- fotos por línea ---------- */
const FOTOS = {
  enc:['enc-frascos','enc-zanahoria','enc-cebolla','enc-pepinillos','enc-pimientos','enc-pepino','mer-pimentones'],
  ace:['ace-conservas','ace-aceites','ace-frascos','hero-mesa'],
  chu:['chu-mermelada','chu-pan','chu-frasco','chu-rojo','chu-naranja'],
  lux:['hero-bandeja','hero-surtido','hero-despensa','ace-frascos','enc-cebolla'],
  con:['ace-aceites','chu-naranja','aji-salsa','mer-canasta'],
  aji:['aji-montana','aji-rojos','aji-habanero','aji-largos','aji-salsa','aji-bowl'],
  esp:['hero-mesa','ace-conservas','est-tarros','mer-mercado']
};
const HERO = ['hero-estante','hero-despensa','hero-mesa','enc-cebolla','aji-montana','hero-bandeja','mer-mercado'];
const ING = [[/sardina/i,'sardina'],[/huevo/i,'huevos'],[/queso|gorgonzola/i,'queso'],[/salami|jam[oó]n|chorizo|\bpavo|muchacho|carne|salchicha|\bpollo/i,'carnes'],
  [/mango/i,'mango'],[/piña/i,'pina'],[/higo/i,'higo'],[/\bpera\b/i,'pera'],[/manzana verde/i,'manzana'],[/\buvas?\b/i,'uvas'],[/fresa/i,'fresa'],[/limón|limon/i,'limon'],
  [/arándano|arandano/i,'arandano'],[/guayaba/i,'guayaba'],[/maracuy/i,'maracuya'],[/jengibre|gari/i,'jengibre'],[/mostaza a la|mostaza de/i,'mostaza'],[/pesto|chimichurri/i,'pesto'],
  [/sal de|sal toscana/i,'sal'],[/cebolla|cebollitas|ajos rosados/i,'cebolla'],[/ajo negro|ajo confitado|ajo asado/i,'ajo2'],
  [/jalape/i,'jalapeno'],[/okra/i,'okra'],[/espárrago|esparrago/i,'esparrago'],[/coliflor/i,'coliflor'],[/rábano|rabano|nabo/i,'rabano'],
  [/habichuela/i,'habichuela'],[/remolacha/i,'remolacha'],[/mazorquita/i,'mazorquita'],[/maíz/i,'maiz'],[/berenjena|caponata/i,'berenjena'],
  [/champiñ|shiitake/i,'shiitake'],[/cherry/i,'tomatecherry'],[/tomates? secos?/i,'tomateseco'],[/aceituna|tapenade/i,'aceituna'],[/alcachofa/i,'alcachofa'],
  [/alcapar/i,'alcaparra'],[/arveja/i,'arveja'],[/pimiento|pimentón|pimenton|peperonata/i,'pimenton'],[/hinojo/i,'hinojo'],[/puerro/i,'puerro'],
  [/brócoli|brocoli/i,'brocoli'],[/calabac/i,'calabacin'],[/pepino|pepinillo/i,'pepino'],[/aceite crocante|aceite de ají|mermelada de ají/i,'ajirojo2'],
  [/ají dulce/i,'pimenton'],[/zanahoria/i,'../enc-zanahoria'],[/vinagre de hierbas/i,'../ace-aceites'],[/vegetales/i,'../enc-frascos'],
  [/ají|aji/i,'ajirojo',100],[/\bajos?\b/i,'ajo',100],[/miel/i,'miel',100]];
const img = r => {
  if (!r._f) {
    let best = null, bi = 1e9;
    for (const [re, k, pen = 0] of ING) { const m = r.t.match(re); if (m && m.index + pen < bi) { bi = m.index + pen; best = k; } }
    r._f = best ? `img/r/${best}.jpg` : `img/${FOTOS[r.cat][r.id % FOTOS[r.cat].length]}.jpg`;
  }
  return r._f;
};
const tituloR = r => LANG === 'en' ? r.en : r.t;
const money = n => '$' + Math.round(n || 0).toLocaleString('es-CO');

/* ---------- fecha Colombia ---------- */
function hoyBog() {
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  return p; // YYYY-MM-DD
}
const dParse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d, 12)); };
const dFmt = d => d.toISOString().slice(0, 10);
const addDays = (s, n) => { const d = dParse(s); d.setUTCDate(d.getUTCDate() + n); return dFmt(d); };
const diffDays = (a, b) => Math.round((dParse(b) - dParse(a)) / 864e5);
const fLarga = s => dParse(s).toLocaleDateString(LANG === 'en' ? 'en-US' : 'es-CO', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
const fCorta = s => dParse(s).toLocaleDateString(LANG === 'en' ? 'en-US' : 'es-CO', { day: 'numeric', month: 'short', timeZone: 'UTC', ...(s.slice(0, 4) !== hoyBog().slice(0, 4) ? { year: 'numeric' } : {}) });
function reloj() {
  $('#reloj').textContent = new Intl.DateTimeFormat(LANG === 'en' ? 'en-US' : 'es-CO', { timeZone: TZ, hour: '2-digit', minute: '2-digit', weekday: 'short' }).format(new Date()) + ' · Colombia';
}
function durDias(s) {
  if (!s) return 0; const n = parseInt(s) || 0;
  if (/año/.test(s)) return n * 365; if (/mes/.test(s)) return n * 30; if (/semana/.test(s)) return n * 7; if (/d[ií]a/.test(s)) return n; return 0;
}
const durEN = s => (s || '').replace('años', 'years').replace('año', 'year').replace('meses', 'months').replace('mes', 'month').replace('semanas', 'weeks').replace('días', 'days').replace('nevera', 'fridge').replace('—', '—');

/* ---------- navegación ---------- */
let vista = 'hoy';
function go(v, push = true) {
  $$('.view').forEach(s => s.hidden = true);
  const el = $('#v-' + v); if (!el) return; el.hidden = false; vista = v;
  $$('.nav button').forEach(b => b.classList.toggle('on', b.dataset.go === v || (v === 'det' && b.dataset.go === 'recetas')));
  if (push) history.pushState({ v }, '', v === 'hoy' ? location.pathname : '#' + v);
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  if (v === 'hoy') renderHoy(); if (v === 'prod') renderProd(); if (v === 'vender') renderCatalogo();
}
document.addEventListener('click', e => { const b = e.target.closest('[data-go]'); if (b) { e.preventDefault(); go(b.dataset.go); } });
window.addEventListener('popstate', e => {
  const h = location.hash.slice(1);
  if (h.startsWith('r')) { abrir(+h.slice(1), false); } else go(h || 'hoy', false);
});

function toast(m) { const el = $('#toast'); el.textContent = m; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2200); }

/* ---------- traducción estática ---------- */
function aplicaIdioma() {
  document.documentElement.lang = LANG;
  $$('[data-i]').forEach(el => el.textContent = t(el.dataset.i));
  $$('[data-ph]').forEach(el => el.placeholder = t(el.dataset.ph));
  $('#btnLang').textContent = LANG === 'es' ? 'EN' : 'ES';
}

/* ---------- HERO ---------- */
let heroI = 0;
function hero() {
  $('#heroSlides').innerHTML = HERO.map((h, i) => `<img src="img/${h}.jpg" alt="" ${i ? 'loading="lazy"' : ''} class="${i ? '' : 'on'}">`).join('');
  $('#heroDots').innerHTML = HERO.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('');
  setInterval(() => {
    const ims = $$('#heroSlides img'), ds = $$('#heroDots i');
    ims[heroI].classList.remove('on'); ds[heroI].classList.remove('on');
    heroI = (heroI + 1) % ims.length;
    ims[heroI].classList.add('on'); ds[heroI].classList.add('on');
  }, 5200);
}

/* ---------- HOY ---------- */
function estadoLote(l, hoy) {
  const listo = addDays(l.fecha, +l.reposo || 0), vence = l.vence;
  const q = l.frascos - (l.vendidos || 0);
  let st = 'reposo';
  if (vence && hoy > vence) st = 'vencido';
  else if (hoy >= listo) st = (vence && diffDays(hoy, vence) <= 15) ? 'vence' : 'listo';
  return { listo, vence, q, st };
}
function fechasEspeciales(y) {
  const nth = (m, dow, n) => { const d = new Date(Date.UTC(y, m, 1, 12)); let c = 0; while (true) { if (d.getUTCDay() === dow && ++c === n) return dFmt(d); d.setUTCDate(d.getUTCDate() + 1); } };
  return [
    { d: `${y}-02-14`, es: 'San Valentín', en: "Valentine's Day", kit: { es: 'Frascos pequeños de mermelada de ají y chutney de higo con moño', en: 'Small jars of chili jam and fig chutney with a bow' } },
    { d: nth(4, 0, 2), es: 'Día de la Madre', en: "Mother's Day", kit: { es: 'Kit dulce: chutney de mango, uvas al romero y tomates confitados', en: 'Sweet kit: mango chutney, rosemary grapes and tomato confit' } },
    { d: nth(5, 0, 3), es: 'Día del Padre', en: "Father's Day", kit: { es: 'Kit parrillero: chimichurri, ajíes artesanales, ajo negro y sal de vino', en: 'Grill kit: chimichurri, chili sauces, black garlic and wine salt' } },
    { d: nth(8, 6, 3), es: 'Amor y Amistad', en: 'Love & Friendship Day', kit: { es: 'Mini kits de 3 frascos de 100 g para regalar en la oficina', en: '3 × 100 g mini kits for office gifting' } },
    { d: `${y}-10-31`, es: 'Halloween', en: 'Halloween', kit: { es: 'Edición "picante": mermelada de ají, aceite crocante y jalapeños', en: '"Spicy" edition: chili jam, crispy chili oil and jalapeños' } },
    { d: `${y}-12-16`, es: 'Novenas de Aguinaldo', en: 'Christmas novenas', kit: { es: 'Canastas navideñas: chutneys, relish de arándano y antipastos', en: 'Christmas baskets: chutneys, cranberry relish and antipasti' } },
    { d: `${y}-12-24`, es: 'Nochebuena', en: 'Christmas Eve', kit: { es: 'Kit navideño gourmet con empaque festivo y tarjeta de maridaje', en: 'Gourmet Christmas kit with festive wrap and pairing card' } },
    { d: `${y}-12-31`, es: 'Fin de año', en: "New Year's Eve", kit: { es: 'Tabla de quesos: cebollitas perla, aceitunas a la naranja y tapenade', en: 'Cheese board: pearl onions, orange olives and tapenade' } }
  ];
}
function renderHoy() {
  const hoy = hoyBog();
  $('#hoyFecha').textContent = fLarga(hoy);
  const lotes = store.get('cv_lotes', []), ventas = store.get('cv_ventas', []);
  let stock = 0, act = 0; const det = [];
  lotes.forEach(l => { const e = estadoLote(l, hoy); if (e.q > 0 && e.st !== 'vencido') { stock += e.q; act++; } det.push({ l, e }); });
  const mes = hoy.slice(0, 7);
  const vm = ventas.filter(v => v.fecha.startsWith(mes)).reduce((s, v) => s + v.cant * v.precio, 0);
  $('#stats').innerHTML = [[stock, t('stock')], [act, t('lotesAct')], [money(vm), t('ventasMes')], [RECETAS.length, t('recetasN')]]
    .map(([b, s]) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`).join('');
  // receta del día: cambia cada día
  const n = diffDays('2026-01-01', hoy); const r = RECETAS[((n % RECETAS.length) + RECETAS.length) % RECETAS.length];
  $('#recetaDia').innerHTML = `<div class="ph" style="background-image:url(${img(r)})"><span>${t('diaT')}</span></div>
    <div class="tx"><h3>${tituloR(r)}</h3><p class="mini">${t('cats')[r.cat]} · ${t('cerrado')}: ${LANG === 'en' ? durEN(r.c) : r.c}</p><p style="margin-top:8px">${r.ing.slice(0, 4).map(i => i.split(':')[0]).join(' · ')}</p></div>`;
  $('#recetaDia').onclick = () => abrir(r.id);
  // lotes
  const vivos = det.filter(x => x.e.q > 0).sort((a, b) => a.e.listo.localeCompare(b.e.listo)).slice(0, 6);
  $('#hoyLotes').innerHTML = `<h3>${t('hoyLotesT')}</h3>` + (vivos.length ? `<ul class="lotes-hoy">${vivos.map(({ l, e }) => {
    const lab = { listo: t('listo'), reposo: `${t('enReposo')} · ${t('faltan')} ${diffDays(hoy, e.listo)} ${t('dias')}`, vence: t('venceProx'), vencido: t('vencido') }[e.st];
    return `<li><span>${l.nombre} <small class="mini">(${e.q})</small></span><span class="tag t-${e.st}">${lab}</span></li>`; }).join('')}</ul>`
    : `<p class="mini">${t('sinLotes')}</p><button class="btn line small" style="margin-top:10px" data-go="recetas">${t('verRecetas')}</button>`);
  // fecha especial
  const y = +hoy.slice(0, 4);
  const prox = [...fechasEspeciales(y), ...fechasEspeciales(y + 1)].find(f => f.d >= hoy);
  const falt = diffDays(hoy, prox.d);
  $('#fechaEsp').innerHTML = `<div class="dd">${falt ? `<b>${falt}</b>${t('dias')}` : `<b>!</b>${t('hoyEs')}`}</div>
    <div><p class="kicker" style="color:var(--terra)">${t('fechaEspT')}</p><h3 style="font-size:1.4rem">${prox[LANG]} · ${fCorta(prox.d)}</h3>
    <p>${prox.kit[LANG]}.</p><p class="mini">${hoy > addDays(prox.d, -7) ? (LANG === 'en' ? 'The window is closing: sell what you have in stock and push kits now.' : 'La ventana se está cerrando: vende lo que tienes en bodega y mueve los kits ya.') : `${t('prepara')} ${fCorta(addDays(prox.d, -21))} – ${fCorta(addDays(prox.d, -7))}.`}</p></div>`;
  // líneas
  $('#catsRow').innerHTML = ['enc', 'ace', 'chu', 'lux', 'con', 'aji', 'esp'].map(c => {
    const k = RECETAS.filter(r => r.cat === c).length;
    return `<button class="catc" data-cat="${c}"><img src="img/${FOTOS[c][0]}.jpg" alt="" loading="lazy"><div><b>${t('cats')[c]}</b><small>${k} ${t('recetas')} · ${t('catsD')[c]}</small></div></button>`;
  }).join('');
  $$('.catc').forEach(b => b.onclick = () => { filtro = b.dataset.cat; go('recetas'); pintaFiltros(); pintaLista(); });
  $('#reglas').innerHTML = (LANG === 'en' ? [
    ['4.6', 'Keep pH below 4.6: that is the botulism line.'], ['5 %', 'Use vinegar with at least 5 % acidity; never more water than vinegar.'],
    ['1,5 cm', 'Leave 1.5 cm headspace and boil the filled jars in a water bath.'], ['12 h', 'After 12 hours, press the lid: if it does not move or click, it is sealed.'],
    ['0', 'Zero tolerance: bulging lid, odd smell or cloudy liquid goes in the trash.']] : [
    ['4,6', 'pH por debajo de 4,6: esa es la raya contra el botulismo.'], ['5 %', 'Vinagre de mínimo 5 % de acidez y nunca más agua que vinagre.'],
    ['1,5 cm', 'Deja 1,5 cm libres arriba y hierve el frasco ya lleno en baño María.'], ['12 h', 'A las 12 horas presiona la tapa: si no se hunde ni suena, hay vacío.'],
    ['0', 'Cero riesgo: tapa inflada, olor raro o líquido turbio va a la basura.']]).map(([b, p]) => `<div class="regla"><b>${b}</b><p>${p}</p></div>`).join('');
}

/* ---------- RECETAS ---------- */
let filtro = 'todas';
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function pintaFiltros() {
  $('#filtros').innerHTML = ['todas', 'fav', 'enc', 'ace', 'chu', 'lux', 'con', 'aji', 'esp'].map(c => `<button data-f="${c}" class="${c === filtro ? 'on' : ''}">${t('cats')[c]}</button>`).join('');
  $$('#filtros button').forEach(b => b.onclick = () => { filtro = b.dataset.f; pintaFiltros(); pintaLista(); });
}
function pintaLista() {
  const q = norm($('#q').value.trim()); const favs = store.get('cv_fav', []);
  const res = RECETAS.filter(r => (filtro === 'todas' || (filtro === 'fav' ? favs.includes(r.id) : r.cat === filtro)) &&
    (!q || norm(r.t + ' ' + r.en + ' ' + r.ing.join(' ')).includes(q)));
  $('#count').textContent = `${res.length} ${t('recetas')}`;
  $('#lista').innerHTML = res.length ? res.map((r, i) => `<button class="rc" data-r="${r.id}" style="animation-delay:${Math.min(i, 12) * 30}ms">
    <div class="im" style="background-image:url(${img(r)})"><em>${LANG === 'en' ? durEN(r.c) : r.c}</em></div>
    <div class="bd"><h4>${tituloR(r)}</h4><p>${t('cats')[r.cat]} · ${r.ing.length} ${LANG === 'en' ? 'ingredients' : 'ingredientes'}</p></div></button>`).join('')
    : `<p class="empty">${LANG === 'en' ? 'Nothing found. Try another word.' : 'No encontré nada. Prueba otra palabra.'}</p>`;
  $$('.rc').forEach(b => b.onclick = () => abrir(+b.dataset.r));
}
$('#q').addEventListener('input', () => pintaLista());

/* ---------- DETALLE ---------- */
function escalaIng(s, k) {
  const [nom, cant] = s.includes(':') ? [s.slice(0, s.indexOf(':')), s.slice(s.indexOf(':') + 1).trim()] : [s, ''];
  if (!cant) return [nom, ''];
  const m = cant.match(/^(\d+\/\d+|\d+(?:[.,]\d+)?)(.*)$/);
  if (!m || k === 1) return [nom, cant];
  let v = m[1].includes('/') ? m[1].split('/').reduce((a, b) => a / b) : parseFloat(m[1].replace(',', '.'));
  v *= k; const f = Math.abs(v - Math.round(v)) < .01 ? Math.round(v) : (v < 10 ? v.toFixed(1).replace('.', ',') : Math.round(v));
  return [nom, f + m[2]];
}
let detK = 1, detR = null;
function abrir(id, push = true) {
  const r = RECETAS.find(x => x.id === id); if (!r) return; detR = r; detK = 1;
  $$('.view').forEach(s => s.hidden = true); $('#v-det').hidden = false; vista = 'det';
  $$('.nav button').forEach(b => b.classList.toggle('on', b.dataset.go === 'recetas'));
  if (push) history.pushState({}, '', '#r' + id);
  pintaDet(); window.scrollTo(0, 0);
}
function pintaDet() {
  const r = detR, favs = store.get('cv_fav', []), esFav = favs.includes(r.id);
  $('#v-det').innerHTML = `<div class="det-hero" style="background-image:url(${img(r)})"><button class="back" id="back">${t('volver')}</button>
    <div class="in"><p class="kicker">${t('cats')[r.cat]}</p><h2>${tituloR(r)}</h2>${LANG === 'en' ? `<p style="opacity:.85">${r.t}</p>` : ''}
    <div class="dur"><div><b>${LANG === 'en' ? durEN(r.c) : r.c}</b><small>${t('cerrado')}</small></div><div><b>${LANG === 'en' ? durEN(r.a) : r.a}</b><small>${t('abierto')}</small></div></div></div></div>
    <div class="wrap"><div class="det-grid">
      <div class="card"><h3>${t('ingr')}</h3>
        <div class="escala"><button id="km">−</button><b id="kv">x${detK}</b><button id="kp">+</button><span class="mini">${t('lotesX')}${detK}</span></div>
        <ul class="ing">${r.ing.map(i => { const [a, b] = escalaIng(i, detK); return `<li><span>${a}</span><span>${b}</span></li>`; }).join('')}</ul></div>
      <div class="card"><h3>${t('prep')}</h3><ol class="pasos">${r.pasos.map(p => `<li>${p}</li>`).join('')}</ol>
        <div class="aviso ${r.tipo}">${t('tipo')[r.tipo]}</div>
        <div class="det-acc"><button class="btn sol" id="dProd">${t('producir')}</button><button class="btn line" id="dCalc">${t('calcEste')}</button>
        <button class="btn line" id="dFav">${esFav ? t('favOk') : t('fav')}</button><button class="btn line" id="dShare">${t('compartir')}</button></div></div>
    </div></div>`;
  $('#back').onclick = () => history.length > 1 ? history.back() : go('recetas');
  $('#km').onclick = () => { detK = Math.max(.5, detK === 1 ? .5 : detK - 1); pintaDet(); };
  $('#kp').onclick = () => { detK = detK === .5 ? 1 : Math.min(10, detK + 1); pintaDet(); };
  $('#dFav').onclick = () => { const f = store.get('cv_fav', []); store.set('cv_fav', esFav ? f.filter(x => x !== r.id) : [...f, r.id]); pintaDet(); };
  $('#dProd').onclick = () => { go('prod'); $('#lReceta').value = r.id; sugiereReposo(); $('#lFrascos').focus(); };
  $('#dCalc').onclick = () => { $('#cNombre').value = r.t; go('precios'); calc(); };
  $('#dShare').onclick = () => {
    const txt = `${r.t}\n\n${r.ing.join('\n')}\n\nhttps://conservas-vibras.netlify.app/#r${r.id}`;
    if (navigator.share) navigator.share({ title: r.t, text: txt }).catch(() => {}); else { navigator.clipboard?.writeText(txt); toast(t('copiado')); }
  };
}

/* ---------- PRODUCCIÓN ---------- */
function sugiereReposo() {
  const r = RECETAS.find(x => x.id === +$('#lReceta').value); if (!r) return;
  const m = r.pasos.join(' ').match(/(?:reposa|reposo de|deja reposar)\D{0,20}(\d+)\s*d[ií]as/i) || r.pasos.join(' ').match(/curar (\d+) mes/);
  $('#lReposo').value = m ? (m[0].includes('mes') ? 30 : +m[1]) : ({ acido: 7, aceite: 3, nevera: 2, seco: 1 }[r.tipo]);
}
function renderProd() {
  if (!$('#lReceta').options.length) {
    $('#lReceta').innerHTML = RECETAS.map(r => `<option value="${r.id}">${tituloR(r)}</option>`).join('');
    $('#lReceta').onchange = sugiereReposo; sugiereReposo();
  }
  if (!$('#lFecha').value) $('#lFecha').value = hoyBog();
  const hoy = hoyBog(), lotes = store.get('cv_lotes', []);
  $('#lotes').innerHTML = lotes.length ? lotes.slice().reverse().map(l => {
    const e = estadoLote(l, hoy), r = RECETAS.find(x => x.id === l.rid) || RECETAS[0];
    const pct = Math.min(100, Math.max(4, (diffDays(l.fecha, hoy) / Math.max(1, +l.reposo)) * 100));
    const lab = { listo: t('listo'), reposo: `${t('enReposo')} · ${t('faltan')} ${diffDays(hoy, e.listo)} ${t('dias')}`, vence: t('venceProx'), vencido: t('vencido') }[e.st];
    return `<div class="lote"><div class="lim" style="background-image:url(${img(r)})"></div>
      <div><h4>${l.nombre}</h4><p class="mini">${fCorta(l.fecha)} · ${l.tam} · ${e.q} ${t('quedanF')} ${t('de')} ${l.frascos} · ${t('listoEl')} ${fCorta(e.listo)}${e.vence ? ` · ${t('venceEl')} ${fCorta(e.vence)}` : ''}</p>
      <div class="bar"><i style="width:${e.st === 'reposo' ? pct : 100}%"></i></div></div>
      <div class="acc"><span class="tag t-${e.st}">${lab}</span>${e.q > 0 ? `<button class="btn sol small" data-vl="${l.id}">${t('vender1')}</button>` : ''}<button class="x" data-dl="${l.id}">${t('borrar')}</button></div></div>`;
  }).join('') : `<p class="empty">${t('sinLotes')}</p>`;
  $$('[data-dl]').forEach(b => b.onclick = () => { if (!confirmar()) return; store.set('cv_lotes', store.get('cv_lotes', []).filter(l => l.id !== +b.dataset.dl)); renderProd(); });
  $$('[data-vl]').forEach(b => b.onclick = () => { tabProd('ventas'); $('#vLote').value = b.dataset.vl; precioLote(); });
  // ventas
  const disp = lotes.filter(l => estadoLote(l, hoy).q > 0);
  $('#vLote').innerHTML = disp.map(l => `<option value="${l.id}">${l.nombre} (${estadoLote(l, hoy).q})</option>`).join('');
  $('#vLote').onchange = precioLote; precioLote();
  const ventas = store.get('cv_ventas', []);
  const tot = ventas.reduce((s, v) => s + v.cant * v.precio, 0), gan = ventas.reduce((s, v) => s + v.cant * (v.precio - (v.costo || 0)), 0), u = ventas.reduce((s, v) => s + +v.cant, 0);
  $('#resVentas').innerHTML = `<div class="stats" style="margin:0"><div class="stat"><b>${u}</b><span>${t('unid')}</span></div><div class="stat"><b>${money(tot)}</b><span>${t('total')}</span></div><div class="stat"><b>${money(gan)}</b><span>${t('ganancia')}</span></div><div class="stat"><b>${ventas.length}</b><span>${t('tVentas')}</span></div></div>`;
  $('#ventas').innerHTML = ventas.length ? `<div class="card"><table class="tabla"><tr><th>${t('fecha')}</th><th>${t('lote')}</th><th>${t('cant')}</th><th>${t('total')}</th></tr>${ventas.slice().reverse().map(v => `<tr><td>${fCorta(v.fecha)}</td><td>${v.nombre}${v.cliente ? `<br><small class="mini">${v.cliente}</small>` : ''}</td><td>${v.cant}</td><td>${money(v.cant * v.precio)}</td></tr>`).join('')}</table></div>` : `<p class="empty">${t('sinVentas')}</p>`;
  renderPlan();
}
const confirmar = () => window.confirm(LANG === 'en' ? 'Delete this batch?' : '¿Borrar este lote?');
function precioLote() { const l = store.get('cv_lotes', []).find(x => x.id === +$('#vLote').value); if (l) $('#vPrecio').value = l.precio || ''; }
function tabProd(k) { $$('#prodTabs button').forEach(b => b.classList.toggle('on', b.dataset.pt === k)); ['lotes', 'ventas', 'plan'].forEach(x => $('#pt-' + x).hidden = x !== k); }
$$('#prodTabs button').forEach(b => b.onclick = () => tabProd(b.dataset.pt));
$('#fLote').onsubmit = e => {
  e.preventDefault();
  const r = RECETAS.find(x => x.id === +$('#lReceta').value), fecha = $('#lFecha').value || hoyBog(), rep = +$('#lReposo').value || 0;
  const d = durDias(r.c);
  const l = { id: Date.now(), rid: r.id, nombre: r.t, fecha, frascos: +$('#lFrascos').value || 1, reposo: rep, tam: $('#lTam').value, costo: +$('#lCosto').value || 0, precio: +$('#lPrecio').value || 0, vendidos: 0, vence: d ? addDays(fecha, d) : '' };
  store.set('cv_lotes', [...store.get('cv_lotes', []), l]); toast(t('loteOk')); renderProd();
};
$('#fVenta').onsubmit = e => {
  e.preventDefault();
  const lotes = store.get('cv_lotes', []), l = lotes.find(x => x.id === +$('#vLote').value); if (!l) return;
  const q = Math.min(+$('#vCant').value || 1, l.frascos - (l.vendidos || 0)); l.vendidos = (l.vendidos || 0) + q;
  store.set('cv_lotes', lotes);
  store.set('cv_ventas', [...store.get('cv_ventas', []), { fecha: hoyBog(), lid: l.id, nombre: l.nombre, cant: q, precio: +$('#vPrecio').value || l.precio || 0, costo: l.costo || 0, cliente: $('#vCliente').value.trim() }]);
  $('#vCliente').value = ''; toast(t('ventaOk')); renderProd();
};
function renderPlan() {
  const hoy = hoyBog(), sem = Math.floor(diffDays('2026-01-05', hoy) / 7);
  const cats = ['enc', 'chu', 'ace', 'aji', 'lux', 'con'];
  const elige = (c, k) => { const l = RECETAS.filter(r => r.cat === c && r.tipo !== 'nevera'); return l[(sem * 3 + k) % l.length]; };
  const sab = [elige(cats[sem % 6], 0), elige(cats[(sem + 1) % 6], 1), elige(cats[(sem + 2) % 6], 2), elige('aji', sem)];
  const dias = LANG === 'en' ? [
    ['Monday', 'Plan: pick these 4 flavors and write the shopping list. Buy at the market late in the day, when prices drop.'],
    ['Tuesday', 'Batch production: wash, cut, blanch and fill every jar in one go.'],
    ['Wednesday', 'Water bath, cool down without moving the jars and label them.'],
    ['Thursday', 'Quality control: check the seal of every lid, the labels and your stock.'],
    ['Friday', 'Sell: post on WhatsApp statuses and Instagram the jar in real use.'],
    ['Saturday', 'Deliveries, fairs and tastings. Whoever tastes, buys.'],
    ['Sunday', 'Rest. Look at what sold best and plan the next batch.']] : [
    ['Lunes', 'Planear: estos 4 sabores y la lista de compras. Compra en la plaza al final del día, cuando bajan los precios.'],
    ['Martes', 'Producción por lote: lavar, cortar, blanquear y llenar todos los frascos de una vez.'],
    ['Miércoles', 'Baño María, enfriar sin mover los frascos y etiquetar.'],
    ['Jueves', 'Control de calidad: revisar el vacío de cada tapa, etiquetas e inventario.'],
    ['Viernes', 'Vender: publica en estados de WhatsApp e Instagram el frasco en uso real.'],
    ['Sábado', 'Entregas, ferias y degustaciones. Quien prueba, compra.'],
    ['Domingo', 'Descanso. Mira qué se vendió más y planea el siguiente lote.']];
  $('#plan').innerHTML = `<h3>${LANG === 'en' ? 'This week\'s flavors' : 'Sabores de esta semana'}</h3>
    <div class="lista" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr));margin-bottom:12px">${sab.map(r => `<button class="rc" data-r="${r.id}"><div class="im" style="background-image:url(${img(r)});height:100px"></div><div class="bd"><h4 style="font-size:.92rem">${tituloR(r)}</h4></div></button>`).join('')}</div>
    ${dias.map(([d, x]) => `<div class="plan-d"><b>${d}</b><span>${x}</span></div>`).join('')}`;
  $$('#plan .rc').forEach(b => b.onclick = () => abrir(+b.dataset.r));
}

/* ---------- PRECIOS ---------- */
function calc() {
  const v = id => +$('#' + id).value || 0;
  const fr = Math.max(1, v('cFrascos'));
  const ing = v('cIng') / (1 - Math.min(90, v('cMerma')) / 100) / fr;
  const emp = v('cEmp'), gas = ing * v('cGas') / 100, mo = v('cHoras') * v('cHora') / fr;
  const base = ing + emp + gas + mo, seg = base * v('cSeg') / 100, costo = base + seg;
  const p = m => Math.ceil(costo * (1 + m) / 100) * 100;
  $('#cRes').innerHTML = `<h3>${t('costoTot')}</h3><div class="big">${money(costo)}</div><p class="mini" style="color:#dfe6d6">${$('#cNombre').value}</p>
    <table><tr><td>${t('ingF')}</td><td>${money(ing)}</td></tr><tr><td>${t('empF')}</td><td>${money(emp)}</td></tr><tr><td>${t('gasF')}</td><td>${money(gas)}</td></tr><tr><td>${t('moF')}</td><td>${money(mo)}</td></tr><tr><td>${t('segF')}</td><td>${money(seg)}</td></tr></table>
    <div class="precios3"><div><b>${money(p(1))}</b><small>${t('m100')}<br>${t('ferias')}</small></div><div class="rec"><b>${money(p(1.5))}</b><small>${t('m150')}<br>${t('rec')}</small></div><div><b>${money(p(2))}</b><small>${t('m200')}<br>${t('gourmet')}</small></div></div>
    <p style="margin-top:12px">${t('loteVal')} <b>${money((p(1.5) - costo) * fr)}</b>.</p>
    <button class="btn sol small" style="margin-top:10px" id="cUsar">${t('guardarCalc')}</button>`;
  $('#cMini').textContent = `${t('costo')} ${money(costo)} · 150 % ${money(p(1.5))}`;
  $('#cUsar').onclick = () => { go('prod'); $('#lCosto').value = Math.round(costo); $('#lPrecio').value = p(1.5); $('#lFrascos').value = fr; const r = RECETAS.find(x => x.t === $('#cNombre').value); if (r) { $('#lReceta').value = r.id; sugiereReposo(); } };
}
$('#fCalc').addEventListener('input', calc);
function tablaMargen() {
  const cs = [6000, 7000, 8000, 9000, 10000, 12000, 15000];
  $('#tablaMargen').innerHTML = `<h3>${t('tablaT')}</h3><table class="tabla"><tr><th>${t('costo')}</th><th>100 %</th><th>150 %</th><th>200 %</th></tr>${cs.map(c => `<tr><td>${money(c)}</td><td>${money(c * 2)}</td><td><b>${money(c * 2.5)}</b></td><td>${money(c * 3)}</td></tr>`).join('')}</table>
  <p class="nota" style="margin-top:10px">${LANG === 'en' ? 'Always check similar products in your area, but never charge less than your cost plus the minimum markup.' : 'Mira siempre lo que cobran por productos parecidos en tu zona, pero nunca cobres menos que tu costo más la ganancia mínima.'}</p>`;
  const ideas = LANG === 'en' ? [
    ['Season rule', 'Tomato, onion and cucumber can triple in price off-season. Buy in bulk when they are cheap and cost by clean weight: if 1 kg leaves 800 g usable, your real price per kg goes up.'],
    ['Use everything', 'Trimmings and ends become relishes. Almost-free inputs, almost-pure profit.'],
    ['Small jar kits', 'Three 100 g jars can sell for the price of two 300 g jars, with the same product.'],
    ['Preserve club', 'A monthly subscription gives predictable income and lets you buy in bigger quantities.'],
    ['New lids, always', 'Reuse jars, never metal lids: the vacuum depends on them.'],
    ['Count your time', 'Forgetting your own labor is the classic mistake that turns a business into unpaid work.']] : [
    ['La regla de la temporada', 'El tomate, la cebolla y el pepino pueden triplicar su precio fuera de cosecha. Compra por volumen cuando están baratos y calcula por peso limpio: si de 1 kg quedan 800 g útiles, tu costo real por kilo sube.'],
    ['Aprovecha todo', 'Las puntas y los recortes se vuelven relish. Insumo casi gratis, ganancia casi pura.'],
    ['Kits de frasco pequeño', 'Tres frascos de 100 g se pueden vender al precio de dos de 300 g, con el mismo producto.'],
    ['Club de conservas', 'Una suscripción mensual da ingresos fijos y te deja comprar en más cantidad.'],
    ['Tapa nueva siempre', 'El frasco se reutiliza, la tapa metálica no: de ella depende el vacío.'],
    ['Cobra tu tiempo', 'Olvidar tu propia mano de obra es el error clásico que vuelve el negocio trabajo sin pago.']];
  $('#ideasGanancia').innerHTML = ideas.map(([b, p]) => `<div><b>${b}</b><p class="mini" style="color:var(--tinta);margin-top:4px">${p}</p></div>`).join('');
}

/* ---------- SEGURIDAD ---------- */
function renderSeguro() {
  const es = LANG === 'es';
  const L = es ? {
    intro: 'Muchas conservas llevan vegetales poco ácidos. Dentro de un frasco cerrado, húmedo y sin aire puede crecer la bacteria del botulismo, que no cambia el sabor ni el olor. Por eso la seguridad no se negocia: acidez, sal, calor y vacío.',
    c: [['pH < 4,6', 'La acidez es la barrera. El vinagre la sube; si usas tiras de pH, mide antes de envasar.'], ['Vinagre 5 %', 'Revisa la etiqueta: mínimo 5 % de acidez acética. Proporción mínima 1 parte de vinagre por 1 de agua; más vinagre, más seguro.'], ['Sal sin yodo', 'Sal gruesa o refinada sin yodo: el yodo oscurece los vegetales y estorba la fermentación.'], ['Aceite ≠ protección', 'Lo que va en aceite (ajo, hierbas, quesos, carnes) se guarda en nevera. Ingredientes secos y siempre cubiertos.']],
    bmT: 'Baño María paso a paso', bm: ['Esteriliza frascos y usa tapas nuevas. Llena dejando 1,5 cm libres arriba y limpia el borde.', 'Cierra y mete los frascos en la olla con agua que los tape 2 cm por encima.', 'Cuenta el tiempo desde que hierve: 15 minutos para la mayoría de encurtidos.', 'En Bogotá, Medellín, Tunja y cualquier sitio sobre 300 m, súmale 5 minutos. En Caucasia (≈150 m) no hace falta.', 'Saca con pinzas y deja enfriar 12 horas sin mover. Escucharás el "pop" del vacío.'],
    timerT: 'Cronómetro del baño María', vacT: 'Prueba del vacío', vac: 'A las 12 horas presiona el centro de la tapa: si no se hunde ni hace clic, quedó sellado. Si se mueve, ese frasco va a la nevera y se consume en máximo 5 días.',
    durT: 'Cuánto dura', dur: 'Bien esterilizadas, hasta 1 año en lugar fresco, seco y oscuro. Abiertas, nevera y máximo 2 semanas (o lo que diga la receta).',
    fueraT: 'Se bota sin pensarlo', fuera: ['Tapa inflada o abombada', 'Olor extraño o a fermento cuando no debería', 'Líquido turbio, espuma o burbujas que suben', 'Moho, aunque sea poquito', 'Frasco que pierde líquido'],
    chkT: 'Lista antes de envasar', chk: ['Manos, tablas y cuchillos lavados; tabla aparte para crudo y cocido', 'Vegetales lavados y sin partes dañadas', 'Frascos sin despicaduras y esterilizados', 'Tapas metálicas nuevas', 'Vinagre de 5 % y proporción mínima 1:1', 'Especias enteras, no en polvo, para que no se enturbie', 'Etiqueta con nombre, fecha de producción y "consumir antes de"'],
    equipoT: 'Equipo básico', equipo: 'Ollas de acero inoxidable o esmaltadas, dos tablas de cortar, cuchillos, pelador, cucharas de madera o silicona, embudo de boca ancha, pinzas para frascos, termómetro de cocina y frascos de vidrio con tapa.'
  } : {
    intro: 'Many preserves use low-acid vegetables. Inside a closed, moist, airless jar the botulism bacteria can grow without changing taste or smell. That is why safety is not negotiable: acidity, salt, heat and vacuum.',
    c: [['pH < 4.6', 'Acidity is the barrier. Vinegar lowers pH; if you use pH strips, test before jarring.'], ['5 % vinegar', 'Check the label: at least 5 % acetic acidity. Minimum ratio 1 part vinegar to 1 part water; more vinegar is safer.'], ['Non-iodized salt', 'Coarse or refined salt without iodine: iodine darkens vegetables and disturbs fermentation.'], ['Oil ≠ protection', 'Anything in oil (garlic, herbs, cheese, meats) lives in the fridge. Dry ingredients, always covered.']],
    bmT: 'Water bath step by step', bm: ['Sterilize jars and use new lids. Fill leaving 1.5 cm headspace and wipe the rim.', 'Close and place the jars in a pot with water 2 cm above the lids.', 'Start timing once it boils: 15 minutes for most pickles.', 'Above 300 m (Bogotá, Medellín, Tunja) add 5 minutes. In Caucasia (≈150 m) there is no need.', 'Lift with tongs and let cool for 12 hours without moving. You will hear the vacuum "pop".'],
    timerT: 'Water bath timer', vacT: 'Seal test', vac: 'After 12 hours press the center of the lid: if it does not move or click, it is sealed. If it moves, refrigerate that jar and eat it within 5 days.',
    durT: 'Shelf life', dur: 'Properly processed, up to 1 year in a cool, dry, dark place. Once open, fridge and up to 2 weeks (or what the recipe says).',
    fueraT: 'Throw it away, no doubts', fuera: ['Bulging or domed lid', 'Strange or fermented smell when it should not be', 'Cloudy liquid, foam or rising bubbles', 'Any mold at all', 'Leaking jar'],
    chkT: 'Checklist before jarring', chk: ['Hands, boards and knives washed; separate board for raw and cooked', 'Vegetables washed with damaged parts removed', 'Jars sterilized and with no chips', 'New metal lids', '5 % vinegar and minimum 1:1 ratio', 'Whole spices, not ground, to keep the brine clear', 'Label with name, production date and "best before"'],
    equipoT: 'Basic equipment', equipo: 'Stainless or enamel pots, two cutting boards, knives, peeler, wooden or silicone spoons, wide-mouth funnel, jar tongs, kitchen thermometer and glass jars with lids.'
  };
  const chkS = store.get('cv_chk', []);
  $('#seguro').innerHTML = `<p class="lead" style="font-size:1.05rem">${L.intro}</p>
    <div class="guia">${L.c.map(([b, p]) => `<div class="card"><div class="big-n">${b}</div><p style="margin-top:6px">${p}</p></div>`).join('')}</div>
    <h3 class="sec">${L.bmT}</h3>
    <div class="fotos-row"><img src="img/est-frascos.jpg" alt="" loading="lazy"><img src="img/est-tarros.jpg" alt="" loading="lazy"><img src="img/est-cierre.jpg" alt="" loading="lazy"></div>
    <div class="pasosbm">${L.bm.map(p => `<div>${p}</div>`).join('')}</div>
    <div class="card" style="margin-top:14px"><h3>${L.timerT}</h3><div class="timer"><span class="t" id="tm">15:00</span>
      <button class="btn sol small" id="tGo">${es ? 'Iniciar' : 'Start'}</button><button class="btn line small" id="tAlt">+5 min (${es ? 'altura' : 'altitude'})</button><button class="btn line small" id="tRst">${es ? 'Reiniciar' : 'Reset'}</button></div></div>
    <div class="guia"><div class="card"><h3>${L.vacT}</h3><p>${L.vac}</p></div><div class="card"><h3>${L.durT}</h3><p>${L.dur}</p></div>
      <div class="card" style="border-left:5px solid var(--terra)"><h3>${L.fueraT}</h3><ul style="margin-left:18px">${L.fuera.map(x => `<li>${x}</li>`).join('')}</ul></div></div>
    <div class="card"><h3>${L.chkT}</h3><ul class="check">${L.chk.map((x, i) => `<li><label><input type="checkbox" data-c="${i}" ${chkS.includes(i) ? 'checked' : ''}><span>${x}</span></label></li>`).join('')}</ul></div>
    <div class="card"><h3>${L.equipoT}</h3><p>${L.equipo}</p></div>`;
  $$('[data-c]').forEach(c => c.onchange = () => store.set('cv_chk', $$('[data-c]').filter(x => x.checked).map(x => +x.dataset.c)));
  let seg = 900, h = null;
  const pinta = () => $('#tm').textContent = String(Math.floor(seg / 60)).padStart(2, '0') + ':' + String(seg % 60).padStart(2, '0');
  $('#tGo').onclick = () => { if (h) { clearInterval(h); h = null; $('#tGo').textContent = es ? 'Seguir' : 'Resume'; return; }
    $('#tGo').textContent = es ? 'Pausar' : 'Pause';
    h = setInterval(() => { seg--; pinta(); if (seg <= 0) { clearInterval(h); h = null; navigator.vibrate?.([300, 150, 300]); toast(es ? 'Listo: saca los frascos' : 'Done: lift the jars'); } }, 1000); };
  $('#tAlt').onclick = () => { seg += 300; pinta(); };
  $('#tRst').onclick = () => { clearInterval(h); h = null; seg = 900; pinta(); $('#tGo').textContent = es ? 'Iniciar' : 'Start'; };
}

/* ---------- VENDER ---------- */
function renderCatalogo() {
  const hoy = hoyBog(), lotes = store.get('cv_lotes', []).filter(l => { const e = estadoLote(l, hoy); return e.q > 0 && e.st !== 'vencido'; });
  const base = lotes.length ? lotes.map(l => ({ k: 'l' + l.id, n: l.nombre, p: l.precio, tam: l.tam }))
    : RECETAS.filter(r => [1, 2, 33, 51, 81, 94].includes(r.id)).map(r => ({ k: 'r' + r.id, n: r.t, p: 0, tam: '300 g' }));
  const sel = store.get('cv_catsel', base.map(b => b.k));
  $('#catSel').innerHTML = `<p class="mini">${t('elige')}</p><div class="catsel">${base.map(b => `<label><input type="checkbox" value="${b.k}" ${sel.includes(b.k) ? 'checked' : ''}>${b.n}</label>`).join('')}</div>`;
  const arma = () => {
    const ks = $$('#catSel input').filter(x => x.checked).map(x => x.value); store.set('cv_catsel', ks);
    const it = base.filter(b => ks.includes(b.k));
    $('#catTxt').value = (LANG === 'en' ? 'CONSERVAS VIBRAS · artisan preserves\nMade in Caucasia, no artificial preservatives\n\n' : 'CONSERVAS VIBRAS · conservas artesanales\nHechas en Caucasia, sin conservantes químicos\n\n') +
      it.map(b => `- ${b.n} (${b.tam})${b.p ? ' ' + money(b.p) : ''}`).join('\n') +
      (LANG === 'en' ? '\n\nSealed jar: you will hear the "pop" when opening.\nOrders: 311 770 0431\nhttps://conservas-vibras.netlify.app' : '\n\nFrasco sellado al vacío: al abrir suena el "pop".\nPedidos: 311 770 0431\nhttps://conservas-vibras.netlify.app');
  };
  $$('#catSel input').forEach(c => c.onchange = arma); arma();
  renderVender();
}
$('#btnWa').onclick = () => window.open('https://wa.me/?text=' + encodeURIComponent($('#catTxt').value), '_blank');
$('#btnCopy').onclick = () => { navigator.clipboard?.writeText($('#catTxt').value); toast(t('copiado')); };
function renderVender() {
  const es = LANG === 'es';
  const sec = es ? [
    ['La presentación vende primero', 'En vidrio transparente el cliente decide con los ojos. Zanahorias paradas en fila, ruedas del mismo tamaño, especias enteras visibles y capas de colores. Etiqueta limpia con una sugerencia de uso, y un acabado de cabuya, papel kraft o sello termoencogible que diga "hecho a mano".', 'enc-zanahoria'],
    ['Canales que funcionan', 'Instagram con fotos del producto en uso (la cebolla sobre un taco, la berenjena sobre una tostada). WhatsApp Business con catálogo y estados mostrando el día de producción: el vapor, el aceite brillando, el "pop". Alianzas con carnicerías (kit para asado) y panaderías de masa madre (antipastos). Publica al menos 4 veces por semana: producto, proceso, receta y testimonio.', 'ven-estante'],
    ['Venta cruzada y maridaje', 'Pon en la etiqueta o en una tarjeta con qué va: "Chutney de mango con queso brie o lomo de cerdo". En ferias da a probar sobre pan neutro: quien prueba, compra.', 'chu-pan'],
    ['La confianza también se vende', 'Explica el "pop" del vacío y di en la etiqueta que se conserva solo con acidez, sal y especias, sin conservantes químicos. Quien entiende el proceso paga más.', 'est-cierre']
  ] : [
    ['Presentation sells first', 'In clear glass the customer decides with their eyes. Carrots standing in rows, slices of equal size, whole spices visible and colorful layers. A clean label with a serving idea, plus jute string, kraft paper or a shrink seal that says "handmade".', 'enc-zanahoria'],
    ['Channels that work', 'Instagram with the product in use (onion on a taco, eggplant on toast). WhatsApp Business with a catalog and statuses showing production day: steam, glossy oil, the "pop". Partner with butchers (BBQ kit) and sourdough bakeries (antipasti). Post at least 4 times a week: product, process, recipe and testimonial.', 'ven-estante'],
    ['Cross-selling and pairing', 'Write the pairing on the label or a card: "Mango chutney with brie or pork loin". At fairs, offer a taste on plain bread: whoever tastes, buys.', 'chu-pan'],
    ['Trust is a selling point', 'Explain the vacuum "pop" and state on the label that it keeps only with acidity, salt and spices, no chemical preservatives. Customers who understand the process pay more.', 'est-cierre']
  ];
  const kits = es ? [['Kit para compartir', ['Aceitunas a la naranja', 'Berenjena italiana', 'Pepino clásico'], 'hero-mesa'], ['Kit hamburguesa en casa', ['Relish de maíz', 'Jalapeños en rodajas', 'Relish dulce de pepino'], 'enc-pepinillos'], ['Kit navideño gourmet', ['Chutneys y relish especiales', 'Empaque festivo', 'Tarjeta de maridaje'], 'hero-bandeja'], ['Kit Día del Padre', ['Ajo negro', 'Ajíes artesanales', 'Chimichurri para asado'], 'aji-montana']]
    : [['Sharing kit', ['Orange olives', 'Italian eggplant', 'Classic pickles'], 'hero-mesa'], ['Burger night kit', ['Corn relish', 'Sliced jalapeños', 'Sweet pickle relish'], 'enc-pepinillos'], ['Gourmet Christmas kit', ['Special chutneys and relish', 'Festive wrap', 'Pairing card'], 'hero-bandeja'], ["Father's Day kit", ['Black garlic', 'Artisan chili sauces', 'BBQ chimichurri'], 'aji-montana']];
  $('#vender').innerHTML = sec.map(([h, p, f]) => `<div class="card" style="display:grid;grid-template-columns:140px 1fr;gap:14px;align-items:center"><img src="img/${f}.jpg" alt="" loading="lazy" style="height:140px;width:140px;object-fit:cover;border-radius:14px"><div><h3>${h}</h3><p>${p}</p></div></div>`).join('') +
    `<h3 class="sec">${es ? 'Kits y regalos: ahí está la ganancia' : 'Kits and gifts: that is where the profit is'}</h3><p class="lead">${es ? 'Las fechas especiales pueden ser hasta el 40 % de lo que vende al año un productor organizado. Ten inventario y empaques listos 3 semanas antes.' : 'Special dates can be up to 40 % of a well-organized producer\'s yearly sales. Have stock and packaging ready 3 weeks ahead.'}</p>
    <div class="kits">${kits.map(([h, l, f]) => `<div class="kit"><div class="im" style="background-image:url(img/${f}.jpg)"></div><div class="bd"><h3>${h}</h3><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div></div>`).join('')}</div>`;
  if (innerWidth < 520) $$('#vender .card').forEach(c => { c.style.gridTemplateColumns = '1fr'; const im = c.querySelector('img'); im.style.width = '100%'; im.style.height = '170px'; });
}

/* ---------- arranque ---------- */
function todo() {
  aplicaIdioma(); reloj(); renderHoy(); pintaFiltros(); pintaLista(); calc(); tablaMargen(); renderSeguro();
  if (!$('#v-prod').hidden) { $('#lReceta').innerHTML = ''; renderProd(); }
  if (!$('#v-vender').hidden) renderCatalogo();
  if (!$('#v-det').hidden && detR) pintaDet();
}
$('#btnLang').onclick = () => { LANG = LANG === 'es' ? 'en' : 'es'; localStorage.setItem('cv_lang', LANG); $('#lReceta').innerHTML = ''; todo(); };
$('#btnRefresh').onclick = async () => {
  try { const r = await navigator.serviceWorker?.getRegistration(); await r?.update(); } catch {}
  todo(); toast(t('actualizado') + ' · ' + new Intl.DateTimeFormat('es-CO', { timeZone: TZ, hour: '2-digit', minute: '2-digit' }).format(new Date()));
};
hero(); todo(); setInterval(reloj, 30000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { reloj(); if (vista === 'hoy') renderHoy(); } });
(() => { const h = location.hash.slice(1); if (h.startsWith('r')) abrir(+h.slice(1), false); else if (h) go(h, false); })();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
