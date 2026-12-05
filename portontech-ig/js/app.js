// PortonTech: catálogo, pedido (guardado en el navegador) y panel lateral. Compartido por todas las páginas.
const WA = '5491178931605';
const wa = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const CATS = {motores:'Motores', controles:'Controles', repuestos:'Repuestos', servicios:'Servicios'};

// fit: 'contain' para fotos de producto sobre fondo liso; fondo = color detrás.
const PRODUCTOS = [
  {id:'kit-300', cat:'motores', nombre:'Kit motor corredizo 300 kg', tag:'Kit completo', destacado:1,
   corto:'Motor, cremallera y 2 controles para portones de hasta 300 kg.',
   fotos:['img/kit-300.webp','img/ref-instalacion.webp'], fit:'contain', fondo:'#001C4B',
   desc:['El kit para automatizar un portón corredizo de casa. Trae todo lo necesario para que quede andando: el motor con su piñón, la cremallera y dos controles ya grabados.','Si no sabés si tu portón pesa menos de 300 kg, usá el cálculo de «¿Qué motor necesito?» o mandanos medidas y una foto.'],
   incluye:['Motor con piñón','Cremallera metálica','2 controles remotos','Instalación opcional (la hacemos nosotros)'],
   specs:[['Tipo de portón','Corredizo'],['Peso máximo del portón','300 kg'],['Uso','Casa o PH'],['Controles','2 incluidos']]},
  {id:'motor-400', cat:'motores', nombre:'Motor corredizo 400 kg', destacado:1,
   corto:'Más fuerza para portones pesados, de hasta 400 kg.',
   fotos:['img/kit-400.webp','img/ref-porton-motores.webp'], fit:'contain', fondo:'#022D7B',
   desc:['Para portones de hierro o con más superficie, donde el de 300 kg trabajaría al límite. Al tener margen de fuerza, el motor sufre menos y dura más.','Consultá por el kit completo con cremallera y controles.'],
   incluye:['Motor con piñón','Cremallera y controles: consultá el kit completo'],
   specs:[['Tipo de portón','Corredizo'],['Peso máximo del portón','400 kg'],['Uso','Portones pesados de casa o comercio']]},
  {id:'control-4b', cat:'controles', nombre:'Control remoto 4 botones', destacado:1,
   corto:'Control nuevo, grabado en la placa de tu motor.',
   fotos:['img/ref-control-4b.webp','img/trabajo-controles.webp'], fit:'contain', fondo:'#fff',
   desc:['Control de 4 botones: uno abre el portón y los otros quedan libres para otros equipos compatibles.','Te lo dejamos grabado en la placa del motor. Si estás lejos, te explicamos cómo hacerlo por WhatsApp.'],
   incluye:['Control con llavero','Grabado en tu placa (si lo traés o vamos a tu casa)'],
   specs:[['Botones','4'],['Formato','Llavero'],['Grabado','En la placa del motor']]},
  {id:'copia-control', cat:'controles', nombre:'Copia de control remoto',
   corto:'Te copiamos el control que ya tenés.',
   fotos:['img/ref-control-copia.webp','img/trabajo-copiar.webp'],
   desc:['Si el control anda pero necesitás otro, muchas veces no hace falta tocar la placa: lo copiamos desde el que tenés.','Mandanos una foto del control (de frente y de atrás) y te decimos si se puede copiar.'],
   incluye:['Control nuevo con el código de tu control'],
   specs:[['Necesitamos','Tu control original o una foto'],['Tiempo','En el momento, si lo traés']]},
  {id:'cremallera', cat:'repuestos', nombre:'Cremallera metálica (por metro)', unidad:'m', destacado:1,
   corto:'Para reemplazar la plástica o una que se rompió.',
   fotos:['img/cremallera.webp','img/trabajo-cremallera.webp'], fit:'contain', fondo:'#011B4B',
   desc:['La cremallera es la tira dentada que va en el portón y por donde el motor lo arrastra. Las plásticas se gastan o se parten con el sol; la metálica aguanta mucho más.','Se vende por metro: medí el largo del portón y sumá medio metro.'],
   incluye:['Tramos de cremallera metálica','Tornillería para fijarla'],
   specs:[['Material','Acero'],['Se vende','Por metro'],['Reemplaza','Cremallera plástica gastada o rota']]},
  {id:'instalacion', cat:'servicios', nombre:'Instalación de kit corredizo', servicio:1,
   corto:'Vamos a tu casa y dejamos el portón andando.',
   fotos:['img/ref-instalacion.webp','img/ref-porton-motores.webp'],
   desc:['Colocamos el motor, la base, la cremallera y los finales de carrera. Grabamos los controles y te mostramos cómo destrabar el portón si se corta la luz.','Antes de ir, te pedimos medidas y fotos del portón para llevar todo lo necesario.'],
   incluye:['Colocación del motor y la cremallera','Ajuste de finales de carrera','Grabado de controles','Explicación de uso y destrabe manual'],
   specs:[['Zona','Ituzaingó y alrededores (consultá tu localidad)']]},
  {id:'reparacion', cat:'servicios', nombre:'Visita técnica y reparación', servicio:1, destacado:0,
   corto:'Motor sin fuerza, cremallera rota, carcasa dañada o un portón que no hace nada.',
   fotos:['img/trabajo-carcasa.webp','img/trabajo-cremallera.webp'],
   desc:['Revisamos el motor, la placa, la cremallera y las ruedas del portón, y te decimos qué hay que cambiar antes de hacerlo.','Si nos mandás un video corto del portón, podemos llevar el repuesto en la primera visita.'],
   incluye:['Diagnóstico en el lugar','Presupuesto antes de reparar'],
   specs:[['Arreglamos','Motores, placas, cremalleras, carcasas'],['Zona','Ituzaingó y alrededores (consultá tu localidad)']]},
  {id:'grabado', cat:'servicios', nombre:'Grabado de controles en placa', servicio:1,
   corto:'Damos de alta controles nuevos y borramos los perdidos.',
   fotos:['img/trabajo-controles.webp'],
   desc:['Si perdiste un control o te lo robaron, lo borramos de la placa para que nadie más pueda abrir. Y grabamos los nuevos.'],
   incluye:['Alta de controles nuevos','Baja de controles perdidos'],
   specs:[['Placas','Consultá la marca de tu motor']]}
];
const prod = id => PRODUCTOS.find(p => p.id === id);

// ---- pedido ----
const CLAVE = 'portontech-pedido';
const Pedido = {
  leer() { try { return (JSON.parse(localStorage.getItem(CLAVE)) || []).filter(l => prod(l.id) && l.n > 0); } catch { return []; } },
  guardar(ls) { localStorage.setItem(CLAVE, JSON.stringify(ls)); document.dispatchEvent(new Event('pedido')); },
  sumar(id, n = 1) { const ls = this.leer(), l = ls.find(x => x.id === id); if (l) l.n = Math.min(99, l.n + n); else ls.push({id, n: Math.min(99, n)}); this.guardar(ls); },
  poner(id, n) { this.guardar(this.leer().map(l => l.id === id ? {...l, n: Math.max(1, Math.min(99, n))} : l)); },
  quitar(id) { this.guardar(this.leer().filter(l => l.id !== id)); },
  vaciar() { this.guardar([]); },
  total() { return this.leer().length; }  // renglones: la cremallera va en metros
};
const unidad = (p, n) => p.unidad === 'm' ? `${n} m` : `${n} ×`;

// ---- piezas de interfaz ----
function fotoHTML(p, i = 0, extra = '') {
  const c = p.fit === 'contain' && i === 0 ? ` class="fit-contain${p.fondo === '#fff' ? ' blanco' : ''}"` : '';
  const bg = p.fit === 'contain' && i === 0 ? ` style="background:${p.fondo}"` : '';
  return `<img src="${p.fotos[i]}" alt="${esc(p.nombre)}"${c}${bg} loading="lazy" ${extra}>`;
}
function tarjeta(p) {
  return `<article class="prod">
    <a class="foto" href="producto.html?id=${p.id}" tabindex="-1" aria-hidden="true"${p.fit === 'contain' ? ` style="background:${p.fondo}"` : ''}>${p.tag ? `<span class="tag">${p.tag}</span>` : ''}${fotoHTML(p)}</a>
    <div class="cuerpo"><span class="cat-n">${CATS[p.cat]}</span>
      <h3><a href="producto.html?id=${p.id}">${esc(p.nombre)}</a></h3><p>${esc(p.corto)}</p>
      <div class="pie"><span class="precio">Precio a consultar</span>
        <button class="agregar" type="button" data-sumar="${p.id}" aria-label="Sumar ${esc(p.nombre)} al pedido"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Sumar</button>
      </div></div></article>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-sumar]');
  if (!b) return;
  Pedido.sumar(b.dataset.sumar, 1);
  b.classList.add('ok'); const t = b.innerHTML; b.textContent = '✓ Sumado';
  setTimeout(() => { b.classList.remove('ok'); b.innerHTML = t; }, 1300);
  abrirPanel();
});

function aviso(txt) {
  let t = $('#toast'); t.textContent = txt; t.classList.add('on');
  clearTimeout(aviso.t); aviso.t = setTimeout(() => t.classList.remove('on'), 2200);
}

// ---- panel lateral ----
let foco;
function abrirPanel() {
  foco = document.activeElement;
  $('#drawer').classList.add('on'); $('#velo').classList.add('on');
  $('#drawer').removeAttribute('inert'); $('#drawer').setAttribute('aria-hidden', 'false');
  $('#drawer .cerrar').focus();
}
function cerrarPanel() {
  $('#drawer').classList.remove('on'); $('#velo').classList.remove('on');
  $('#drawer').setAttribute('inert', ''); $('#drawer').setAttribute('aria-hidden', 'true');
  foco?.focus?.();
}
function pintarPanel() {
  const ls = Pedido.leer(), n = Pedido.total();
  $$('.badge-pedido').forEach(b => { b.textContent = n; b.hidden = !n; });
  $('#drawer-n').textContent = n ? `(${n})` : '';
  $('#drawer-lista').innerHTML = ls.length ? ls.map(l => { const p = prod(l.id); return `
    <div class="linea"><a href="producto.html?id=${p.id}"><img src="${p.fotos[0]}" alt=""${p.fit === 'contain' ? ` style="object-fit:contain;background:${p.fondo}"` : ''}></a>
      <div><a href="producto.html?id=${p.id}"><b>${esc(p.nombre)}</b></a><button class="quitar" type="button" data-quitar="${p.id}">Quitar</button></div>
      <div class="cant mini" role="group" aria-label="Cantidad de ${esc(p.nombre)}"><button type="button" data-mas="-1" data-id="${p.id}" aria-label="Uno menos" ${l.n <= 1 ? 'disabled' : ''}>−</button><output>${l.n}</output><button type="button" data-mas="1" data-id="${p.id}" aria-label="Uno más">+</button></div>
    </div>`; }).join('')
    : `<div class="drawer-vacio"><svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></svg><b>Tu pedido está vacío</b><p>Sumá productos o servicios desde la tienda.</p></div>`;
  $('#drawer-pie').hidden = !ls.length;
}
document.addEventListener('pedido', pintarPanel);
window.addEventListener('storage', e => e.key === CLAVE && pintarPanel());

document.addEventListener('DOMContentLoaded', () => {
  pintarPanel();
  $$('[data-abrir-pedido]').forEach(b => b.addEventListener('click', abrirPanel));
  $('#velo').addEventListener('click', cerrarPanel);
  $('#drawer .cerrar').addEventListener('click', cerrarPanel);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#drawer').classList.contains('on')) cerrarPanel(); });
  $('#drawer-lista').addEventListener('click', e => {
    const q = e.target.closest('[data-quitar]'), m = e.target.closest('[data-mas]');
    if (q) { Pedido.quitar(q.dataset.quitar); aviso('Lo sacamos del pedido'); }
    if (m) { const l = Pedido.leer().find(x => x.id === m.dataset.id); Pedido.poner(m.dataset.id, l.n + +m.dataset.mas); }
  });
  const h = $('.hamb'), menu = $('.menu');
  h.addEventListener('click', () => { const a = menu.classList.toggle('abierto'); h.setAttribute('aria-expanded', a); });
});
