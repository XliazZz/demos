// Rioba — código compartido: horario, «La mesa» (¿alcanza? y cuánto pone cada uno), menú del celular.
const WA = '5491133312247';
const RESERVAS = 'https://rioba.meitre.com/';
const IG = 'https://www.instagram.com/rioba.bodegon/';
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const precio = n => '$' + n.toLocaleString('es-AR');
const sinTildes = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
// Una «clave» es plato~variante: «mila-napo~0» = milanesa napolitana gigante.
const variante = clave => {
  const [id, i] = clave.split('~'), it = CARTA.find(x => x.id === id), v = it && it.v[+i];
  return v && {it, v, clave, nombre: it.n + (v[0] ? ` (${v[0].toLowerCase()})` : ''), p: v[1], min: v[2], max: v[3]};
};

// Lunes a jueves y domingo de 12 a 0; viernes y sábado de 12 a 1 (horario de Google).
const HORARIO = ['12 a 0 h', '12 a 0 h', '12 a 0 h', '12 a 0 h', '12 a 1 h', '12 a 1 h', '12 a 0 h']; // lunes primero
console.assert(HORARIO.filter(h => h === '12 a 1 h').length === 2 && HORARIO[4] === '12 a 1 h' && HORARIO[6] === '12 a 0 h', 'horario: viernes y sábado hasta la 1');
const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
function estado(d = new Date()) {
  const dia = d.getDay(), h = d.getHours();
  if (h >= 12) return {abierto: true, txt: `Abierto ahora · hasta ${dia === 5 || dia === 6 ? 'la 1' : 'las 0'} h`};
  if (h < 1 && (dia === 6 || dia === 0)) return {abierto: true, txt: 'Abierto ahora · hasta la 1 h'}; // sigue el viernes o el sábado
  return {abierto: false, txt: 'Cerrado · abre hoy a las 12 h'};
}
const _d = (dia, h, m = 0) => new Date(2026, 11, 6 + dia, h, m); // 06/12/2026 es domingo
console.assert(!estado(_d(1, 11, 59)).abierto && estado(_d(1, 12)).abierto && estado(_d(1, 23, 59)).abierto && !estado(_d(1, 0, 30)).abierto, 'estado lunes');
console.assert(estado(_d(6, 0, 30)).abierto && !estado(_d(6, 1)).abierto && estado(_d(7, 0, 30)).abierto && estado(_d(5, 20)).txt.includes('la 1'), 'estado finde');

// ¿Los principales alcanzan para todos? Solo cuenta los platos con porción en la carta.
function alcanza(min, max, n) {
  const para = min === max ? `${min}` : `${min} a ${max}`;
  if (!max) return {nivel: 'nada', txt: 'Todavía no sumaste platos principales.'};
  if (max < n) return {nivel: 'falta', txt: `Los principales son para ${para} y ustedes son ${n}. Sumá otro plato.`};
  if (min > n + 1) return {nivel: 'sobra', txt: `Alcanza y sobra: los principales son para ${para} y ustedes son ${n}.`};
  return {nivel: 'justo', txt: `Alcanza: los principales son para ${para} y ustedes son ${n}.`};
}
console.assert(alcanza(0, 0, 4).nivel === 'nada' && alcanza(3, 4, 6).nivel === 'falta' && alcanza(3, 4, 4).nivel === 'justo' && alcanza(3, 4, 3).nivel === 'justo' && alcanza(6, 8, 4).nivel === 'sobra' && alcanza(5, 5, 4).nivel === 'justo', 'alcanza');

// ---- La mesa: se guarda en el navegador para que no se pierda al cambiar de página.
const Mesa = {
  clave: 'rioba-mesa',
  leer() { try { const m = JSON.parse(localStorage.getItem(this.clave)); if (m && m.items) return m; } catch {} return {items: {}, personas: 4}; },
  guardar(m) { localStorage.setItem(this.clave, JSON.stringify(m)); document.dispatchEvent(new Event('mesa')); },
  sumar(k, n = 1) { const m = this.leer(); m.items[k] = (m.items[k] || 0) + n; if (m.items[k] <= 0) delete m.items[k]; this.guardar(m); },
  personas(n) { const m = this.leer(); m.personas = Math.max(1, Math.min(30, n)); this.guardar(m); },
  vaciar() { const m = this.leer(); m.items = {}; this.guardar(m); },
  lineas() { return Object.entries(this.leer().items).map(([k, n]) => ({...variante(k), n})).filter(l => l.it); },
  total() { return this.lineas().reduce((s, l) => s + l.p * l.n, 0); },
  unidades() { return this.lineas().reduce((s, l) => s + l.n, 0); },
  comen() { return this.lineas().reduce(([a, b], l) => l.max ? [a + l.min * l.n, b + l.max * l.n] : [a, b], [0, 0]); },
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
  return 'Armé la mesa para ir a Rioba:\n' + Mesa.lineas().map(l => `• ${l.n} × ${l.nombre} (${precio(l.p * l.n)})`).join('\n') +
    `\n\nTotal: ${precio(t)}` + (m.personas > 1 ? `\nSomos ${m.personas}: ${precio(Math.ceil(t / m.personas))} cada uno` : '') +
    `\n\n¿Vamos? Se reserva acá: ${RESERVAS}`;
}
function pintarMesa() {
  const ls = Mesa.lineas(), m = Mesa.leer(), t = Mesa.total(), u = Mesa.unidades();
  $$('.badge-mesa').forEach(b => { b.textContent = u; b.hidden = !u; });
  $('#mesa-lista').innerHTML = ls.length ? ls.map(l => `
    <div class="linea">
      <div><b>${esc(l.it.n)}</b><span>${l.v[0] ? esc(l.v[0]) + ' · ' : ''}${precio(l.p)}</span></div>
      <div class="paso" role="group" aria-label="Cantidad de ${esc(l.nombre)}"><button type="button" data-mesa="${l.clave}" data-d="-1" aria-label="Uno menos">−</button><output>${l.n}</output><button type="button" data-mesa="${l.clave}" data-d="1" aria-label="Uno más">+</button></div>
      <b class="sub">${precio(l.p * l.n)}</b>
    </div>`).join('') :
    `<div class="vacia"><b>La mesa está vacía</b><p>Sumá platos desde la carta con el botón +. Te decimos si alcanza para todos y cuánto pone cada uno.</p><a class="btn amarillo" href="carta.html">Ver la carta</a></div>`;
  $('#mesa-pie').hidden = !ls.length;
  if (!ls.length) return;
  const [a, b] = Mesa.comen(), al = alcanza(a, b, m.personas);
  $('#mesa-pie').innerHTML = `
    <div class="fila-t somos"><span>Somos</span><div class="paso" role="group" aria-label="Cantidad de personas"><button type="button" data-personas="-1" aria-label="Una persona menos">−</button><output>${m.personas}</output><button type="button" data-personas="1" aria-label="Una persona más">+</button></div></div>
    <p class="alcanza ${al.nivel}" role="status">${al.txt}</p>
    <div class="fila-t"><span>Total estimado</span><b>${precio(t)}</b></div>
    <div class="fila-t cada"><span>Cada uno pone</span><b>${precio(Math.ceil(t / m.personas))}</b></div>
    <a class="btn rojo ancho" href="https://wa.me/?text=${encodeURIComponent(textoMesa())}" target="_blank" rel="noopener">Mandárselo al grupo por WhatsApp</a>
    <button class="btn linea-btn ancho" type="button" data-vaciar>Vaciar la mesa</button>
    <p class="nota">Cuenta estimada con los precios de la carta. El cubierto no se cobra. El pedido se hace en el bodegón.</p>`;
}

document.addEventListener('click', e => {
  const s = e.target.closest('[data-sumar]');
  if (s) { Mesa.sumar(s.dataset.sumar, 1); aviso(`Sumaste ${variante(s.dataset.sumar).nombre} a la mesa`); return; }
  const b = e.target.closest('[data-mesa]'); if (b) { Mesa.sumar(b.dataset.mesa, +b.dataset.d); return; }
  const p = e.target.closest('[data-personas]'); if (p) { Mesa.personas(Mesa.leer().personas + +p.dataset.personas); return; }
  if (e.target.closest('[data-vaciar]')) { Mesa.vaciar(); return; }
  if (e.target.closest('[data-abrir-mesa]')) { abrirMesa(); return; }
  if (e.target.closest('#mesa .cerrar') || e.target.id === 'velo') cerrarMesa();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#mesa').classList.contains('on')) cerrarMesa(); });
document.addEventListener('mesa', pintarMesa);

// Carta y bebidas usan el mismo dibujo: un plato con sus variantes, cada una con su +.
function platoHTML(i, enMesa = Mesa.leer().items) {
  const fila = (v, k) => `<span class="var">${esc(v[0])}</span><span class="pr">${precio(v[1])}</span>
    <button class="mas" type="button" data-sumar="${i.id}~${k}" ${enMesa[`${i.id}~${k}`] ? `data-n="${enMesa[`${i.id}~${k}`]}"` : ''} aria-label="Sumar ${esc(i.n)}${v[0] ? ' ' + esc(v[0].toLowerCase()) : ''} a la mesa">+</button>`;
  return `<div class="plato"><h3>${esc(i.n)}</h3>${i.d ? `<p class="desc">${esc(i.d)}</p>` : ''}
    <div class="vars">${i.v.map((v, k) => `<div class="v">${fila(v, k)}</div>`).join('')}</div></div>`;
}

document.addEventListener('DOMContentLoaded', () => {
  const st = estado();
  $$('[data-estado]').forEach(el => { el.textContent = st.txt; el.classList.toggle('abierto', st.abierto); });
  const h = $('.hamb'), menu = $('#menu');
  h.addEventListener('click', () => { const on = menu.classList.toggle('on'); h.setAttribute('aria-expanded', on); });
  pintarMesa();
});

// Carta (comida) y Vermú y vinos (bebidas): índice, buscador y secciones.
function montarCarta(pag) {
  const q = $('#q'), cats = CATS.filter(c => c.pag === pag);
  function pintar() {
    const t = sinTildes(q.value.trim());
    const ok = i => !t || sinTildes([i.n, i.d, ...i.v.map(v => v[0]), CATS.find(c => c.id === i.cat).nombre].join(' ')).includes(t);
    const enMesa = Mesa.leer().items;
    let total = 0;
    $('#secciones').innerHTML = cats.map(c => {
      const its = CARTA.filter(i => i.cat === c.id && ok(i)); total += its.length;
      if (!its.length) return '';
      return `<section class="cat-sec" id="${c.id}" aria-labelledby="h-${c.id}">
        <div class="cat-cab">${c.foto ? `<img src="${c.foto}" alt="" loading="lazy">` : ''}<div><h2 id="h-${c.id}">${esc(c.nombre)}</h2>${c.nota ? `<p>${esc(c.nota)}</p>` : ''}</div></div>
        <div class="platos">${its.map(i => platoHTML(i, enMesa)).join('')}</div></section>`;
    }).join('') || `<div class="sin-res"><b>No encontramos «${esc(q.value)}» en la carta.</b><br>Probá con otra palabra o <a href="${wa('¡Hola Rioba! Quería consultar si tienen ' + q.value)}" target="_blank" rel="noopener">preguntanos por WhatsApp</a>.</div>`;
    $('#cuenta').textContent = t ? `${total} ${total === 1 ? 'resultado' : 'resultados'}` : '';
    const vis = cats.filter(c => $('#' + c.id));
    $('#indice').innerHTML = vis.map(c => `<a href="#${c.id}" data-c="${c.id}">${esc(c.nombre)}</a>`).join('');
    $('#chips').innerHTML = $('#indice').innerHTML;
    marcar();
  }
  // marca en el índice la sección que se está viendo
  function marcar() {
    const secs = $$('.cat-sec'); let act = secs[0];
    for (const s of secs) if (s.getBoundingClientRect().top < 220) act = s;
    $$('[data-c]').forEach(a => a.setAttribute('aria-current', !!act && a.dataset.c === act.id));
    const chip = $(`#chips [data-c="${act && act.id}"]`);
    if (chip) { const ch = $('#chips'); ch.scrollLeft = chip.offsetLeft - ch.clientWidth / 2 + chip.clientWidth / 2; }
  }
  addEventListener('scroll', () => { cancelAnimationFrame(marcar.r); marcar.r = requestAnimationFrame(marcar); }, {passive: true});
  q.addEventListener('input', pintar);
  // solo actualiza los contadores de los +, así no se pierde el foco ni el scroll
  document.addEventListener('mesa', () => { const m = Mesa.leer().items; $$('.mas').forEach(b => { const n = m[b.dataset.sumar]; if (n) b.dataset.n = n; else delete b.dataset.n; }); });
  pintar();
  if (location.hash && $(location.hash)) $(location.hash).scrollIntoView();
}
