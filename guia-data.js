/* GUIA CRTQ — datos de la edición.
   Fuente única para la revista (Guia CRTQ.dc.html) y el mapa (Mapa CRTQ.html).
   ⚠ MUESTRA: lugares, textos y coordenadas son provisionales (barrios reales, puntos aproximados).
   Reemplazar con la lista definitiva. El orden de `lugares` define la numeración N° 01, 02… */
window.GUIA_CRTQ = {
  edicion: { vol: '01', temporada: 'Invierno 2026', ciudad: 'Monterrey, Nuevo León' },

  categorias: [
    { id: 'taquerias', nombre: 'Taquerías', stamp: 'ink', hex: '#D8501A',
      lema: 'De banqueta, de trompo, de madrugada.',
      intro: 'En Monterrey el taco se come de pie y con prisa, pero se prepara sin ninguna. Estas son las barras a las que llegamos con hambre y de las que salimos con plan para volver.' },
    { id: 'asadores', nombre: 'Asadores', stamp: 'green', hex: '#2F6F4E',
      lema: 'Carbón, leña y sobremesa larga.',
      intro: 'La carne asada no es un platillo, es una cita. Estos lugares la toman tan en serio como un domingo en el patio de tu tío.' },
    { id: 'cafes', nombre: 'Cafés y pan', stamp: 'blue', hex: '#1E5A7A',
      lema: 'Café de grano, horno de piso, mañanas lentas.',
      intro: 'Antes de que apriete el calor, la ciudad desayuna. Aquí la mañana dura un poco más.' },
    { id: 'cantinas', nombre: 'Cantinas', stamp: 'pink', hex: '#D85C8C',
      lema: 'Botana, dominó y cerveza fría.',
      intro: 'Monterrey es ciudad cervecera desde el siglo XIX. Estas barras lo recuerdan sin hacer museo de ello.' }
  ],

  momentos: [
    { id: 'manana', nombre: 'La mañana', lema: 'Antes del calor.',
      intro: 'Café, pan y lo primero del día, antes de que el sol no deje caminar.' },
    { id: 'mediodia', nombre: 'El mediodía', lema: 'La comida larga.',
      intro: 'De la una a las cinco, la ciudad se sienta a la mesa y no tiene prisa por pararse.' },
    { id: 'noche', nombre: 'La noche', lema: 'Cuando se prende el trompo.',
      intro: 'Tacos de banqueta y la última ronda. Lo que pasa después de las nueve.' },
    { id: 'domingo', nombre: 'El domingo', lema: 'Barbacoa, carbón y familia.',
      intro: 'El día de la fila temprano y la sobremesa que se alarga hasta la tarde.' }
  ],

  zonas: [
    { id: 'centro', nombre: 'Centro y Barrio Antiguo', lema: 'De la Macroplaza al sillar.',
      intro: 'El casco viejo: casonas de sillar, cantinas de puertas abatibles y trompos en cada esquina.' },
    { id: 'poniente', nombre: 'Purísima y Obispado', lema: 'Entre el templo y el cerro.',
      intro: 'Al poniente del Centro, calles tranquilas con panaderías de tres generaciones y cafés de barra.' },
    { id: 'independencia', nombre: 'La Independencia', lema: 'Del otro lado del río.',
      intro: 'Barrio de cerro y de cumbia, al sur del Santa Catarina. Aquí el domingo empieza temprano.' },
    { id: 'sanpedro', nombre: 'San Pedro', lema: 'Al pie de la sierra.',
      intro: 'Al poniente, a la sombra de la Sierra Madre: mesas largas y carne al carbón.' }
  ],

  precios: { '$': 'menos de $250 MXN por persona', '$$': '$250–600 MXN por persona', '$$$': 'más de $600 MXN por persona' },

  lugares: [
    { id: 'la-esquina', nombre: 'Taquería La Esquina', codigo: 'ESQ',
      categoria: 'taquerias', momento: 'noche', zona: 'centro',
      barrio: 'Barrio Antiguo', cocina: 'Callejera', lat: 25.6668, lng: -100.3062,
      precio: '$', desde: '1987', horario: 'Mar–Dom · 19:00–03:00', pago: 'Solo efectivo',
      direccion: 'Barrio Antiguo, Centro, Monterrey',
      deck: 'Trompo desde las siete de la noche y la misma salsa roja desde 1987.',
      cuerpo: [
        'El trompo se prende cuando el sol se va y no se apaga hasta que se acaba. Aquí no hay carta: hay trompo, bistec y una salsa roja de chile de árbol cuya receta nadie le ha podido sacar al taquero.',
        'Llega antes de las diez si quieres banco. Después se come de pie, en la banqueta, con el plato en una mano y la Coca de vidrio en la otra.'
      ],
      porque: 'Porque el taquero se acuerda de cómo pides tus tacos, aunque hayan pasado seis meses.',
      cita: 'La salsa no se explica. Se prueba.', quien: 'El taquero del turno de noche',
      comanda: [['4', 'Tacos de trompo', '$88'], ['2', 'Tacos de bistec', '$50'], ['1', 'Coca de vidrio', '$30']],
      foto: 'El trompo, a las 11 PM' },

    { id: 'el-puente', nombre: 'Barbacoa El Puente', codigo: 'PTE',
      categoria: 'taquerias', momento: 'domingo', zona: 'independencia',
      barrio: 'Independencia', cocina: 'De domingo', lat: 25.6577, lng: -100.3192,
      precio: '$', desde: '1972', horario: 'Sáb–Dom · 07:00–13:00, o hasta agotar', pago: 'Efectivo y transferencia',
      direccion: 'Col. Independencia, Monterrey',
      deck: 'Cachete, lengua y ojo, por kilo, los domingos antes de misa.',
      cuerpo: [
        'La barbacoa de cabeza se cuece toda la noche y se vende por kilo desde las siete de la mañana. A las once ya no hay lengua; a la una ya no hay nada.',
        'Se pide en el mostrador, se lleva en papel estraza y se arma en casa: tortillas de harina, cebolla, cilantro y la salsa verde que viene en bolsita.'
      ],
      porque: 'Porque es el desayuno del domingo de medio barrio, y aun así la fila avanza rápido.',
      cita: 'El que llega tarde, come chicharrón.', quien: 'Detrás del mostrador',
      comanda: [['½ kg', 'Barbacoa mixta', '$240'], ['1 kg', 'Tortillas de harina', '$70'], ['1', 'Salsa verde', 'cortesía']],
      foto: 'El mostrador, domingo 8 AM' },

    { id: 'la-lena', nombre: 'Cabrito La Leña', codigo: 'LNA',
      categoria: 'asadores', momento: 'mediodia', zona: 'centro',
      barrio: 'Centro', cocina: 'De leña', lat: 25.6712, lng: -100.3128,
      precio: '$$$', desde: '1968', horario: 'Todos los días · 12:00–22:00', pago: 'Tarjeta y efectivo',
      direccion: 'Centro, Monterrey',
      deck: 'Cabrito al pastor, girando junto al mezquite desde antes de que existiera la Macroplaza.',
      cuerpo: [
        'El cabrito se abre en canal, se ensarta en varas y se acomoda alrededor de la leña de mezquite, a la vista de la calle. Tarda horas; la paciencia es parte del precio.',
        'Pide pierna o riñonada, frijoles charros y tortillas de harina. La fritada —el cabrito guisado en su sangre— es para los que ya vinieron antes.'
      ],
      porque: 'Porque es la mesa a la que llevamos a quien llega a Monterrey por primera vez.',
      cita: 'El mezquite no tiene prisa. Nosotros tampoco.', quien: 'El parrillero',
      comanda: [['1', 'Pierna de cabrito', '$420'], ['1', 'Frijoles charros', '$65'], ['1', 'Fritada para compartir', '$380']],
      foto: 'Las varas, junto al mezquite' },

    { id: 'carnes-del-valle', nombre: 'Carnes del Valle', codigo: 'VLL',
      categoria: 'asadores', momento: 'domingo', zona: 'sanpedro',
      barrio: 'Del Valle, San Pedro', cocina: 'Norteña', lat: 25.6556, lng: -100.3702,
      precio: '$$', desde: '2009', horario: 'Mié–Dom · 13:00–21:00', pago: 'Tarjeta',
      direccion: 'Col. Del Valle, San Pedro Garza García',
      deck: 'Carnicería de día, asador de domingo. Escoges el corte en la vitrina y te lo asan ahí.',
      cuerpo: [
        'En la vitrina: arrachera, agujas, rib eye y chorizo de la casa. Escoges, pesas, pagas, y el corte pasa directo a la parrilla del patio.',
        'Las mesas son largas y compartidas. Los domingos se llenan de familias que vienen a hacer lo mismo que harían en casa, pero sin lavar el asador.'
      ],
      porque: 'Porque es la carne asada del domingo sin tener que prender el carbón.',
      cita: 'El término lo pides tú. El carbón decide si te hace caso.', quien: 'El carnicero',
      comanda: [['1 kg', 'Aguja norteña', '$480'], ['½ kg', 'Chorizo de la casa', '$160'], ['1', 'Guacamole y cebollitas', '$90']],
      foto: 'La vitrina, sábado al mediodía' },

    { id: 'cafe-purisima', nombre: 'Café Purísima', codigo: 'PUR',
      categoria: 'cafes', momento: 'manana', zona: 'poniente',
      barrio: 'La Purísima', cocina: 'De barrio', lat: 25.6722, lng: -100.3208,
      precio: '$', desde: '2016', horario: 'Lun–Sáb · 07:30–15:00', pago: 'Tarjeta y efectivo',
      direccion: 'Col. María Luisa, Monterrey',
      deck: 'Café de Chiapas y Veracruz, molido al momento, a media cuadra del templo.',
      cuerpo: [
        'Una barra de seis bancos, una máquina que hace más ruido del necesario y un tostador pequeño al fondo. Rotan granos de productores de Chiapas y Veracruz cada mes.',
        'Pide el filtrado del día y el pan de elote, que sale tibio a las nueve. Si hay mesa en la banqueta, tómala: es la mejor vista del barrio.'
      ],
      porque: 'Porque saben de dónde viene cada grano, y te lo cuentan solo si preguntas.',
      cita: 'El café bueno no necesita azúcar. Pero si quieres, ahí está.', quien: 'La barista de la mañana',
      comanda: [['1', 'Filtrado del día', '$55'], ['1', 'Pan de elote', '$45'], ['1', 'Café de olla', '$40']],
      foto: 'La barra, 8:30 AM' },

    { id: 'panaderia-obispado', nombre: 'Panadería Obispado', codigo: 'OBP',
      categoria: 'cafes', momento: 'manana', zona: 'poniente',
      barrio: 'Obispado', cocina: 'De horno', lat: 25.6747, lng: -100.3396,
      precio: '$', desde: '1951', horario: 'Todos los días · 06:00–20:00', pago: 'Solo efectivo',
      direccion: 'Col. Obispado, Monterrey',
      deck: 'Horno de piso, charolas de lámina y conchas que se acaban antes de las ocho.',
      cuerpo: [
        'Tres generaciones horneando lo mismo: conchas, semitas de piloncillo, cuernitos y polvorones. El horno de piso es el original; las charolas, casi.',
        'Se agarra pinza y charola, se escoge, y se paga en la caja del fondo. En diciembre, la fila para los turcos da la vuelta a la cuadra.'
      ],
      porque: 'Porque huele igual que hace treinta años, y eso no se puede fingir.',
      cita: 'La masa avisa cuándo está lista. Uno nada más escucha.', quien: 'El panadero, tercera generación',
      comanda: [['2', 'Conchas de vainilla', '$36'], ['1', 'Semita de piloncillo', '$22'], ['1', 'Café de cortesía', '—']],
      foto: 'Charolas de lámina, 6 AM' },

    { id: 'el-real', nombre: 'Cantina El Real', codigo: 'ERL',
      categoria: 'cantinas', momento: 'mediodia', zona: 'centro',
      barrio: 'Centro', cocina: 'De cantina', lat: 25.6793, lng: -100.3151,
      precio: '$$', desde: '1940', horario: 'Lun–Sáb · 13:00–00:00', pago: 'Tarjeta y efectivo',
      direccion: 'Centro, Monterrey',
      deck: 'Botana con cada ronda, dominó en la mesa del fondo y un cantinero que no apunta nada.',
      cuerpo: [
        'Puertas abatibles, piso de mosaico y una barra de madera que ha visto pasar a medio Centro. Con cada ronda llega una botana distinta: caldo de camarón, frijoles con chorizo, tostadas de picadillo.',
        'No hay música en vivo ni pantallas grandes. Hay conversación, el clic de las fichas y un cantinero que lleva la cuenta de memoria.'
      ],
      porque: 'Porque la botana cambia con cada ronda, y la cuenta nunca se equivoca.',
      cita: 'Aquí nadie viene a ver el partido. Vienen a platicar.', quien: 'El cantinero',
      comanda: [['2', 'Cerveza de barril', '$90'], ['1', 'Caldo de camarón', 'botana'], ['1', 'Mesa de dominó', '—']],
      foto: 'La barra de madera, 6 PM' },

    { id: 'la-ultima-ronda', nombre: 'La Última Ronda', codigo: 'URD',
      categoria: 'cantinas', momento: 'noche', zona: 'centro',
      barrio: 'Barrio Antiguo', cocina: 'De barra', lat: 25.6657, lng: -100.3046,
      precio: '$$', desde: '2014', horario: 'Jue–Sáb · 19:00–02:00', pago: 'Tarjeta',
      direccion: 'Barrio Antiguo, Centro, Monterrey',
      deck: 'Mezcal de pequeños productores, cerveza local de barril y la mejor rockola del barrio.',
      cuerpo: [
        'Una casona de sillar con patio y una rockola que todavía acepta monedas. La carta cambia según lo que llegue: mezcales de pequeños productores y cerveza de cervecerías locales.',
        'Pide los tres mezcales de la casa y deja que te los expliquen. Si suena Celso Piña, es costumbre que todo el patio la cante.'
      ],
      porque: 'Porque es el último lugar abierto que todavía te deja platicar.',
      cita: 'El mezcal se besa, no se toma.', quien: 'Detrás de la barra',
      comanda: [['1', 'Tres mezcales de la casa', '$260'], ['1', 'Cerveza local de barril', '$85'], ['1', 'Naranja con sal de gusano', 'cortesía']],
      foto: 'El patio, sábado 1 AM' }
  ]
};
