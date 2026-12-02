# Simulador de bolsa

App educativa para que los jóvenes aprendan a invertir en acciones peruanas con **precios reales** y **dinero ficticio**.

- **En vivo**: precios reales del día (con unos 15 minutos de retraso) que se actualizan solos cada minuto.
- **Máquina del tiempo**: empiezas hace 1 año y avanzas día a día con los cierres reales. No ves el futuro, así que decides igual que en la vida real.
- Cartera, costo promedio, comisión simulada (0,5 %, mínimo S/ 5), tipo de cambio para las acciones en dólares, historial de operaciones y un glosario.
- La cartera de cada persona se guarda en su propio navegador. No hace falta crear una cuenta.

Acciones incluidas: Credicorp (BAP), Intercorp Financial Services (IFS), Southern Copper (SCCO), Buenaventura (BVN), Ferreycorp (FERREYC1), Alicorp (ALICORC1), Unacem (UNACEMC1) y Cementos Pacasmayo (CPACASC1).

## Archivos

```
index.html      la app (lo que ve el usuario)
api/quotes.js   el servidor: trae precios e historial de 1 año y los guarda 5 minutos en caché
package.json
```

## Publicarla gratis en Vercel (unos 10 minutos)

### Opción A: con GitHub (sin usar la terminal)
1. Crea una cuenta en https://github.com y otra en https://vercel.com (puedes entrar a Vercel con tu cuenta de GitHub).
2. En GitHub crea un repositorio nuevo (por ejemplo `simulador-bolsa`) y usa **Add file → Upload files** para subir el contenido de esta carpeta (`index.html`, `package.json` y la carpeta `api`).
3. En Vercel entra a **Add New → Project**, elige el repositorio y pulsa **Deploy**. No hay que cambiar ninguna configuración.
4. Vercel te da un enlace del tipo `https://simulador-bolsa.vercel.app`. Ese enlace es el que compartes.

Cada vez que cambies un archivo en GitHub, Vercel vuelve a publicar la app solo.

### Opción B: con la terminal
Instala Node.js (https://nodejs.org), abre una terminal en esta carpeta y ejecuta:

```
npx vercel          # la primera vez te pide iniciar sesión; publica una versión de prueba
npx vercel --prod   # publica la versión final
```

Para probarla en tu computadora antes de publicar, usa `npx vercel dev` y abre http://localhost:3000.

> Si abres `index.html` con doble clic no va a cargar precios, porque necesita el servidor (`/api/quotes`).

## Cambiar las acciones

Edita la lista `STOCKS` al inicio de `api/quotes.js`. Las acciones de la BVL llevan el sufijo `.LM` en Yahoo Finance (por ejemplo `FERREYC1.LM`) y las que cotizan en Nueva York van sin sufijo (`BAP`). Si una acción no carga, la app sigue funcionando con las demás y lo avisa en el panel **Mercado**.

## Sobre la fuente de precios

Los precios vienen del servicio de gráficos de Yahoo Finance, que es **gratuito pero no oficial**: puede cambiar o limitar el acceso sin aviso. Para un proyecto más formal (por ejemplo, con un colegio o una institución), lo recomendable es pasar a una API con licencia que cubra la BVL, como el plan Grow de Twelve Data (desde US$ 29 al mes, con descuento para estudiantes y educadores). Solo habría que cambiar la función `chart()` en `api/quotes.js`.

Los precios son de fines educativos y no constituyen una recomendación de inversión.
