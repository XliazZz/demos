// Carta de Rioba, pasada a mano del PDF que comparten por WhatsApp (06/12/2026).
// Cada plato tiene variantes: [texto, precio, comen mín., comen máx.]. Las porciones salen de la carta;
// pastas y risottos se cuentan como individuales. Sin porción = no cuenta para «¿alcanza?».
const CATS = [
  {id: 'entradas', nombre: 'Entradas', pag: 'carta', foto: 'img/f02.webp'},
  {id: 'milanesas', nombre: 'Milanesas', pag: 'carta', foto: 'img/f09.webp', nota: 'Gigantes para compartir entre 3 o 4 personas, con guarnición a elección. También en porción individual.'},
  {id: 'carnes', nombre: 'Carnes', pag: 'carta', foto: 'img/f10.webp', nota: 'Con guarnición a elección.'},
  {id: 'nona', nombre: 'Recomendados de la nona', pag: 'carta', foto: 'img/f07.webp', nota: '¡Al medio, para compartir!'},
  {id: 'pastas', nombre: 'Pastas', pag: 'carta', foto: 'img/f14.webp', nota: 'Todas nuestras pastas son caseras y podés combinarlas con la salsa que más te guste: tuco, pesto, parisienne, al graten o crema de hongos.'},
  {id: 'arroces', nombre: 'Arroces', pag: 'carta', foto: null},
  {id: 'guarniciones', nombre: 'Guarniciones', pag: 'carta', foto: null, nota: 'Todas combinables con los principales.'},
  {id: 'postres', nombre: 'Postres', pag: 'carta', foto: null},
  {id: 'tirados', nombre: 'Tirados y pingüinos', pag: 'bebidas', foto: 'img/f06.webp', nota: 'El pingüino es la jarra de siempre, para compartir.'},
  {id: 'tragos', nombre: 'Tragos', pag: 'bebidas', foto: null},
  {id: 'vinos', nombre: 'Vinos', pag: 'bebidas', foto: null},
  {id: 'medidas', nombre: 'Medidas', pag: 'bebidas', foto: null},
  {id: 'sin-alcohol', nombre: 'Sin alcohol', pag: 'bebidas', foto: null},
  {id: 'cafeteria', nombre: 'Cafetería', pag: 'bebidas', foto: null},
];

const _G = (g, i) => [['Gigante, para 3 o 4', g, 3, 4], ['Porción individual', i, 1, 1]];
const _uno = p => [['', p]];
const _ind = p => [['', p, 1, 1]];
const _vino = (p, ...cepas) => cepas.map(c => [c, p]);

const CARTA = [
  // Entradas
  {id: 'bunuelos', cat: 'entradas', n: 'Buñuelos de acelga', d: 'De acelga fresca, parmesano por encima y dip de alioli para mojar.', v: [['3 unidades', 16500]]},
  {id: 'bombas', cat: 'entradas', n: 'Bombas de papa', d: 'Tradicionales. Como las hacía mamá, de jamón y queso con mayonesa de ajo.', v: [['3 unidades', 16500]]},
  {id: 'gambas', cat: 'entradas', n: 'Gambas al ajillo', d: 'Con pimentón, ajo y todo lo que está bien. Acompañadas de pan brioche y súper calientes.', v: _uno(32000)},
  {id: 'rabas', cat: 'entradas', n: 'Rabas', d: 'A la romana, acompañadas de mayonesa cítrica.', v: _uno(32000)},
  {id: 'gramajo', cat: 'entradas', n: 'Revuelto gramajo', d: 'Una montaña de papas bastón y paille, con huevo cremoso, cebolla, jamón y perejil.', v: _uno(24000)},
  {id: 'provoleta', cat: 'entradas', n: 'Provoleta de la casa', d: 'Grillada, alta, crocante por fuera y cremosa por dentro. Servida al oreganato y coronada con tomatitos cherry confitados.', v: _uno(22000)},
  {id: 'empanada-carne', cat: 'entradas', n: 'Empanada de carne', d: 'De carne cortada a cuchillo, masa casera y muy jugosa. Acompañada de salsa Yasgua.', v: _uno(5500)},
  {id: 'empanada-jyq', cat: 'entradas', n: 'Empanada de jamón y queso', d: 'Muzzarella, queso parmesano y jamón cocido. Simple, sin vueltas, acompañada con una crema de fugazzeta elaborada con cebollas caramelizadas. Una verdadera tentación.', v: _uno(5500)},
  {id: 'tortilla', cat: 'entradas', n: 'Tortilla de papas a la española', d: 'Grande, con cebolla y chorizo colorado. Recomendamos pedirla babé, pero se puede elegir a gusto, sin cebolla o sin chorizo si se prefiere.', v: _uno(20000)},
  {id: 'lengua', cat: 'entradas', n: 'Lengua a la vinagreta', d: 'En rodajas finas y con criolla tradicional.', v: _uno(18000)},
  {id: 'vitel', cat: 'entradas', n: 'Vitel toné', d: 'Un clásico navideño que acá se sirve todo el año. Preparado a la manera tradicional, con alcaparras.', v: _uno(22000)},
  // Milanesas
  {id: 'mila-clasica', cat: 'milanesas', n: 'Milanesa clásica', d: 'De carne o pollo. Con guarnición a elección.', v: _G(67000, 35000)},
  {id: 'maryland', cat: 'milanesas', n: 'Suprema Maryland', d: '100% pechuga de pollo. Audaz y atemporal, con crema de choclo, morrones asados, banana frita y panceta crocante. Acompañada con papas fritas.', v: _G(79500, 45000)},
  {id: 'mila-napo', cat: 'milanesas', n: 'Milanesa napolitana', d: 'De carne. Con salsa de tomate casera, jamón cocido natural, muzzarella, tomates en rodaja y un toque de aceite de oliva con provenzal. Con guarnición a elección.', v: _G(75000, 42000)},
  {id: 'mila-espinaca', cat: 'milanesas', n: 'Milanesa con espinaca a la crema', d: 'De carne o pollo. Espinaca fresca, crema, salsa blanca y mucha personalidad.', v: _G(75000, 42000)},
  {id: 'mila-casa', cat: 'milanesas', n: 'Milanesa de la casa', d: 'De carne o pollo. Mitad napolitana, mitad fugazzeta con cebolla caramelizada, con papas fritas, papas españolas y 4 huevos fritos.', v: [['Gigante, para 4', 79500, 4, 4], ['Porción individual', 45000, 1, 1]]},
  {id: 'mila-gramajo', cat: 'milanesas', n: 'Milanesa napo + revuelto gramajo', d: '¡2 clásicos en uno! Milanesa napolitana con salsa casera, jamón, muzzarella y tomate, acompañada de un revuelto gramajo y coronada con una montaña de papas pay.', v: _G(79500, 45000)},
  // Carnes
  {id: 'bife', cat: 'carnes', n: 'Bife de chorizo', d: 'Grillado. Te recomendamos pedirlo jugoso, pero lo cocinamos al punto que más te guste. Viene con guarnición, salsa criolla y ajíes en vinagre. Siempre sale tierno.', v: [['Porción individual, 350 g', 42000, 1, 1]]},
  {id: 'bondiola', cat: 'carnes', n: 'Bondiola braseada', d: 'Si te gustó nuestra carne al horno, este plato te va a volver fanático. Bondiola que se desarma en la boca, con una salsa de sus propios jugos de cocción y cerveza. Sale con batatas crocantes y gremolata fresca.', v: [['Porción individual', 39000, 1, 1]]},
  {id: 'trucha', cat: 'carnes', n: 'Trucha a la manteca negra', d: 'Con manteca tostada y alcaparras fritas. ¡Si no te gustan, las sacamos sin problema!', v: [['Porción individual', 45000, 1, 1]]},
  // Recomendados de la nona
  {id: 'carne-horno', cat: 'nona', n: 'Carne al horno braseada', d: '¡Una manteca, nene!, diría Mostaza Merlo. Viene con papas y batatas asadas, y vegetales al horno.', v: [['600 g, para 2', 79000, 2, 2]]},
  {id: 'lasagna', cat: 'nona', n: 'Gran lasagna', d: 'Una receta familiar: capas de pasta, espinaca y suave ricota con abundante muzzarella y jamón cocido. Con el tuco de la casa y la bolognesa de la nona, terminada al horno con un gratinado irresistible.', v: _uno(66000)},
  // Pastas
  {id: 'cintas', cat: 'pastas', n: 'Cintas', d: '', v: _ind(25000)},
  {id: 'noquis', cat: 'pastas', n: 'Ñoquis', d: '', v: _ind(25000)},
  {id: 'sorrentinos', cat: 'pastas', n: 'Sorrentinos de jamón y muzzarella', d: '', v: _ind(29000)},
  {id: 'ravioles', cat: 'pastas', n: 'Ravioles de ricota y espinaca', d: '', v: _ind(29000)},
  {id: 'salsa-estofado', cat: 'pastas', n: 'Salsa estofado', d: 'Para cualquier pasta, con adicional.', v: _uno(3000)},
  {id: 'salsa-langostinos', cat: 'pastas', n: 'Crema de langostinos', d: 'Gambas salteadas, fondo de pescado y un toque de crema cítrica. Para cualquier pasta, con adicional.', v: _uno(4000)},
  // Arroces
  {id: 'risotto-calabaza', cat: 'arroces', n: 'Risotto de calabaza y queso azul', d: '', v: _ind(29000)},
  {id: 'risotto-hongos', cat: 'arroces', n: 'Risotto de hongos', d: '', v: _ind(29000)},
  // Guarniciones
  {id: 'papas', cat: 'guarniciones', n: 'Papas fritas', d: '', v: [['Tradicionales', 15000], ['A la provenzal', 17000], ['A caballo, con dos huevos fritos', 18000]]},
  {id: 'al-horno', cat: 'guarniciones', n: 'Al horno', d: 'Papas o batatas.', v: _uno(15000)},
  {id: 'pure', cat: 'guarniciones', n: 'Puré', d: 'De papas (súper cremoso) o de calabaza (dulce, bien sequito).', v: _uno(15000)},
  {id: 'ensalada', cat: 'guarniciones', n: 'Ensalada', d: 'Mixta, de rúcula y parmesano, de papa y huevo, o rusa.', v: _uno(15000)},
  // Postres
  {id: 'flan', cat: 'postres', n: 'Flan casero', d: 'Solo, con crema, con dulce de leche… o mixto, como corresponde.', v: [['Para compartir', 16000]]},
  {id: 'natilla', cat: 'postres', n: 'Natilla de dulce de leche', d: 'Tradicional, de leche y azúcar, con dulce de leche y terminada con azúcar brûlée.', v: _uno(13000)},
  {id: 'budin', cat: 'postres', n: 'Budín de pan', d: 'Bien húmedo, clásico. También podés pedirlo solo, con crema, dulce de leche o mixto.', v: _uno(16000)},
  {id: 'panqueques', cat: 'postres', n: 'Panqueques de dulce de leche', d: 'Recién hechos, tibios, con dulce de leche bien generoso.', v: _uno(14000)},
  {id: 'panqueque-manzana', cat: 'postres', n: 'Panqueque de manzana al rhum', d: 'Manzanas caramelizadas, flambeadas al rhum, con helado de canela. Para los que buscan algo más «vieja escuela».', v: _uno(18000)},
  {id: 'arroz-leche', cat: 'postres', n: 'Arroz con leche', d: 'El mejor que vas a probar en tu vida. Cremoso, suave, con toque de canela.', v: _uno(14000)},
  {id: 'helado', cat: 'postres', n: 'Bocha de helado', d: 'Gusto a elección.', v: _uno(4000)},
  {id: 'vigilante', cat: 'postres', n: 'Postre vigilante', d: 'Dulce de batata o membrillo casero, ¡hechos en la cocina de Rioba!, con queso cuartirolo.', v: _uno(16000)},
  {id: 'mousse', cat: 'postres', n: 'Mousse de chocolate', d: 'Cremosa, de cacao al 70%, con praliné y salsa de chocolate blanco.', v: _uno(18000)},
  // Tirados y pingüinos
  {id: 'vermu', cat: 'tirados', n: 'Vermú tirado', d: '', v: [['Vaso', 8000], ['Pingüino', 19000]]},
  {id: 'tinto-verano', cat: 'tirados', n: 'Tinto de verano', d: '', v: [['Vaso', 8000], ['Pingüino', 19000]]},
  {id: 'sidra', cat: 'tirados', n: 'Sidra tirada', d: '', v: [['Vaso', 8000], ['Pingüino', 19000]]},
  {id: 'ramazzotti', cat: 'tirados', n: 'Ramazzotti', d: '', v: [['Pingüino', 19000]]},
  {id: 'imperial', cat: 'tirados', n: 'Cerveza Imperial tirada', d: '', v: _uno(8000)},
  {id: 'heineken', cat: 'tirados', n: 'Heineken porrón', d: '335 cc.', v: _uno(6500)},
  // Tragos
  ...[['fernet', 'Fernet Branca'], ['aperol', 'Aperol Spritz'], ['cynar', 'Cynar con pomelo'], ['campari', 'Campari con naranja'], ['gin', 'Gin tonic'], ['cuba', 'Cuba libre'], ['sernova', 'Vodka Sernova con naranja']]
    .map(([id, n]) => ({id, cat: 'tragos', n, d: '', v: _uno(15000)})),
  // Vinos
  {id: 'alamos', cat: 'vinos', n: 'Alamos', d: '', v: _vino(23000, 'Malbec', 'Cabernet Sauvignon', 'Pinot Noir', 'Chardonnay')},
  {id: 'copa', cat: 'vinos', n: 'Copa de Alamos', d: '', v: _vino(9000, 'Malbec', 'Chardonnay')},
  {id: 'nicasia', cat: 'vinos', n: 'Nicasia', d: '', v: _vino(25000, 'Malbec pingüino', 'Cabernet Franc', 'Blanc de Blancs')},
  {id: 'la-linda', cat: 'vinos', n: 'Finca La Linda', d: '', v: _vino(30000, 'Malbec', 'Torrontés', 'Rosé', 'Sweet')},
  {id: 'saint-felicien', cat: 'vinos', n: 'Saint Felicien', d: '', v: _vino(35000, 'Malbec', 'Cabernet Franc', 'Cabernet Sauvignon', 'Cabernet Sauvignon-Merlot', 'Sauvignon Blanc')},
  {id: 'luigi-bosca', cat: 'vinos', n: 'Luigi Bosca', d: '', v: [..._vino(41000, 'Malbec', 'Cabernet Sauvignon', 'Pinot Noir', 'Chardonnay'), ['Rosé', 40000], ..._vino(45000, 'De Sangre Malbec', 'De Sangre Cabernet Franc')]},
  {id: 'dv-catena', cat: 'vinos', n: 'DV Catena', d: '', v: _vino(50000, 'Malbec-Malbec', 'Cabernet-Malbec')},
  {id: 'zapata', cat: 'vinos', n: 'Angélica Zapata', d: '', v: _vino(60000, 'Malbec')},
  // Medidas
  ...[['tia-maria', 'Tía María', 6000], ['havana', 'Havana Club 7 años', 10000], ['baileys', 'Baileys', 12000], ['johnnie', 'Johnnie Walker Black', 13000], ['amarula', 'Amarula', 13000], ['jack', 'Jack Daniel\'s', 15000], ['chivas12', 'Chivas 12 años', 17000], ['glenlivet', 'Glenlivet', 20000], ['glenfiddich', 'Glenfiddich', 35000], ['chivas18', 'Chivas 18 años', 40000]]
    .map(([id, n, p]) => ({id, cat: 'medidas', n, d: '', v: _uno(p)})),
  // Sin alcohol
  {id: 'gaseosa', cat: 'sin-alcohol', n: 'Gaseosa en lata', d: '', v: _uno(4500)},
  {id: 'agua', cat: 'sin-alcohol', n: 'Agua', d: '', v: _uno(3200)},
  {id: 'aquarius', cat: 'sin-alcohol', n: 'Aquarius', d: '', v: _uno(4200)},
  {id: 'limonada', cat: 'sin-alcohol', n: 'Limonada', d: '', v: _uno(7500)},
  {id: 'sifon', cat: 'sin-alcohol', n: 'Sifón de soda', d: '', v: _uno(3500)},
  // Cafetería
  ...[['cafe', 'Café chico', 4200], ['cortado', 'Café cortado', 4400], ['lagrima', 'Lágrima', 4000], ['jarrito', 'Jarrito', 4500], ['jarrito-cortado', 'Jarrito cortado', 4800], ['te', 'Té Inti Zen', 3700]]
    .map(([id, n, p]) => ({id, cat: 'cafeteria', n, d: '', v: _uno(p)})),
];
console.assert(CARTA.every(i => CATS.some(c => c.id === i.cat) && i.v.length && i.v.every(v => v[1] > 0)), 'carta');
console.assert(new Set(CARTA.map(i => i.id)).size === CARTA.length, 'ids repetidos');
