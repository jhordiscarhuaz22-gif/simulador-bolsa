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

// ---------- Cursos nuevos ----------
window.CURSOS.push(
{
  id: 'deudas',
  titulo: 'Crédito y deudas',
  desc: 'Usa el crédito a tu favor, no en tu contra.',
  color: '#c2417a',
  lecciones: [
    {
      id: 'tcea', titulo: 'TCEA: el costo real de un crédito', min: 3,
      texto: [
        'Cuando pides un préstamo o usas tu tarjeta de crédito, no solo pagas la tasa de interés: también hay comisiones, seguros y otros gastos.',
        'La TCEA (Tasa de Costo Efectivo Anual) suma todo eso en un solo porcentaje. En el Perú, las entidades supervisadas por la SBS deben informarla.',
        'Para comparar créditos, mira siempre la TCEA, no solo la tasa de interés ni la cuota.',
      ],
      ejemplo: 'Dos préstamos tienen 30 % de tasa de interés, pero uno cobra seguros más caros: su TCEA es 38 % y la del otro 33 %. El segundo es más barato.',
      clave: 'Compara créditos por su TCEA.',
      quiz: [
        { q: '¿Qué incluye la TCEA?', ops: ['Solo la tasa de interés', 'Intereses, comisiones y gastos del crédito', 'Solo los seguros'], ok: 1, exp: 'La TCEA reúne todos los costos del crédito en una sola tasa anual.' },
      ],
    },
    {
      id: 'tarjeta', titulo: 'La tarjeta de crédito sin sustos', min: 3,
      texto: [
        'Si pagas el total de tu tarjeta antes de la fecha límite, normalmente no pagas intereses por tus compras.',
        'Si solo pagas el mínimo, el resto de la deuda genera intereses muy altos y puede tardar años en terminar de pagarse.',
        'Disponer de efectivo con la tarjeta suele ser de lo más caro: cobra intereses desde el primer día y una comisión adicional.',
      ],
      ejemplo: 'Una deuda de S/ 2 000 pagando solo el mínimo puede terminar costando bastante más que S/ 2 000 por los intereses acumulados.',
      clave: 'Paga el total, no el mínimo.',
      quiz: [
        { q: '¿Qué conviene pagar cada mes de tu tarjeta?', ops: ['El pago mínimo', 'El total de la deuda del mes', 'Nada si no te alcanza'], ok: 1, exp: 'Pagando el total evitas los intereses.' },
        { q: '¿Por qué es caro sacar efectivo con la tarjeta de crédito?', ops: ['Porque cobra comisión e intereses desde el primer día', 'Porque es gratis', 'Porque solo se puede en dólares'], ok: 0, exp: 'Las disposiciones de efectivo tienen comisión y generan intereses de inmediato.' },
      ],
    },
    {
      id: 'centralriesgos', titulo: 'Tu historial crediticio', min: 2,
      texto: [
        'La Central de Riesgos de la SBS registra tus deudas con bancos y financieras y si las pagas a tiempo.',
        'Un buen historial te ayuda a conseguir créditos más baratos en el futuro, por ejemplo para un auto o una vivienda.',
        'Se recomienda que tus cuotas de deudas no superen alrededor del 30 % de tus ingresos para no sobreendeudarte.',
      ],
      ejemplo: 'Si ganas S/ 2 000 al mes, procura que la suma de tus cuotas no pase de unos S/ 600.',
      clave: 'Pagar a tiempo construye tu reputación financiera.',
      quiz: [
        { q: '¿Qué registra la Central de Riesgos de la SBS?', ops: ['Tus deudas y si las pagas a tiempo', 'Tus compras en bolsa', 'Tus redes sociales'], ok: 0, exp: 'Registra el comportamiento de pago de tus deudas en el sistema financiero.' },
      ],
    },
  ],
},
{
  id: 'jubilacion',
  titulo: 'AFP, ONP y tu futuro',
  desc: 'Cómo funciona el ahorro para la jubilación en el Perú.',
  color: '#0a8a8a',
  lecciones: [
    {
      id: 'afponp', titulo: 'AFP u ONP', min: 3,
      texto: [
        'En el Perú, si trabajas en planilla debes aportar a un sistema de pensiones: el privado (AFP) o el público (ONP).',
        'En una AFP, tu aporte obligatorio es el 10 % de tu remuneración y va a una cuenta individual a tu nombre que se invierte. En la ONP aportas el 13 % a un fondo común.',
        'En la AFP, lo que recibas al jubilarte depende de cuánto aportes y de la rentabilidad de las inversiones.',
      ],
      ejemplo: 'Si ganas S/ 2 500 y estás en una AFP, tu aporte obligatorio es de S/ 250 al mes, más la comisión y el seguro.',
      clave: 'Tu AFP es una inversión de largo plazo a tu nombre.',
      quiz: [
        { q: '¿Cuál es el aporte obligatorio a una AFP?', ops: ['5 %', '10 % de tu remuneración', '25 %'], ok: 1, exp: 'El aporte obligatorio al fondo de pensiones de la AFP es el 10 % de la remuneración.' },
      ],
    },
    {
      id: 'tiposfondo', titulo: 'Los tipos de fondo de la AFP', min: 2,
      texto: [
        'Las AFP ofrecen fondos con distinto nivel de riesgo: del Fondo 0 (protección de capital) al Fondo 3 (más acciones, más riesgo y más rentabilidad esperada).',
        'Mientras más joven eres, más tiempo tienes para recuperarte de las caídas, por eso muchas personas jóvenes eligen fondos con más acciones.',
        'Al acercarte a la jubilación conviene pasar a fondos más conservadores.',
      ],
      ejemplo: 'Una persona de 22 años podría estar en el Fondo 2 o 3; una de 63, en el Fondo 1 o 0.',
      clave: 'El fondo adecuado depende de tu edad y tu perfil de riesgo.',
      quiz: [
        { q: '¿Qué fondo de AFP tiene más riesgo?', ops: ['Fondo 0', 'Fondo 1', 'Fondo 3'], ok: 2, exp: 'El Fondo 3 invierte más en acciones: más riesgo y más rentabilidad esperada.' },
      ],
    },
  ],
},
{
  id: 'estados',
  titulo: 'Estados financieros y ratios',
  desc: 'Lee los números de una empresa como un analista.',
  color: '#1d4e9e',
  lecciones: [
    {
      id: 'eeff', titulo: 'Los tres estados financieros', min: 4,
      texto: [
        'El estado de situación financiera (balance) muestra lo que la empresa tiene y debe en una fecha: Activo = Pasivo + Patrimonio.',
        'El estado de resultados muestra sus ingresos, costos y gastos en un periodo, y termina en la utilidad neta.',
        'El estado de flujos de efectivo muestra cuánto dinero entró y salió realmente por operaciones, inversiones y financiamiento.',
        'En el Perú, las empresas que cotizan en la BVL publican sus estados financieros bajo normas NIIF y puedes consultarlos en la web de la SMV.',
      ],
      ejemplo: 'Una empresa con activos de S/ 500 millones y pasivos de S/ 300 millones tiene un patrimonio de S/ 200 millones.',
      clave: 'Activo = Pasivo + Patrimonio.',
      quiz: [
        { q: 'Si el activo es S/ 800 y el pasivo S/ 500, ¿cuál es el patrimonio?', ops: ['S/ 1 300', 'S/ 300', 'S/ 500'], ok: 1, exp: 'Patrimonio = Activo − Pasivo = 800 − 500 = 300.' },
        { q: '¿Qué estado financiero muestra la utilidad neta de un periodo?', ops: ['El estado de resultados', 'El balance', 'El estado de flujos de efectivo'], ok: 0, exp: 'El estado de resultados termina en la utilidad neta.' },
      ],
    },
    {
      id: 'rentab', titulo: 'Márgenes, ROA y ROE', min: 4,
      texto: [
        'El margen neto es la utilidad neta dividida entre las ventas: indica cuánto gana la empresa por cada sol que vende.',
        'El ROA (rentabilidad sobre activos) es utilidad neta entre activos totales: mide qué tan bien usa sus recursos.',
        'El ROE (rentabilidad sobre patrimonio) es utilidad neta entre patrimonio: mide cuánto ganan los accionistas por cada sol que aportaron.',
      ],
      ejemplo: 'Una empresa vende S/ 1 000, gana S/ 80 y tiene un patrimonio de S/ 400. Su margen neto es 8 % y su ROE es 20 %.',
      clave: 'Compara los ratios con empresas del mismo sector.',
      quiz: [
        { q: 'Utilidad neta S/ 50 y patrimonio S/ 250. ¿ROE?', ops: ['5 %', '20 %', '50 %'], ok: 1, exp: 'ROE = 50 ÷ 250 = 0,20 = 20 %.' },
        { q: '¿Qué mide el margen neto?', ops: ['Cuánto gana por cada sol vendido', 'Cuánto debe la empresa', 'Cuántas acciones tiene'], ok: 0, exp: 'Margen neto = utilidad neta ÷ ventas.' },
      ],
    },
    {
      id: 'liquidez', titulo: 'Liquidez y endeudamiento', min: 3,
      texto: [
        'La liquidez corriente es el activo corriente entre el pasivo corriente: indica si la empresa puede pagar sus deudas de corto plazo. Un valor mayor a 1 suele ser una buena señal.',
        'La prueba ácida es parecida, pero quita los inventarios, que no siempre se venden rápido.',
        'La razón deuda/patrimonio compara lo que la empresa debe con lo que aportaron sus dueños. Mucha deuda aumenta el riesgo si caen las ventas.',
      ],
      ejemplo: 'Activo corriente S/ 300 y pasivo corriente S/ 200: liquidez corriente de 1,5.',
      clave: 'Una empresa rentable también debe poder pagar sus deudas.',
      quiz: [
        { q: 'Activo corriente S/ 120 y pasivo corriente S/ 80. ¿Liquidez corriente?', ops: ['0,67', '1,5', '40'], ok: 1, exp: '120 ÷ 80 = 1,5.' },
      ],
    },
  ],
},
{
  id: 'decisiones',
  titulo: 'Decisiones de inversión y valoración',
  desc: 'Cómo deciden las empresas en qué invertir y cuánto valen.',
  color: '#5b6b7a',
  lecciones: [
    {
      id: 'vdt', titulo: 'El valor del dinero en el tiempo', min: 3,
      texto: [
        'Un sol hoy vale más que un sol dentro de un año, porque hoy puedes invertirlo y ganar intereses.',
        'Valor futuro: VF = VP × (1 + i)^n. Valor presente: VP = VF ÷ (1 + i)^n, donde i es la tasa y n el número de periodos.',
        'Llevar flujos futuros al presente se llama descontar y es la base para valorar proyectos y empresas.',
      ],
      ejemplo: 'S/ 1 000 al 10 % anual durante 2 años: VF = 1 000 × 1,1² = S/ 1 210.',
      clave: 'El dinero tiene un costo de oportunidad.',
      quiz: [
        { q: '¿Cuánto valdrán S/ 100 en un año al 5 % anual?', ops: ['S/ 105', 'S/ 150', 'S/ 95'], ok: 0, exp: '100 × 1,05 = 105.' },
      ],
    },
    {
      id: 'vantir', titulo: 'VAN y TIR', min: 4,
      texto: [
        'El VAN (valor actual neto) suma todos los flujos de un proyecto traídos a valor presente, restando la inversión inicial.',
        'Si el VAN es positivo, el proyecto crea valor a la tasa de descuento elegida; si es negativo, la destruye.',
        'La TIR (tasa interna de retorno) es la tasa que hace que el VAN sea cero. Un proyecto conviene si su TIR supera el costo del capital.',
      ],
      ejemplo: 'Inviertes S/ 1 000 y recibes S/ 1 210 en dos años. Con una tasa del 8 %, el VAN es positivo; la TIR del proyecto es 10 %.',
      clave: 'VAN positivo: el proyecto crea valor.',
      quiz: [
        { q: 'Un proyecto tiene VAN negativo. ¿Qué significa?', ops: ['Crea valor', 'No cubre el costo del capital', 'No tiene riesgo'], ok: 1, exp: 'Con VAN negativo, el proyecto rinde menos que la tasa exigida.' },
        { q: 'Si la TIR es 15 % y el costo del capital es 10 %, el proyecto…', ops: ['Conviene', 'No conviene', 'Es indiferente'], ok: 0, exp: 'La TIR supera el costo del capital.' },
      ],
    },
    {
      id: 'wacc', titulo: 'Costo de capital y apalancamiento', min: 4,
      texto: [
        'Una empresa se financia con deuda (bancos, bonos) y con patrimonio (accionistas). Cada fuente tiene un costo.',
        'El WACC (costo promedio ponderado de capital) mezcla ambos costos según su peso. Es la tasa mínima que deben rendir sus proyectos.',
        'Usar deuda (apalancamiento) puede aumentar el ROE cuando las cosas van bien, pero también aumenta las pérdidas y el riesgo cuando van mal.',
      ],
      ejemplo: 'Si una empresa se financia 50 % con deuda que cuesta 6 % después de impuestos y 50 % con patrimonio que cuesta 12 %, su WACC es 9 %.',
      clave: 'El apalancamiento amplifica ganancias y pérdidas.',
      quiz: [
        { q: '60 % patrimonio al 10 % y 40 % deuda al 5 % (después de impuestos). ¿WACC?', ops: ['7,5 %', '8 %', '15 %'], ok: 1, exp: '0,6 × 10 % + 0,4 × 5 % = 6 % + 2 % = 8 %.' },
      ],
    },
    {
      id: 'valoracion', titulo: '¿Cuánto vale una empresa?', min: 4,
      texto: [
        'Por múltiplos: comparas con empresas parecidas usando ratios como el PER o el EV/EBITDA.',
        'Por flujo de caja descontado: proyectas los flujos de caja futuros de la empresa y los traes a valor presente con su costo de capital.',
        'Ningún método es exacto: dependen de supuestos. Por eso los analistas publican rangos y escenarios.',
      ],
      ejemplo: 'Si empresas similares cotizan a un PER de 12 y tu empresa gana S/ 1 por acción, un valor de referencia sería S/ 12 por acción.',
      clave: 'Una valoración es tan buena como sus supuestos.',
      quiz: [
        { q: 'Empresas similares cotizan a PER 10 y la utilidad por acción es S/ 2. ¿Valor de referencia?', ops: ['S/ 5', 'S/ 12', 'S/ 20'], ok: 2, exp: '10 × 2 = S/ 20 por acción.' },
      ],
    },
    {
      id: 'gobierno', titulo: 'Dividendos y gobierno corporativo', min: 3,
      texto: [
        'Con sus utilidades, una empresa puede repartir dividendos, recomprar acciones o reinvertir para crecer. La política de dividendos explica cómo decide.',
        'El gobierno corporativo son las reglas que aseguran que la empresa se dirija pensando en todos los accionistas: directorio independiente, transparencia y trato justo a los minoritarios.',
        'La BVL reconoce a las empresas con buenas prácticas de gobierno corporativo, algo que muchos inversionistas valoran.',
      ],
      ejemplo: 'Una empresa madura con pocas oportunidades de crecimiento suele repartir más dividendos que una tecnológica joven.',
      clave: 'Buen gobierno corporativo = más confianza de los inversionistas.',
      quiz: [
        { q: '¿Qué busca el buen gobierno corporativo?', ops: ['Proteger a todos los accionistas y ser transparente', 'Pagar menos impuestos', 'Subir el precio de la acción cada día'], ok: 0, exp: 'Se trata de transparencia y trato justo a todos los accionistas.' },
      ],
    },
  ],
});


// --- Cursos añadidos: análisis técnico y economía para invertir
window.CURSOS.push(
{
  id: 'tecnico', titulo: 'Análisis técnico', desc: 'Lee gráficos como un profesional.', color: '#c2417a',
  lecciones: [
    { id: 'velas', titulo: 'Velas japonesas', min: 3,
      texto: [
        'Cada vela resume un día de negociación con cuatro precios: apertura, cierre, máximo y mínimo.',
        'El cuerpo va de la apertura al cierre. Si cerró más arriba de lo que abrió, la vela es verde (alcista); si cerró más abajo, es roja (bajista).',
        'Las líneas finas arriba y abajo se llaman mechas: muestran hasta dónde llegó el precio durante el día aunque luego regresara.',
      ],
      ejemplo: 'Si Ferreycorp abre en S/ 4.40, sube hasta S/ 4.50, baja hasta S/ 4.35 y cierra en S/ 4.45, la vela es verde, con cuerpo de 4.40 a 4.45 y mechas hasta 4.50 y 4.35.',
      clave: 'Una vela te cuenta la pelea del día entre compradores y vendedores.',
      quiz: [
        { q: '¿Qué indica una vela verde?', ops: ['Que cerró por encima de la apertura', 'Que la empresa pagó dividendos', 'Que el volumen fue bajo'], ok: 0, exp: 'Verde significa que el cierre fue mayor que la apertura.' },
        { q: '¿Qué muestran las mechas?', ops: ['El precio promedio', 'El máximo y el mínimo del día', 'La comisión'], ok: 1, exp: 'Las mechas marcan hasta dónde llegó el precio durante la sesión.' },
      ] },
    { id: 'medias', titulo: 'Tendencias y medias móviles', min: 3,
      texto: [
        'Una tendencia alcista hace máximos y mínimos cada vez más altos; una bajista, cada vez más bajos.',
        'La media móvil de 20 días es el promedio de los últimos 20 cierres. Suaviza el ruido y deja ver la dirección.',
        'Si el precio está por encima de su media de 50 días y la de 20 está sobre la de 50, muchos analistas lo leen como tendencia alcista. Cuando la media corta cruza a la larga hacia arriba, se habla de un cruce alcista.',
      ],
      ejemplo: 'Abre cualquier acción en Mercado, activa "Media 20" y "Media 50" y mira si el precio está por encima o por debajo de ellas.',
      clave: 'La tendencia es tu amiga, pero ninguna dura para siempre.',
      quiz: [
        { q: '¿Qué es la media móvil de 20 días?', ops: ['El precio más alto del mes', 'El promedio de los últimos 20 cierres', 'El dividendo de 20 días'], ok: 1, exp: 'Promedia los últimos 20 precios de cierre.' },
        { q: 'Una tendencia alcista hace…', ops: ['Mínimos cada vez más bajos', 'Máximos y mínimos cada vez más altos', 'Siempre el mismo precio'], ok: 1, exp: 'Eso define una tendencia alcista.' },
      ] },
    { id: 'soportes', titulo: 'Soportes y resistencias', min: 3,
      texto: [
        'Un soporte es un nivel donde el precio dejó de caer varias veces porque aparecieron compradores.',
        'Una resistencia es un nivel donde el precio dejó de subir porque aparecieron vendedores.',
        'Cuando el precio rompe una resistencia con fuerza, esa resistencia suele convertirse en soporte. Son zonas, no números exactos.',
      ],
      ejemplo: 'Si una acción rebotó tres veces cerca de US$ 50, ese nivel funciona como soporte. Si un día cae claramente por debajo, el soporte se rompió.',
      clave: 'Soportes y resistencias son la memoria del mercado.',
      quiz: [
        { q: '¿Qué es una resistencia?', ops: ['Un nivel donde el precio dejó de subir', 'Un impuesto', 'Un tipo de bono'], ok: 0, exp: 'En una resistencia aparecieron vendedores que frenaron la subida.' },
        { q: 'Si el precio rompe una resistencia, esta suele…', ops: ['Desaparecer del gráfico', 'Convertirse en soporte', 'Duplicarse'], ok: 1, exp: 'Es un patrón muy común en los gráficos.' },
      ] },
    { id: 'rsi', titulo: 'RSI y volumen', min: 3,
      texto: [
        'El RSI mide de 0 a 100 la fuerza de las subidas frente a las bajadas de los últimos 14 días.',
        'Por encima de 70 se dice que hay sobrecompra (subió muy rápido); por debajo de 30, sobreventa (cayó muy rápido). No es una orden de compra o venta, es una alerta.',
        'El volumen es cuántas acciones se negociaron. Un movimiento con mucho volumen tiene más convicción que uno con poco.',
      ],
      ejemplo: 'Si una acción sube 15 % en una semana con RSI de 82 y volumen bajo, la subida podría estar agotándose.',
      clave: 'Indicadores informan; no deciden por ti.',
      quiz: [
        { q: 'Un RSI de 80 sugiere…', ops: ['Sobreventa', 'Sobrecompra', 'Que la empresa quebró'], ok: 1, exp: 'Por encima de 70 se considera sobrecompra.' },
        { q: '¿Qué indica un volumen alto?', ops: ['Que el movimiento tiene más convicción', 'Que el precio es bajo', 'Nada'], ok: 0, exp: 'Muchos participantes respaldan el movimiento.' },
      ] },
    { id: 'stoploss', titulo: 'Gestiona tu riesgo', min: 3,
      texto: [
        'Un stop loss es un precio que decides de antemano para vender si la acción cae, y así limitar la pérdida.',
        'Una regla usada por muchos inversionistas: no arriesgar más del 1 % o 2 % de tu cartera en una sola operación.',
        'Antes de comprar, define por qué entras, dónde saldrías si te equivocas y cuánto esperas ganar. Si la ganancia posible no supera claramente a la pérdida posible, no vale la pena.',
      ],
      ejemplo: 'Con S/ 10 000 y una regla del 2 %, lo máximo que arriesgas por operación son S/ 200. Si tu stop está 10 % por debajo de la compra, puedes invertir hasta S/ 2 000.',
      clave: 'Primero piensa cuánto puedes perder, después cuánto puedes ganar.',
      quiz: [
        { q: '¿Para qué sirve un stop loss?', ops: ['Para limitar una pérdida', 'Para pagar menos comisión', 'Para cobrar dividendos'], ok: 0, exp: 'Vende automáticamente si el precio cae hasta el nivel que fijaste.' },
        { q: 'Con S/ 5 000 y una regla del 2 %, ¿cuánto arriesgas como máximo por operación?', ops: ['S/ 50', 'S/ 100', 'S/ 1 000'], ok: 1, exp: 'El 2 % de S/ 5 000 es S/ 100.' },
      ] },
  ],
},
{
  id: 'macro', titulo: 'Economía para invertir', desc: 'Cómo la economía mueve tus inversiones.', color: '#0a8a8a',
  lecciones: [
    { id: 'tasabcrp', titulo: 'La tasa de referencia del BCRP', min: 3,
      texto: [
        'El Banco Central de Reserva del Perú busca que la inflación se mantenga entre 1 % y 3 % al año. Su herramienta principal es la tasa de interés de referencia.',
        'Si la inflación sube, el BCRP suele subir la tasa: los créditos se encarecen, se gasta menos y los precios se calman. Si la economía se enfría, la baja.',
        'Para el inversionista, tasas altas hacen más atractivos los depósitos y los bonos nuevos; tasas bajas suelen favorecer a las acciones.',
      ],
      ejemplo: 'Cuando el BCRP bajó su tasa a mínimos históricos en 2020, los depósitos a plazo pagaban muy poco y muchas personas buscaron rentabilidad en la bolsa.',
      clave: 'Las tasas de interés son la gravedad de las inversiones.',
      quiz: [
        { q: '¿Cuál es el rango meta de inflación del BCRP?', ops: ['Entre 1 % y 3 %', 'Entre 5 % y 10 %', '0 % exacto'], ok: 0, exp: 'La meta es 2 % con un margen de un punto hacia arriba o abajo.' },
        { q: 'Si la inflación sube mucho, el BCRP normalmente…', ops: ['Baja la tasa', 'Sube la tasa', 'Imprime billetes'], ok: 1, exp: 'Subir la tasa encarece el crédito y modera los precios.' },
      ] },
    { id: 'tipocambio', titulo: 'El tipo de cambio', min: 3,
      texto: [
        'El tipo de cambio es cuántos soles cuesta un dólar. Cambia todos los días según la oferta y la demanda.',
        'Si inviertes en acciones de EE. UU., ganas o pierdes también por el dólar: si el dólar sube frente al sol, tu inversión vale más en soles.',
        'Tener parte de tu dinero en dólares diversifica: protege tu patrimonio si el sol se debilita.',
      ],
      ejemplo: 'Compraste US$ 100 en acciones con el dólar a S/ 3.70 (S/ 370). Si la acción no se mueve pero el dólar sube a S/ 3.90, tu inversión vale S/ 390.',
      clave: 'En inversiones en dólares hay dos resultados: el de la acción y el de la moneda.',
      quiz: [
        { q: 'Tienes acciones en dólares y el dólar sube frente al sol. En soles, tu inversión…', ops: ['Vale más', 'Vale menos', 'No cambia'], ok: 0, exp: 'Cada dólar se convierte en más soles.' },
        { q: '¿Por qué tener algo en dólares?', ops: ['Para diversificar la moneda', 'Porque no tiene riesgo', 'Porque paga más impuestos'], ok: 0, exp: 'Reduce la dependencia de una sola moneda.' },
      ] },
    { id: 'ciclo', titulo: 'PBI y ciclo económico', min: 3,
      texto: [
        'El PBI mide todo lo que produce un país en un año. Cuando crece, las empresas venden más y suelen ganar más.',
        'La economía se mueve en ciclos: expansión, auge, desaceleración y recesión. La bolsa suele adelantarse a esos cambios porque los inversionistas miran el futuro.',
        'Algunos sectores sufren más en las recesiones (consumo de lujo, construcción) y otros resisten mejor (alimentos, servicios públicos, salud).',
      ],
      ejemplo: 'En una recesión, una empresa de cemento como UNACEM puede vender menos, mientras que Alicorp sigue vendiendo aceite y fideos.',
      clave: 'La bolsa anticipa la economía: no espera a que lleguen las noticias.',
      quiz: [
        { q: '¿Qué mide el PBI?', ops: ['La inflación', 'Todo lo que produce un país', 'El precio del dólar'], ok: 1, exp: 'Es el valor de la producción total del país.' },
        { q: '¿Qué sector suele resistir mejor una recesión?', ops: ['Alimentos y servicios públicos', 'Autos de lujo', 'Construcción'], ok: 0, exp: 'La gente sigue comprando lo básico.' },
      ] },
    { id: 'metales', titulo: 'Cobre, oro y la bolsa peruana', min: 3,
      texto: [
        'El Perú es uno de los mayores productores de cobre, oro, plata y zinc del mundo. Por eso la minería pesa mucho en la Bolsa de Lima.',
        'Cuando sube el precio del cobre, empresas como Southern Copper suelen subir; cuando sube el oro, lo hacen las mineras auríferas como Buenaventura.',
        'Además, más exportaciones mineras traen más dólares al país, lo que suele fortalecer al sol.',
      ],
      ejemplo: 'Revisa en Mercado las acciones del sector Minería y compara cómo se movieron con las noticias del precio del cobre.',
      clave: 'Para entender la BVL, mira el precio de los metales.',
      quiz: [
        { q: 'Si sube el precio del cobre, Southern Copper probablemente…', ops: ['Suba', 'Baje', 'Deje de cotizar'], ok: 0, exp: 'Sus ingresos dependen del precio del cobre.' },
        { q: '¿Por qué la minería pesa tanto en la BVL?', ops: ['Porque el Perú es gran productor de metales', 'Por una ley que lo obliga', 'Porque no hay otras empresas'], ok: 0, exp: 'Es uno de los principales sectores de la economía peruana.' },
      ] },
    { id: 'noticias', titulo: 'Cómo leer noticias económicas', min: 2,
      texto: [
        'No todas las noticias mueven el precio. Importa más lo inesperado: si todos esperaban que el BCRP baje la tasa y la baja, el mercado casi no reacciona.',
        'Distingue hechos de opiniones. "La empresa ganó 20 % más" es un hecho; "la acción va a duplicarse" es una opinión.',
        'Desconfía de titulares alarmistas y de quien promete ganancias seguras. Revisa la fuente: la SMV publica los hechos de importancia de cada empresa.',
      ],
      ejemplo: 'Cuando una empresa peruana anuncia dividendos o resultados, lo publica primero como "hecho de importancia" en la web de la SMV.',
      clave: 'El mercado se mueve por la sorpresa, no por la noticia.',
      quiz: [
        { q: '¿Qué noticia suele mover más el precio?', ops: ['La que todos esperaban', 'La inesperada', 'Cualquiera igual'], ok: 1, exp: 'Lo esperado ya está en el precio.' },
        { q: '¿Dónde se publican los hechos de importancia de las empresas peruanas?', ops: ['En la SMV', 'En TikTok', 'En el BCRP'], ok: 0, exp: 'La SMV los publica para todos los inversionistas.' },
      ] },
  ],
});

// Programas: agrupan cursos y entregan certificado.
// recursos: [título, url, fuente]. Videos específicos (no búsquedas). libros: [título, autor, por qué leerlo].
window.PROGRAMAS = [
  { id: 'personales', titulo: 'Finanzas personales', icon: '💰', color: '#12a150', desc: 'Presupuesto, ahorro, crédito, jubilación y cómo protegerte de estafas.', cursos: ['finanzas', 'deudas', 'jubilacion', 'estafas'],
    recursos: [
      ['Fascículo 1: El presupuesto', 'https://www.youtube.com/watch?v=l-MUuhd5o38', 'Educación financiera · Financiera Siembra'],
      ['Educación financiera y ahorro seguro: claves para un futuro estable', 'https://www.youtube.com/watch?v=G-dsevhAx7s', 'Juan Carlos Chong, SBS'],
      ['¿Cómo no mezclar las finanzas del negocio con las del hogar?', 'https://www.youtube.com/watch?v=240YNG7UN3w', 'Alfonso Villanueva, SBS'],
      ['La SBS y la educación financiera', 'https://www.youtube.com/watch?v=7YnQyctsRYw', 'SBS'],
      ['Finanzas para ti (portal de la SBS)', 'https://www.sbs.gob.pe/educacion-financiera/finanzas-para-ti', 'SBS'],
    ],
    libros: [
      ['La psicología del dinero', 'Morgan Housel', 'Por qué nuestras decisiones con el dinero dependen más del comportamiento que de las matemáticas.'],
      ['El hombre más rico de Babilonia', 'George S. Clason', 'Reglas simples de ahorro contadas como parábolas. Se lee en una tarde.'],
      ['Padre rico, padre pobre', 'Robert Kiyosaki', 'La diferencia entre activos y pasivos, y por qué conviene que el dinero trabaje para ti.'],
    ] },
  { id: 'bolsa', titulo: 'Bolsa de valores', icon: '📈', color: '#2f6fb5', desc: 'Acciones, bonos, ETF, cómo invertir en el Perú, riesgo y análisis.', cursos: ['bolsa', 'bonos', 'invertir', 'estrategia', 'analisis'],
    recursos: [
      ['El mercado de valores y el rol de la SMV (para escolares)', 'https://www.youtube.com/watch?v=5ZrtXQZcX-E', 'SMV'],
      ['El mercado de valores y el rol de la SMV (con capítulos)', 'https://www.youtube.com/watch?v=1rJY_NR-OeY', 'SMV'],
      ['Cómo invertir a través de la Bolsa de Valores de Lima', 'https://www.youtube.com/watch?v=ju86sMS5nMo', 'SMV'],
      ['¿Qué hace la Bolsa de Valores de Lima?', 'https://www.youtube.com/watch?v=QElUmny4t40', 'Sumando Valores con la SMV'],
      ['¿Cuál es el rol de la SMV?', 'https://www.youtube.com/watch?v=ZQf0fil9l3I', 'Sumando Valores con la SMV'],
      ['¿Cómo orienta y educa la SMV?', 'https://www.youtube.com/watch?v=n_bMTmlzr4k', 'SMV'],
    ],
    libros: [
      ['El inversor inteligente', 'Benjamin Graham', 'El clásico de la inversión en valor que formó a Warren Buffett.'],
      ['Un paso por delante de Wall Street', 'Peter Lynch', 'Cómo encontrar buenas empresas en lo que usas todos los días.'],
      ['El pequeño libro para invertir con sentido común', 'John C. Bogle', 'Por qué los fondos indexados de bajo costo le ganan a la mayoría.'],
    ] },
  { id: 'corporativas', titulo: 'Finanzas corporativas', icon: '🏢', color: '#5b3fd6', desc: 'Estados financieros, ratios, VAN y TIR, costo de capital y valoración de empresas.', cursos: ['estados', 'decisiones'],
    recursos: [
      ['Los 4 estados financieros básicos', 'https://www.youtube.com/watch?v=ld8mBkF7F-Q', 'Contador Contado'],
      ['Estado de resultados paso a paso en Excel', 'https://www.youtube.com/watch?v=yKXwLn3LZuM', 'Contador Contado'],
      ['Cálculo de VAN y TIR en Excel', 'https://www.youtube.com/watch?v=fCLeNKZSpo0', 'Tutorial práctico'],
      ['Fórmula DuPont y rentabilidades', 'https://www.youtube.com/watch?v=pg2ui_RUvvM', 'C. Álvarez'],
      ['¿Qué es el capital de trabajo?', 'https://www.youtube.com/watch?v=sGyebiJPpSw', 'G. Worm'],
      ['Estados financieros de empresas peruanas', 'https://www.smv.gob.pe/SIMV/Frm_InformacionFinanciera?data=A70181B60967D74090DCD93C4920AA1D769614EC12', 'SMV'],
    ],
    libros: [
      ['Principios de finanzas corporativas', 'Brealey, Myers y Allen', 'El manual de referencia: VAN, costo de capital y estructura financiera.'],
      ['El análisis de estados financieros', 'Benjamin Graham y Spencer Meredith', 'Cómo leer un balance y un estado de resultados como inversionista.'],
      ['Valoración de empresas', 'McKinsey & Company (Koller, Goedhart y Wessels)', 'Cómo valorar una empresa con flujos de caja descontados.'],
    ] },
  { id: 'tecnico', titulo: 'Análisis técnico', icon: '🕯️', color: '#c2417a', desc: 'Velas japonesas, tendencias, medias móviles, soportes, RSI y gestión del riesgo.', cursos: ['tecnico'],
    recursos: [
      ['Velas japonesas: patrones y tipos', 'https://www.rankia.com/blog/bolsa-desde-cero/3648825-velas-japonesas-patrones-tipos-todo-que-necesitas-saber-para-entenderlas', 'Rankia'],
      ['¿Qué es una vela japonesa?', 'https://www.babypips.com/es/learn/forex/what-is-a-japanese-candlestick', 'BabyPips'],
    ],
    libros: [
      ['Análisis técnico de los mercados financieros', 'John J. Murphy', 'La guía de referencia: tendencias, gráficos e indicadores.'],
      ['Las velas japonesas', 'Steve Nison', 'El libro que llevó las velas japonesas a Occidente.'],
      ['Cómo ganar dinero en la bolsa', "William J. O'Neil", 'Combina análisis técnico y fundamental con reglas claras.'],
    ] },
  { id: 'macro', titulo: 'Economía para invertir', icon: '🌎', color: '#0a8a8a', desc: 'Tasa del BCRP, tipo de cambio, ciclo económico, metales y noticias.', cursos: ['macro'],
    recursos: [
      ['Cómo el Banco Central influye en la inflación', 'https://www.bcrp.gob.pe/docs/Proyeccion-Institucional/sala-economia/009-mecanismos.pdf', 'BCRP'],
      ['La instrumentación de la política monetaria', 'https://www.bcrp.gob.pe/docs/Proyeccion-Institucional/sala-economia/lecturas/sector-fiscal/lectura-pm-politica-monetaria.pdf', 'BCRP'],
      ['Folleto institucional del BCRP', 'https://www.bcrp.gob.pe/docs/sobre-el-bcrp/folleto/folleto-institucional-2.pdf', 'BCRP'],
    ],
    libros: [
      ['Economía en una lección', 'Henry Hazlitt', 'Las ideas económicas básicas explicadas en pocas páginas.'],
      ['Dominar el ciclo del mercado', 'Howard Marks', 'Cómo reconocer en qué parte del ciclo estamos.'],
      ['Principios', 'Ray Dalio', 'Las reglas de uno de los mayores inversionistas macro del mundo.'],
    ] },
];
