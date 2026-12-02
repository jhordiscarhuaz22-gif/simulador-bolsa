// Catálogo de instrumentos que se muestran en Mercado.
// id: el código que ve el usuario. y: el símbolo en Yahoo Finance. cur: moneda en que cotiza.
// Las acciones de la BVL llevan su moneda fija porque Yahoo a veces la informa mal.
export const CATALOGO = [
  // Bolsa de Valores de Lima
  { id: 'BAP', y: 'BAP', nm: 'Credicorp', sec: 'Financiero', cat: 'lima', cur: 'USD' },
  { id: 'IFS', y: 'IFS', nm: 'Intercorp Financial Services', sec: 'Financiero', cat: 'lima', cur: 'USD' },
  { id: 'BBVAC1', y: 'BBVAC1.LM', nm: 'BBVA Perú', sec: 'Financiero', cat: 'lima', cur: 'PEN' },
  { id: 'CREDITC1', y: 'CREDITC1.LM', nm: 'Banco de Crédito del Perú', sec: 'Financiero', cat: 'lima', cur: 'PEN' },
  { id: 'SCOTIAC1', y: 'SCOTIAC1.LM', nm: 'Scotiabank Perú', sec: 'Financiero', cat: 'lima', cur: 'PEN' },
  { id: 'SCCO', y: 'SCCO', nm: 'Southern Copper', sec: 'Minería', cat: 'lima', cur: 'USD' },
  { id: 'BVN', y: 'BVN', nm: 'Buenaventura', sec: 'Minería', cat: 'lima', cur: 'USD' },
  { id: 'CVERDEC1', y: 'CVERDEC1.LM', nm: 'Sociedad Minera Cerro Verde', sec: 'Minería', cat: 'lima', cur: 'USD' },
  { id: 'MINSURI1', y: 'MINSURI1.LM', nm: 'Minsur', sec: 'Minería', cat: 'lima', cur: 'PEN' },
  { id: 'VOLCABC1', y: 'VOLCABC1.LM', nm: 'Volcan Compañía Minera', sec: 'Minería', cat: 'lima', cur: 'PEN' },
  { id: 'NEXAPEC1', y: 'NEXAPEC1.LM', nm: 'Nexa Resources Perú', sec: 'Minería', cat: 'lima', cur: 'PEN' },
  { id: 'FERREYC1', y: 'FERREYC1.LM', nm: 'Ferreycorp', sec: 'Industrial', cat: 'lima', cur: 'PEN' },
  { id: 'SIDERC1', y: 'SIDERC1.LM', nm: 'Siderperú', sec: 'Industrial', cat: 'lima', cur: 'PEN' },
  { id: 'CORAREI1', y: 'CORAREI1.LM', nm: 'Corporación Aceros Arequipa', sec: 'Industrial', cat: 'lima', cur: 'PEN' },
  { id: 'AENZAC1', y: 'AENZAC1.LM', nm: 'Aenza', sec: 'Construcción', cat: 'lima', cur: 'PEN' },
  { id: 'UNACEMC1', y: 'UNACEMC1.LM', nm: 'Unacem', sec: 'Construcción', cat: 'lima', cur: 'PEN' },
  { id: 'CPACASC1', y: 'CPACASC1.LM', nm: 'Cementos Pacasmayo', sec: 'Construcción', cat: 'lima', cur: 'PEN' },
  { id: 'ALICORC1', y: 'ALICORC1.LM', nm: 'Alicorp', sec: 'Consumo', cat: 'lima', cur: 'PEN' },
  { id: 'BACKUSI1', y: 'BACKUSI1.LM', nm: 'Backus', sec: 'Consumo', cat: 'lima', cur: 'PEN' },
  { id: 'INRETC1', y: 'INRETC1.LM', nm: 'InRetail Perú', sec: 'Consumo', cat: 'lima', cur: 'USD' },
  { id: 'CASAGRC1', y: 'CASAGRC1.LM', nm: 'Casa Grande', sec: 'Agroindustria', cat: 'lima', cur: 'PEN' },
  { id: 'ENGIEC1', y: 'ENGIEC1.LM', nm: 'Engie Energía Perú', sec: 'Energía', cat: 'lima', cur: 'PEN' },
  { id: 'LUSURC1', y: 'LUSURC1.LM', nm: 'Luz del Sur', sec: 'Energía', cat: 'lima', cur: 'PEN' },
  { id: 'RELAPAC1', y: 'RELAPAC1.LM', nm: 'Refinería La Pampilla', sec: 'Energía', cat: 'lima', cur: 'PEN' },
  { id: 'GBVLAC1', y: 'GBVLAC1.LM', nm: 'Grupo BVL', sec: 'Financiero', cat: 'lima', cur: 'PEN' },

  // Estados Unidos: empresas conocidas
  { id: 'AAPL', y: 'AAPL', nm: 'Apple', sec: 'Tecnología', cat: 'eeuu', cur: 'USD' },
  { id: 'MSFT', y: 'MSFT', nm: 'Microsoft', sec: 'Tecnología', cat: 'eeuu', cur: 'USD' },
  { id: 'NVDA', y: 'NVDA', nm: 'Nvidia', sec: 'Tecnología', cat: 'eeuu', cur: 'USD' },
  { id: 'GOOGL', y: 'GOOGL', nm: 'Alphabet (Google)', sec: 'Tecnología', cat: 'eeuu', cur: 'USD' },
  { id: 'AMZN', y: 'AMZN', nm: 'Amazon', sec: 'Consumo', cat: 'eeuu', cur: 'USD' },
  { id: 'META', y: 'META', nm: 'Meta (Facebook, Instagram, WhatsApp)', sec: 'Tecnología', cat: 'eeuu', cur: 'USD' },
  { id: 'TSLA', y: 'TSLA', nm: 'Tesla', sec: 'Automotriz', cat: 'eeuu', cur: 'USD' },
  { id: 'NFLX', y: 'NFLX', nm: 'Netflix', sec: 'Entretenimiento', cat: 'eeuu', cur: 'USD' },
  { id: 'DIS', y: 'DIS', nm: 'Disney', sec: 'Entretenimiento', cat: 'eeuu', cur: 'USD' },
  { id: 'KO', y: 'KO', nm: 'Coca-Cola', sec: 'Consumo', cat: 'eeuu', cur: 'USD' },
  { id: 'MCD', y: 'MCD', nm: "McDonald's", sec: 'Consumo', cat: 'eeuu', cur: 'USD' },
  { id: 'SBUX', y: 'SBUX', nm: 'Starbucks', sec: 'Consumo', cat: 'eeuu', cur: 'USD' },
  { id: 'NKE', y: 'NKE', nm: 'Nike', sec: 'Consumo', cat: 'eeuu', cur: 'USD' },
  { id: 'JPM', y: 'JPM', nm: 'JPMorgan Chase', sec: 'Financiero', cat: 'eeuu', cur: 'USD' },
  { id: 'V', y: 'V', nm: 'Visa', sec: 'Financiero', cat: 'eeuu', cur: 'USD' },
  { id: 'FCX', y: 'FCX', nm: 'Freeport-McMoRan (cobre)', sec: 'Minería', cat: 'eeuu', cur: 'USD' },

  // Fondos cotizados (ETF) de acciones
  { id: 'VOO', y: 'VOO', nm: 'Vanguard S&P 500 (500 empresas de EE. UU.)', sec: 'ETF de acciones', cat: 'etf', cur: 'USD' },
  { id: 'QQQ', y: 'QQQ', nm: 'Invesco QQQ (Nasdaq 100, tecnología)', sec: 'ETF de acciones', cat: 'etf', cur: 'USD' },
  { id: 'EPU', y: 'EPU', nm: 'iShares MSCI Peru (empresas peruanas)', sec: 'ETF de acciones', cat: 'etf', cur: 'USD' },
  { id: 'VT', y: 'VT', nm: 'Vanguard Total World (todo el mundo)', sec: 'ETF de acciones', cat: 'etf', cur: 'USD' },
  { id: 'GLD', y: 'GLD', nm: 'SPDR Gold (oro)', sec: 'ETF de materias primas', cat: 'etf', cur: 'USD' },

  // Bonos (fondos de bonos con precio diario)
  { id: 'SHY', y: 'SHY', nm: 'Bonos del Tesoro de EE. UU. 1 a 3 años', sec: 'Bonos de gobierno · corto plazo', cat: 'bonos', cur: 'USD' },
  { id: 'IEF', y: 'IEF', nm: 'Bonos del Tesoro de EE. UU. 7 a 10 años', sec: 'Bonos de gobierno · mediano plazo', cat: 'bonos', cur: 'USD' },
  { id: 'TLT', y: 'TLT', nm: 'Bonos del Tesoro de EE. UU. más de 20 años', sec: 'Bonos de gobierno · largo plazo', cat: 'bonos', cur: 'USD' },
  { id: 'BND', y: 'BND', nm: 'Vanguard Total Bond (todo el mercado de bonos de EE. UU.)', sec: 'Bonos diversificados', cat: 'bonos', cur: 'USD' },
  { id: 'LQD', y: 'LQD', nm: 'Bonos corporativos de alta calidad', sec: 'Bonos de empresas', cat: 'bonos', cur: 'USD' },
  { id: 'HYG', y: 'HYG', nm: 'Bonos corporativos de alto rendimiento', sec: 'Bonos de empresas · más riesgo', cat: 'bonos', cur: 'USD' },
  { id: 'EMB', y: 'EMB', nm: 'Bonos de países emergentes (incluye Perú)', sec: 'Bonos de gobiernos emergentes', cat: 'bonos', cur: 'USD' },
];

export const POR_ID = Object.fromEntries(CATALOGO.map((c) => [c.id, c]));
