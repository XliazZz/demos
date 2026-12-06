// Molly's — código compartido: horario, "Tu mesa" (cuenta estimada), menú del celular.
const WA = '541130323490';
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const precio = n => '$' + n.toLocaleString('es-AR');
const item = id => CARTA.find(i => i.id === id);
// En la carta los waffles y brunch se llaman solo por el sabor o el nombre («Nutella», «Molly's»): fuera de la carta, aclaramos qué son.
const nombre = it => ({'waffles-dulces': 'Waffle ', 'waffles-salados': 'Waffle ', brunch: 'Brunch '}[it.cat] || '') + it.n;
const sinTildes = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const SUCURSALES = [
  {id: 'riglos', dir: 'Riglos 299', zona: 'Caballito', foto: null},
  {id: 'acoyte', dir: 'Av. Acoyte 500', zona: 'Caballito', foto: 'img/local-acoyte.webp'},
  {id: 'laplata', dir: 'Av. La Plata 502', zona: 'Caballito', foto: null},
  {id: 'cuenca', dir: 'Cuenca 2299', zona: 'CABA', foto: 'img/local-cuenca.webp', nueva: true},
];
const mapa = s => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Molly's " + s.dir + ', Buenos Aires')}`;

// Todos los locales abren de lunes a domingo de 8 a 21.
function estado(d = new Date()) {
  const h = d.getHours() + d.getMinutes() / 60;
  if (h >= 8 && h < 21) return {abierto: true, txt: 'Abierto ahora · hasta las 21 h'};
  return {abierto: false, txt: h < 8 ? 'Cerrado · abre hoy a las 8 h' : 'Cerrado · abre mañana a las 8 h'};
}
// Menú ejecutivo: lunes a viernes de 12 a 16 (no feriados).
function ejecutivo(d = new Date()) {
  const dia = d.getDay(), h = d.getHours();
  if (dia === 0 || dia === 6) return {hoy: false, txt: 'El menú ejecutivo es de lunes a viernes, de 12 a 16 h'};
  if (h < 12) return {hoy: true, txt: 'Hoy hay menú ejecutivo, de 12 a 16 h'};
  if (h < 16) return {hoy: true, ahora: true, txt: 'Menú ejecutivo disponible ahora, hasta las 16 h'};
  return {hoy: false, txt: 'El menú ejecutivo vuelve mañana de 12 a 16 h'};
}
const _d = (dia, h, m = 0) => new Date(2026, 11, 6 + dia, h, m); // 06/12/2026 es domingo
console.assert(estado(_d(1, 7, 59)).abierto === false && estado(_d(1, 8)).abierto && estado(_d(1, 20, 59)).abierto && !estado(_d(1, 21)).abierto, 'estado');
console.assert(!ejecutivo(_d(0, 13)).hoy && ejecutivo(_d(1, 13)).ahora && !ejecutivo(_d(5, 16)).hoy && ejecutivo(_d(5, 11)).hoy && !ejecutivo(_d(6, 13)).hoy, 'ejecutivo');

// ---- Tu mesa: lo guardamos en el navegador para que no se pierda al cambiar de página.
const Mesa = {
  clave: 'mollys-mesa',
  leer() { try { const m = JSON.parse(localStorage.getItem(this.clave)); if (m && m.items) return m; } catch {} return {items: {}, personas: 2}; },
  guardar(m) { localStorage.setItem(this.clave, JSON.stringify(m)); document.dispatchEvent(new Event('mesa')); },
  sumar(id, n = 1) { const m = this.leer(); m.items[id] = (m.items[id] || 0) + n; if (m.items[id] <= 0) delete m.items[id]; this.guardar(m); },
  personas(n) { const m = this.leer(); m.personas = Math.max(1, Math.min(20, n)); this.guardar(m); },
  vaciar() { const m = this.leer(); m.items = {}; this.guardar(m); },
  lineas() { return Object.entries(this.leer().items).map(([id, n]) => ({it: item(id), n})).filter(l => l.it); },
  total() { return this.lineas().reduce((s, l) => s + l.it.p * l.n, 0); },
  unidades() { return this.lineas().reduce((s, l) => s + l.n, 0); },
};
window.addEventListener('storage', e => { if (e.key === Mesa.clave) document.dispatchEvent(new Event('mesa')); });

function aviso(txt) {
  const t = $('#toast'); t.textContent = txt; t.classList.add('on');
  clearTimeout(aviso.t); aviso.t = setTimeout(() => t.classList.remove('on'), 2200);
}
let foco;
function abrirMesa() {
  foco = document.activeElement;
  const m = $('#mesa'); m.inert = false; m.setAttribute('aria-hidden', 'false'); m.classList.add('on'); $('#velo').classList.add('on');
  $('.cerrar', m).focus();
}
function cerrarMesa() {
  const m = $('#mesa'); m.classList.remove('on'); $('#velo').classList.remove('on'); m.setAttribute('aria-hidden', 'true'); m.inert = true;
  if (foco) foco.focus();
}
function textoMesa() {
  const m = Mesa.leer(), t = Mesa.total();
  return "Armé nuestra mesa en Molly's:\n" + Mesa.lineas().map(l => `• ${l.n} × ${nombre(l.it)} (${precio(l.it.p * l.n)})`).join('\n') +
    `\n\nTotal: ${precio(t)}` + (m.personas > 1 ? `\nSomos ${m.personas}: ${precio(Math.ceil(t / m.personas))} cada uno` : '') + '\n\n¿Vamos?';
}
function pintarMesa() {
  const ls = Mesa.lineas(), m = Mesa.leer(), t = Mesa.total(), u = Mesa.unidades();
  $$('.badge-mesa').forEach(b => { b.textContent = u; b.hidden = !u; });
  $('#mesa-lista').innerHTML = ls.length ? ls.map(({it, n}) => `
    <div class="linea">
      <div><b>${esc(nombre(it))}</b><span>${esc(CATS.find(c => c.id === it.cat).nombre)} · ${precio(it.p)}</span></div>
      <div class="paso" role="group" aria-label="Cantidad de ${esc(nombre(it))}"><button type="button" data-mesa="${it.id}" data-d="-1" aria-label="Uno menos">−</button><output>${n}</output><button type="button" data-mesa="${it.id}" data-d="1" aria-label="Uno más">+</button></div>
      <b class="sub">${precio(it.p * n)}</b>
    </div>`).join('') :
    `<div class="vacia"><b>Tu mesa está vacía</b><p>Sumá platos desde la carta con el botón +. Te vamos diciendo cuánto sale y cuánto pone cada uno.</p><a class="btn cobre" href="carta.html">Ver la carta</a></div>`;
  $('#mesa-pie').hidden = !ls.length;
  if (!ls.length) return;
  $('#mesa-pie').innerHTML = `
    <div class="fila-t"><span>Total estimado</span><b>${precio(t)}</b></div>
    <div class="fila-t somos"><span>Somos</span><div class="paso" role="group" aria-label="Cantidad de personas"><button type="button" data-personas="-1" aria-label="Una persona menos">−</button><output>${m.personas}</output><button type="button" data-personas="1" aria-label="Una persona más">+</button></div></div>
    <div class="fila-t cada"><span>Cada uno pone</span><b>${precio(Math.ceil(t / m.personas))}</b></div>
    <a class="btn verde ancho" href="https://wa.me/?text=${encodeURIComponent(textoMesa())}" target="_blank" rel="noopener">Mandárselo a los chicos por WhatsApp</a>
    <button class="btn linea-btn ancho" type="button" data-vaciar>Vaciar la mesa</button>
    <p class="nota">Es una cuenta estimada con los precios de la carta. El pedido lo hacés en el local.</p>`;
}

document.addEventListener('click', e => {
  const s = e.target.closest('[data-sumar]');
  if (s) { const it = item(s.dataset.sumar); Mesa.sumar(it.id, 1); aviso(`Sumaste ${nombre(it)} a tu mesa`); return; }
  const b = e.target.closest('[data-mesa]'); if (b) { Mesa.sumar(b.dataset.mesa, +b.dataset.d); return; }
  const p = e.target.closest('[data-personas]'); if (p) { Mesa.personas(Mesa.leer().personas + +p.dataset.personas); return; }
  if (e.target.closest('[data-vaciar]')) { Mesa.vaciar(); return; }
  if (e.target.closest('[data-abrir-mesa]')) { abrirMesa(); return; }
  if (e.target.closest('#mesa .cerrar') || e.target.id === 'velo') cerrarMesa();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#mesa').classList.contains('on')) cerrarMesa(); });
document.addEventListener('mesa', pintarMesa);

document.addEventListener('DOMContentLoaded', () => {
  const st = estado();
  $$('[data-estado]').forEach(el => { el.textContent = st.txt; el.classList.toggle('abierto', st.abierto); });
  const h = $('.hamb'), menu = $('#menu');
  h.addEventListener('click', () => { const on = menu.classList.toggle('on'); h.setAttribute('aria-expanded', on); });
  pintarMesa();
});
