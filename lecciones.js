// Contenido de la sección Aprende.
// Cada lección: texto corto, un ejemplo, una idea clave y preguntas para comprobar lo aprendido.
window.CURSOS = [
  {
    id: 'finanzas',
    titulo: 'Finanzas personales',
    desc: 'Antes de invertir: ordena tu dinero.',
    color: '#0a8a5a',
    lecciones: [
      {
        id: 'presupuesto',
        titulo: 'Arma tu presupuesto',
        min: 3,
        texto: [
          'Un presupuesto es saber cuánto dinero entra, cuánto sale y en qué se va. Sin eso, es difícil ahorrar o invertir.',
          'Una guía muy usada es la regla 50/30/20: el 50 % de tus ingresos para necesidades (pasajes, comida, alquiler), el 30 % para gustos (salidas, ropa, streaming) y el 20 % para ahorrar o invertir.',
          'No es una ley: si recién empiezas a trabajar, quizá solo puedas ahorrar el 5 % o el 10 %. Lo importante es separar el ahorro apenas recibes tu sueldo, no esperar a ver qué sobra.',
        ],
        ejemplo: 'Si ganas S/ 1 500 al mes, la regla 50/30/20 sería S/ 750 para necesidades, S/ 450 para gustos y S/ 300 para ahorrar.',
        clave: 'Primero págate a ti: aparta tu ahorro el día que cobras.',
        quiz: [
          { q: 'Según la regla 50/30/20, ¿qué parte de tus ingresos va al ahorro?', ops: ['50 %', '30 %', '20 %'], ok: 2, exp: 'El 20 % se destina a ahorrar o invertir.' },
          { q: '¿Cuándo conviene separar el ahorro?', ops: ['A fin de mes, con lo que sobre', 'Apenas recibes tu sueldo', 'Solo cuando recibes gratificación'], ok: 1, exp: 'Si esperas a fin de mes, casi nunca sobra.' },
        ],
      },
      {
        id: 'emergencia',
        titulo: 'Tu fondo de emergencia',
        min: 2,
        texto: [
          'Un fondo de emergencia es dinero guardado para imprevistos: perder el trabajo, una enfermedad o una reparación urgente.',
          'Se recomienda juntar entre 3 y 6 meses de tus gastos básicos, en un lugar seguro y fácil de retirar, como una cuenta de ahorros.',
          'Este dinero no se invierte en bolsa: las acciones pueden estar en pérdida justo cuando necesitas venderlas.',
        ],
        ejemplo: 'Si tus gastos básicos son S/ 1 000 al mes, tu meta de fondo de emergencia está entre S/ 3 000 y S/ 6 000.',
        clave: 'Primero el fondo de emergencia; después, invertir.',
        quiz: [
          { q: '¿Cuántos meses de gastos se recomienda tener en el fondo de emergencia?', ops: ['1 mes', 'Entre 3 y 6 meses', '24 meses'], ok: 1, exp: 'Entre 3 y 6 meses de gastos básicos es la recomendación habitual.' },
          { q: '¿Dónde conviene guardar el fondo de emergencia?', ops: ['En acciones de una sola empresa', 'En un lugar seguro y fácil de retirar', 'Prestado a un amigo'], ok: 1, exp: 'Debe estar disponible y sin riesgo de perder valor cuando lo necesites.' },
        ],
      },
      {
        id: 'interes',
        titulo: 'El interés compuesto',
        min: 3,
        texto: [
          'El interés compuesto es ganar intereses sobre tus intereses. Cada periodo, lo que ganaste se suma al capital y también empieza a generar ganancias.',
          'Por eso el tiempo importa tanto como el monto: empezar joven, aunque sea con poco, suele ganarle a empezar tarde con más.',
          'Funciona en ambos sentidos: las deudas de tarjeta de crédito también crecen con interés compuesto, y a tasas muy altas.',
        ],
        ejemplo: 'Si inviertes S/ 100 cada mes durante 10 años con una rentabilidad de 8 % anual, aportas S/ 12 000 y terminas con unos S/ 18 300. Los S/ 6 300 extra vienen de los intereses.',
        clave: 'El tiempo es tu mejor aliado: empieza pronto.',
        quiz: [
          { q: '¿Qué es el interés compuesto?', ops: ['Ganar intereses solo sobre lo que depositaste', 'Ganar intereses también sobre los intereses ya ganados', 'Un impuesto a las inversiones'], ok: 1, exp: 'Los intereses se reinvierten y generan más intereses.' },
          { q: '¿Por qué conviene empezar a invertir joven?', ops: ['Porque hay más años para que crezca el interés compuesto', 'Porque los jóvenes no pagan comisiones', 'Porque las acciones solo suben'], ok: 0, exp: 'Con más años, el efecto del interés compuesto es mucho mayor.' },
        ],
      },
      {
        id: 'inflacion',
        titulo: 'La inflación y tu dinero',
        min: 2,
        texto: [
          'La inflación es la subida general de precios. Si los precios suben 3 % en un año, tus S/ 100 compran menos que antes.',
          'En el Perú, el Banco Central de Reserva (BCRP) busca que la inflación se mantenga entre 1 % y 3 % al año.',
          'Por eso guardar todo el dinero "debajo del colchón" hace que pierda poder de compra. Invertir busca, como mínimo, ganarle a la inflación.',
        ],
        ejemplo: 'Si tu inversión rinde 5 % en un año y la inflación fue 3 %, tu ganancia real es de aproximadamente 2 %.',
        clave: 'Lo que importa es tu rentabilidad real: lo que ganas menos la inflación.',
        quiz: [
          { q: '¿Qué rango de inflación busca el BCRP?', ops: ['Entre 1 % y 3 %', 'Entre 5 % y 10 %', '0 % exacto'], ok: 0, exp: 'La meta de inflación del BCRP es de 2 % con un rango de 1 % a 3 %.' },
          { q: 'Si ganas 6 % y la inflación es 4 %, ¿cuál es tu ganancia real aproximada?', ops: ['10 %', '6 %', '2 %'], ok: 2, exp: 'Ganancia real ≈ rentabilidad − inflación = 6 % − 4 % = 2 %.' },
        ],
      },
    ],
  },
  {
    id: 'bolsa',
    titulo: 'La bolsa de valores',
    desc: 'Qué es una acción y cómo se mueve su precio.',
    color: '#0d7487',
    lecciones: [
      {
        id: 'accion',
        titulo: '¿Qué es una acción?',
        min: 3,
        texto: [
          'Una acción es una pequeña parte de una empresa. Si compras una acción de Alicorp, eres dueño de una fracción muy pequeña de Alicorp.',
          'Puedes ganar de dos formas: si el precio sube y vendes más caro de lo que compraste (ganancia de capital), o si la empresa reparte parte de sus utilidades (dividendos).',
          'También puedes perder: si a la empresa le va mal, el precio puede bajar y venderías por menos de lo que pagaste.',
        ],
        ejemplo: 'Compras 100 acciones de Ferreycorp a S/ 4,00 (S/ 400). Si suben a S/ 4,40 y vendes, ganas S/ 40 antes de comisiones, un 10 %.',
        clave: 'Comprar una acción es volverse socio de una empresa, con sus ganancias y sus riesgos.',
        quiz: [
          { q: '¿Qué representa una acción?', ops: ['Un préstamo a la empresa', 'Una parte de la propiedad de la empresa', 'Un seguro'], ok: 1, exp: 'El accionista es dueño de una parte de la empresa.' },
          { q: '¿Cómo se llama la parte de las utilidades que la empresa reparte a sus accionistas?', ops: ['Dividendo', 'Comisión', 'Interés'], ok: 0, exp: 'Los dividendos son utilidades repartidas entre los accionistas.' },
        ],
      },
      {
        id: 'bvl',
        titulo: 'La BVL, la SMV y CAVALI',
        min: 3,
        texto: [
          'La Bolsa de Valores de Lima (BVL) es el mercado donde se compran y venden acciones de empresas peruanas y de algunas extranjeras.',
          'La Superintendencia del Mercado de Valores (SMV) supervisa este mercado: autoriza a quienes pueden intermediar y vela por que la información sea transparente.',
          'CAVALI es la institución que registra quién es dueño de cada valor. Tus acciones quedan anotadas a tu nombre allí, no en la app que usas.',
        ],
        ejemplo: 'Credicorp, Southern Copper y Buenaventura cotizan en Lima y también en la Bolsa de Nueva York, en dólares.',
        clave: 'BVL es el mercado, SMV el supervisor y CAVALI el registro de propietarios.',
        quiz: [
          { q: '¿Qué entidad supervisa el mercado de valores en el Perú?', ops: ['SUNAT', 'SMV', 'BCRP'], ok: 1, exp: 'La Superintendencia del Mercado de Valores (SMV) es el supervisor.' },
          { q: '¿Qué hace CAVALI?', ops: ['Registra quién es dueño de cada valor', 'Fija el precio de las acciones', 'Cobra impuestos'], ok: 0, exp: 'CAVALI lleva el registro de la titularidad de los valores.' },
        ],
      },
      {
        id: 'precio',
        titulo: 'Cómo se forma el precio',
        min: 3,
        texto: [
          'El precio de una acción lo fijan la oferta y la demanda: si muchas personas quieren comprar y pocas vender, sube; si pasa lo contrario, baja.',
          'Las expectativas mueven a compradores y vendedores: resultados de la empresa, noticias del sector, la economía, el tipo de cambio y los precios de los metales.',
          'Por eso las mineras como Southern Copper suelen moverse con el precio del cobre, y Buenaventura con el del oro y la plata.',
        ],
        ejemplo: 'Si el precio internacional del cobre sube con fuerza, es común que la acción de Southern Copper también suba ese día.',
        clave: 'El precio refleja lo que el mercado espera del futuro de la empresa.',
        quiz: [
          { q: 'Si hay muchos compradores y pocos vendedores, el precio tiende a…', ops: ['Subir', 'Bajar', 'Quedarse igual'], ok: 0, exp: 'Más demanda que oferta empuja el precio hacia arriba.' },
          { q: '¿Qué factor suele mover la acción de Southern Copper?', ops: ['El precio del café', 'El precio del cobre', 'El precio del pollo'], ok: 1, exp: 'Southern Copper es una minera de cobre.' },
        ],
      },
      {
        id: 'indices',
        titulo: 'Índices y el mercado en general',
        min: 2,
        texto: [
          'Un índice resume cómo se mueve un grupo de acciones. El principal de Lima es el S&P/BVL Peru General.',
          'Si el índice sube, en promedio a las acciones que lo componen les fue bien ese día; si baja, a la mayoría les fue mal.',
          'Comparar tu cartera con un índice te dice si tus decisiones le ganaron o no a simplemente "comprar el mercado".',
        ],
        ejemplo: 'Si tu cartera subió 4 % en el año pero el índice subió 10 %, te habría ido mejor comprando un fondo que replique el índice.',
        clave: 'Un índice es la vara para medir si tu estrategia funciona.',
        quiz: [
          { q: '¿Cuál es el principal índice de la Bolsa de Lima?', ops: ['S&P/BVL Peru General', 'Dow Jones', 'IPC'], ok: 0, exp: 'El S&P/BVL Peru General resume el mercado peruano.' },
        ],
      },
    ],
  },
  {
    id: 'invertir',
    titulo: 'Cómo invertir en el Perú',
    desc: 'Costos, impuestos y quién te puede ayudar.',
    color: '#5b5fc7',
    lecciones: [
      {
        id: 'sab',
        titulo: 'Bróker, SAB y apps',
        min: 3,
        texto: [
          'Para comprar acciones necesitas un intermediario autorizado. En el Perú son las Sociedades Agentes de Bolsa (SAB), supervisadas por la SMV.',
          'Muchas apps de inversión funcionan con una SAB detrás. Antes de abrir una cuenta, verifica en la web de la SMV que la empresa esté autorizada.',
          'Abrir la cuenta suele pedir DNI, una cuenta bancaria a tu nombre y un perfil de inversionista, donde respondes qué tanto riesgo toleras.',
        ],
        ejemplo: 'Antes de depositar, busca el nombre de la empresa en el portal de la SMV. Si no aparece como autorizada, no le envíes dinero.',
        clave: 'Invierte solo con intermediarios autorizados por la SMV.',
        quiz: [
          { q: '¿Quién puede intermediar la compra de acciones en la BVL?', ops: ['Cualquier persona en redes sociales', 'Una Sociedad Agente de Bolsa autorizada', 'Un banco extranjero sin registro'], ok: 1, exp: 'Solo las SAB autorizadas por la SMV pueden intermediar en la BVL.' },
        ],
      },
      {
        id: 'costos',
        titulo: 'Comisiones y costos',
        min: 3,
        texto: [
          'Cada compra y venta tiene costos: la comisión del intermediario y otros cargos del mercado (de la BVL, CAVALI y la SMV), más IGV sobre algunas comisiones.',
          'Muchas comisiones tienen un monto mínimo. Por eso, operar con montos muy pequeños puede hacer que los costos se coman tu ganancia.',
          'En este simulador la comisión es de 0,5 % con un mínimo de S/ 5, para que notes ese efecto. En la vida real revisa el tarifario de tu intermediario.',
        ],
        ejemplo: 'Si compras S/ 100 en acciones con comisión mínima de S/ 5, ya empiezas perdiendo 5 %. Si compras S/ 2 000, esos S/ 10 de comisión son solo 0,5 %.',
        clave: 'Operar poco y con montos razonables reduce el peso de los costos.',
        quiz: [
          { q: 'Con una comisión mínima de S/ 5, ¿qué operación pierde más en porcentaje?', ops: ['Comprar S/ 100', 'Comprar S/ 5 000', 'Las dos igual'], ok: 0, exp: 'S/ 5 sobre S/ 100 es 5 %; sobre S/ 5 000 la comisión es mucho menor en proporción.' },
        ],
      },
      {
        id: 'impuestos',
        titulo: 'Impuestos sobre tus ganancias',
        min: 2,
        texto: [
          'Las ganancias por vender acciones y los dividendos pueden estar afectos al impuesto a la renta. Las tasas y exoneraciones cambian con el tiempo.',
          'Guarda tus constancias de compra y venta: son las que prueban a cuánto compraste y vendiste.',
          'Antes de declarar, revisa las reglas vigentes en la web de la SUNAT o consulta a un contador.',
        ],
        ejemplo: 'Si vendes con ganancia, la base para el impuesto es la diferencia entre el precio de venta y tu costo, no el total recibido.',
        clave: 'Ganar en bolsa puede generar impuestos: infórmate en la SUNAT.',
        quiz: [
          { q: '¿Qué documentos conviene guardar para tus impuestos?', ops: ['Las constancias de compra y venta', 'Las capturas de los gráficos', 'Nada, la app lo hace sola'], ok: 0, exp: 'Las constancias prueban tu costo y tu precio de venta.' },
        ],
      },
      {
        id: 'dolares',
        titulo: 'Acciones en dólares y tipo de cambio',
        min: 2,
        texto: [
          'Algunas acciones peruanas cotizan en dólares, como Credicorp, Southern Copper o Buenaventura.',
          'Si inviertes en soles en una acción en dólares, tu resultado depende de dos cosas: el precio de la acción y el tipo de cambio.',
          'Si el dólar sube frente al sol, tu inversión vale más soles aunque la acción no se mueva; si el dólar baja, vale menos.',
        ],
        ejemplo: 'Tienes una acción de US$ 100 con el dólar a S/ 3,50 (S/ 350). Si el dólar sube a S/ 3,70, vale S/ 370 sin que la acción cambie.',
        clave: 'En acciones en dólares también apuestas al tipo de cambio.',
        quiz: [
          { q: 'Si el dólar sube y la acción en dólares no se mueve, tu inversión medida en soles…', ops: ['Sube', 'Baja', 'No cambia'], ok: 0, exp: 'Cada dólar vale más soles, así que tu inversión vale más en soles.' },
        ],
      },
    ],
  },
  {
    id: 'estrategia',
    titulo: 'Riesgo y estrategia',
    desc: 'Cómo invertir con cabeza fría.',
    color: '#d9432b',
    lecciones: [
      {
        id: 'riesgo',
        titulo: 'Riesgo y rentabilidad',
        min: 3,
        texto: [
          'A mayor rentabilidad esperada, mayor riesgo. Una cuenta de ahorros casi no varía; una acción puede subir o bajar 20 % en meses.',
          'Tu perfil de riesgo depende de tu edad, tus metas, cuándo necesitarás el dinero y qué tan tranquilo estás viendo pérdidas temporales.',
          'Invierte en acciones solo el dinero que no vas a necesitar en varios años.',
        ],
        ejemplo: 'Si en 6 meses necesitas pagar la matrícula, ese dinero no debería estar en acciones.',
        clave: 'No existe ganancia alta sin riesgo alto.',
        quiz: [
          { q: '¿Qué dinero conviene invertir en acciones?', ops: ['El de la matrícula del próximo mes', 'El que no necesitarás en varios años', 'Un préstamo'], ok: 1, exp: 'Las acciones necesitan tiempo para recuperarse de las caídas.' },
          { q: 'Una inversión que promete mucha ganancia suele tener…', ops: ['Poco riesgo', 'Mucho riesgo', 'Ningún riesgo'], ok: 1, exp: 'Riesgo y rentabilidad van de la mano.' },
        ],
      },
      {
        id: 'diversificar',
        titulo: 'Diversificar',
        min: 2,
        texto: [
          'Diversificar es repartir tu dinero entre varias empresas y sectores para que el mal resultado de una no hunda toda tu cartera.',
          'Si todo está en mineras y cae el precio de los metales, todo cae junto. Mezclar bancos, consumo, industria y minería reduce ese riesgo.',
          'Diversificar no elimina el riesgo, pero lo hace más manejable.',
        ],
        ejemplo: 'Prueba en el simulador: compra solo una minera y mira cómo se mueve; luego reparte entre cuatro sectores y compara.',
        clave: 'No pongas todos los huevos en la misma canasta.',
        quiz: [
          { q: '¿Cuál cartera está más diversificada?', ops: ['Southern Copper y Buenaventura', 'Credicorp, Alicorp, Ferreycorp y Southern Copper', 'Solo Credicorp'], ok: 1, exp: 'Incluye banca, consumo, industria y minería.' },
        ],
      },
      {
        id: 'horizonte',
        titulo: 'Largo plazo y compras periódicas',
        min: 3,
        texto: [
          'En días o semanas, el precio de una acción se mueve mucho y es difícil de predecir. En años, pesan más los resultados de la empresa.',
          'Una estrategia sencilla es invertir un monto fijo cada mes, sin intentar adivinar el mejor momento. Así compras más acciones cuando están baratas y menos cuando están caras.',
          'Intentar comprar en el punto más bajo y vender en el más alto casi nunca sale bien, incluso para profesionales.',
        ],
        ejemplo: 'Mira el gráfico de 1 año de cualquier acción: si hubieras comprado un poco cada mes, tu costo promedio estaría cerca del precio medio del año, no en el más alto.',
        clave: 'Constancia y paciencia le ganan a la adivinanza.',
        quiz: [
          { q: '¿En qué consiste invertir un monto fijo cada mes?', ops: ['Comprar solo cuando la acción sube', 'Aportar lo mismo cada mes sin importar el precio', 'Vender todo cada mes'], ok: 1, exp: 'Así promedias tu precio de compra a lo largo del tiempo.' },
        ],
      },
      {
        id: 'emociones',
        titulo: 'Las emociones al invertir',
        min: 2,
        texto: [
          'El miedo hace vender cuando todo cae y la codicia hace comprar cuando todo ya subió mucho: justo al revés de lo que conviene.',
          'Antes de comprar, escribe por qué lo haces y en qué caso venderías. Eso te ayuda a no decidir por impulso.',
          'Desconfía de las "recomendaciones seguras" de redes sociales: nadie sabe con certeza qué hará el precio mañana.',
        ],
        ejemplo: 'Si una acción cae 8 % en un día, pregúntate si cambió algo de la empresa o si solo es ruido del mercado.',
        clave: 'Decide con un plan, no con la emoción del momento.',
        quiz: [
          { q: 'Ante una caída fuerte del mercado, lo primero que conviene hacer es…', ops: ['Vender todo de inmediato', 'Revisar si cambió algo de fondo en la empresa', 'Pedir un préstamo para comprar más'], ok: 1, exp: 'Una caída no siempre significa que la empresa empeoró.' },
        ],
      },
    ],
  },
  {
    id: 'analisis',
    titulo: 'Analiza una empresa',
    desc: 'Indicadores básicos para decidir mejor.',
    color: '#c9921c',
    lecciones: [
      {
        id: 'per',
        titulo: 'El PER',
        min: 3,
        texto: [
          'El PER (precio/utilidad) divide el precio de la acción entre la utilidad por acción del último año. Indica cuántos años de utilidades estás pagando.',
          'Un PER bajo puede indicar que la acción está barata, o que el mercado espera que sus utilidades caigan. Un PER alto puede indicar que está cara, o que se espera mucho crecimiento.',
          'Compara el PER con empresas del mismo sector, no con cualquier empresa.',
        ],
        ejemplo: 'Si una acción cuesta S/ 12 y la empresa ganó S/ 1 por acción en el año, su PER es 12.',
        clave: 'El PER sirve para comparar empresas parecidas, no como verdad absoluta.',
        quiz: [
          { q: 'Una acción cuesta S/ 20 y su utilidad por acción es S/ 2. ¿Cuál es su PER?', ops: ['10', '40', '2'], ok: 0, exp: 'PER = 20 ÷ 2 = 10.' },
        ],
      },
      {
        id: 'dividendos',
        titulo: 'Dividendos y rentabilidad por dividendo',
        min: 2,
        texto: [
          'La rentabilidad por dividendo divide los dividendos del año entre el precio de la acción.',
          'Algunas empresas maduras reparten buena parte de sus utilidades; otras prefieren reinvertirlas para crecer.',
          'Un dividendo muy alto a veces es señal de que el precio cayó mucho por problemas. Revisa por qué.',
        ],
        ejemplo: 'Si una acción cuesta S/ 10 y paga S/ 0,50 al año en dividendos, su rentabilidad por dividendo es 5 %.',
        clave: 'Los dividendos son una fuente de ingreso, pero no la única razón para comprar.',
        quiz: [
          { q: 'Acción de S/ 25 que paga S/ 1 al año. ¿Rentabilidad por dividendo?', ops: ['4 %', '25 %', '1 %'], ok: 0, exp: '1 ÷ 25 = 0,04 = 4 %.' },
        ],
      },
      {
        id: 'graficos',
        titulo: 'Leer un gráfico de precios',
        min: 2,
        texto: [
          'El gráfico muestra cómo cambió el precio en el tiempo. Mira varios periodos: 1 mes, 6 meses y 1 año pueden contar historias distintas.',
          'Una tendencia es la dirección general: subidas y bajadas cada vez más altas indican tendencia alcista.',
          'El gráfico muestra el pasado; no garantiza el futuro. Úsalo junto con lo que sabes de la empresa.',
        ],
        ejemplo: 'En el simulador, cambia entre 1 mes y 1 año en la misma acción y fíjate si la tendencia cambia.',
        clave: 'Rendimientos pasados no garantizan rendimientos futuros.',
        quiz: [
          { q: '¿Un gráfico que sube garantiza que la acción seguirá subiendo?', ops: ['Sí, siempre', 'No, muestra el pasado', 'Solo en dólares'], ok: 1, exp: 'El pasado no garantiza el futuro.' },
        ],
      },
    ],
  },
  {
    id: 'estafas',
    titulo: 'Protégete de estafas',
    desc: 'Señales de alerta antes de entregar tu dinero.',
    color: '#06222e',
    lecciones: [
      {
        id: 'alertas',
        titulo: 'Señales de alerta',
        min: 3,
        texto: [
          'Desconfía de quien promete ganancias altas y "garantizadas", sobre todo si son rápidas: en inversiones reales nadie puede garantizar rentabilidad.',
          'Los esquemas piramidales pagan a los primeros con el dinero de los nuevos. Si te piden reclutar personas para ganar, es una alerta.',
          'Antes de invertir, verifica en la SMV que la empresa esté autorizada y nunca compartas tus claves ni códigos de verificación.',
        ],
        ejemplo: '"Duplica tu dinero en 30 días sin riesgo" es una frase típica de estafa.',
        clave: 'Si suena demasiado bueno para ser verdad, probablemente lo es.',
        quiz: [
          { q: '¿Cuál es una señal de estafa?', ops: ['Te muestran el registro en la SMV', 'Te garantizan duplicar tu dinero en un mes', 'Te explican los riesgos'], ok: 1, exp: 'Nadie puede garantizar ganancias altas y rápidas.' },
          { q: '¿A quién nunca debes darle tus claves o códigos?', ops: ['A nadie', 'Solo a asesores por WhatsApp', 'A quien te llame del banco'], ok: 0, exp: 'Ninguna entidad seria te pedirá tus claves o códigos.' },
        ],
      },
    ],
  },
];

window.CURSOS.splice(2, 0, {
  id: 'bonos',
  titulo: 'Bonos y renta fija',
  desc: 'Prestarle a un gobierno o empresa a cambio de intereses.',
  color: '#2f6fb5',
  lecciones: [
    {
      id: 'bono',
      titulo: '¿Qué es un bono?',
      min: 3,
      texto: [
        'Un bono es un préstamo que tú le haces a un gobierno o a una empresa. A cambio, te pagan intereses periódicos (llamados cupones) y te devuelven el dinero en una fecha fija, el vencimiento.',
        'Por eso se llama renta fija: sabes de antemano cuánto te pagarán si esperas hasta el vencimiento y el emisor cumple.',
        'El Perú emite Bonos Soberanos en soles a través del Ministerio de Economía y Finanzas, y muchas empresas peruanas emiten bonos corporativos.',
      ],
      ejemplo: 'Compras un bono de S/ 1 000 con cupón de 6 % anual a 5 años: recibes S/ 60 cada año y, al final del quinto año, te devuelven tus S/ 1 000.',
      clave: 'Con una acción eres socio; con un bono eres prestamista.',
      quiz: [
        { q: '¿Qué es el cupón de un bono?', ops: ['El interés que paga el bono', 'Un descuento para comprar acciones', 'Un impuesto'], ok: 0, exp: 'El cupón es el interés periódico que recibe quien tiene el bono.' },
        { q: 'Si compras un bono, eres…', ops: ['Socio de la empresa', 'Prestamista del emisor', 'Cliente del banco'], ok: 1, exp: 'El bono es una deuda: le prestas dinero al emisor.' },
      ],
    },
    {
      id: 'tasas',
      titulo: 'Precio del bono y tasas de interés',
      min: 3,
      texto: [
        'Si vendes un bono antes de su vencimiento, su precio puede haber cambiado. La regla principal: cuando las tasas de interés suben, el precio de los bonos que ya existen baja, y cuando las tasas bajan, sube.',
        'Pasa porque un bono antiguo con cupón bajo se vuelve menos atractivo frente a bonos nuevos que pagan más.',
        'Los bonos de largo plazo reaccionan mucho más a los cambios de tasa que los de corto plazo. En el simulador puedes compararlo: SHY (1 a 3 años) se mueve poco y TLT (más de 20 años) se mueve mucho.',
      ],
      ejemplo: 'Tienes un bono que paga 4 %. Si salen bonos nuevos que pagan 6 %, nadie querrá el tuyo al mismo precio: para venderlo tendrás que bajarlo.',
      clave: 'Tasas arriba, precios de bonos abajo (y al revés).',
      quiz: [
        { q: 'Si las tasas de interés suben, el precio de los bonos existentes tiende a…', ops: ['Subir', 'Bajar', 'No cambiar'], ok: 1, exp: 'Los bonos antiguos pagan menos que los nuevos, así que su precio cae.' },
        { q: '¿Qué bono se mueve más cuando cambian las tasas?', ops: ['Uno que vence en 1 año', 'Uno que vence en 25 años', 'Se mueven igual'], ok: 1, exp: 'Mientras más largo el plazo, más sensible es el precio a las tasas.' },
      ],
    },
    {
      id: 'riesgobonos',
      titulo: 'Riesgo de crédito y fondos de bonos',
      min: 3,
      texto: [
        'El riesgo de crédito es la posibilidad de que el emisor no pague. Las agencias calificadoras ponen notas: las más altas indican menos riesgo y pagan menos interés; las más bajas (alto rendimiento) pagan más porque arriesgas más.',
        'Comprar un bono suelto suele requerir montos altos. Por eso muchas personas usan fondos de bonos (ETF), que reúnen cientos de bonos en una sola compra y pagan intereses cada mes.',
        'En el simulador, la sección Bonos tiene fondos reales: del Tesoro de EE. UU., de empresas y de países emergentes, que incluyen bonos del Perú.',
      ],
      ejemplo: 'Un fondo de bonos de alto rendimiento (HYG) paga más interés que uno del Tesoro (SHY), pero puede caer más si la economía empeora.',
      clave: 'Más interés significa más riesgo de no cobrar.',
      quiz: [
        { q: '¿Por qué un bono de alto rendimiento paga más interés?', ops: ['Porque es más seguro', 'Porque hay más riesgo de que no paguen', 'Porque vence antes'], ok: 1, exp: 'El mayor interés compensa el mayor riesgo de impago.' },
        { q: '¿Qué ventaja tiene un fondo de bonos (ETF)?', ops: ['Garantiza ganancias', 'Diversifica entre muchos bonos con poco dinero', 'No tiene riesgo'], ok: 1, exp: 'Con una compra tienes una parte de cientos de bonos.' },
      ],
    },
  ],
});
