# Carhuaz Invest

Simulador de bolsa

App educativa tipo bróker (como Trii o Hapi) para que los jóvenes aprendan a invertir en acciones peruanas con **precios reales** y **dinero ficticio**.

- **Cuenta propia**: registro e inicio de sesión con correo y contraseña. Cada persona recibe S/ 10 000 ficticios.
- **Mercado**: 8 acciones (Credicorp, Intercorp, Southern Copper, Buenaventura, Ferreycorp, Alicorp, Unacem y Cementos Pacasmayo) con precios reales con unos 15 minutos de retraso, gráfico de hasta 1 año y datos clave.
- **Órdenes de compra y venta** con comisión simulada (0,5 %, mínimo S/ 5) y tipo de cambio real para las acciones en dólares.
- **Cartera**: valor total, efectivo, ganancia no realizada, reparto del dinero y la evolución del valor de la cuenta.
- **Historial**: todas las operaciones por día, ganancia realizada y comisiones pagadas.
- **Aprende**: 6 cursos y 20 lecciones cortas de finanzas personales y bolsa, con preguntas y avance guardado.
- Se instala en el celular desde el navegador (Agregar a pantalla principal).

## Cómo está hecha

```
index.html            la app (una sola página)
lecciones.js          contenido de la sección Aprende
config.js             dirección y clave pública de Supabase
api/quotes.js         función de Vercel que trae precios reales (Yahoo Finance) con 5 min de caché
supabase/schema.sql   tablas, reglas de seguridad y funciones de la base de datos
manifest.webmanifest  datos para instalarla como app
```

- **Hosting**: Vercel. Cada cambio en GitHub se publica solo.
- **Cuentas y datos**: Supabase (Auth + Postgres). Cada usuario solo puede leer sus propios datos (RLS) y todas las compras y ventas pasan por la función `operar`, que valida saldo y cantidades en el servidor.

## Notas

- La fuente de precios (Yahoo Finance) es gratuita pero no oficial; puede cambiar sin aviso.
- El precio de cada orden lo envía la app. Para un concurso con premios conviene validar el precio en el servidor.
- Contenido educativo general; no es asesoría financiera.
