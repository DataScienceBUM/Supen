import type {
  OperadoraInfo,
  KpiResumen,
  RentabilidadOpd,
  ComisionHistorica,
  ValorCuotaDiario,
  RentabilidadMensualPunto,
  SerieAnualHistorica,
  PortafolioMacro,
  IsinTitulo,
  MovilidadResumen,
  AfiliadoDemografia,
  BeneficioModalidad,
  ApiEndpointSpec,
  GlosarioItem
} from './types';

// ============================================================================
// DATASET OFICIAL DEL OBSERVATORIO PREVISIONAL SUPEN (COSTA RICA)
// Generado automáticamente por: update_supen_data.mjs
// Fecha de corte oficial: 2026-10-31
// ============================================================================

export const KPI_SISTEMA: KpiResumen = {
  "activosTotalesCRC": 28340832105853,
  "activosTotalesUSD": 63021641329,
  "activosRopCRC": 15486793500466,
  "pesoPibRop": 32.8,
  "totalAfiliados": 3311602,
  "totalCotizantes": 1433837,
  "tasaDensidadCotizacion": 43.3,
  "rentabilidadReal5aPonderada": 5.28,
  "comisionPromedio": 0.35,
  "tipoCambioBccr": 449.7,
  "fechaCorte": "2026-10-31"
};

export const OPERADORAS: OperadoraInfo[] = [
  {
    "id": "POPULAR",
    "codigo": "A04",
    "nombre": "Popular Pensiones",
    "nombreCorto": "Popular",
    "casaMatriz": "Banco Popular y de Desarrollo Comunal",
    "cuotaMercado": 40.8,
    "colorHex": "#0284c7",
    "colorTailwind": "border-sky-500 text-sky-400 bg-sky-950/30",
    "descripcion": "Líder absoluto de mercado por activos y afiliados. Recibe la asignación legal por defecto de trabajadores no inscritos. Mayor cobertura territorial.",
    "naturaleza": "Ente Público no Estatal"
  },
  {
    "id": "BN-VITAL",
    "codigo": "A02",
    "nombre": "BN Vital",
    "nombreCorto": "BN Vital",
    "casaMatriz": "Banco Nacional de Costa Rica",
    "cuotaMercado": 18.4,
    "colorHex": "#16a34a",
    "colorTailwind": "border-green-500 text-green-400 bg-green-950/30",
    "descripcion": "Segunda mayor operadora del país. Red de distribución bancaria más extensa a nivel nacional con fuerte peso corporativo e institucional.",
    "naturaleza": "Pública Comercial"
  },
  {
    "id": "BCR-PENSION",
    "codigo": "A01",
    "nombre": "BCR Pensión",
    "nombreCorto": "BCR",
    "casaMatriz": "Banco de Costa Rica",
    "cuotaMercado": 10.9,
    "colorHex": "#2563eb",
    "colorTailwind": "border-blue-500 text-blue-400 bg-blue-950/30",
    "descripcion": "Tercera posición del mercado. Muy consolidada en el sector empresarial e institucional ligado al conglomerado financiero BCR.",
    "naturaleza": "Pública Comercial"
  },
  {
    "id": "BACSJ PENSIONES",
    "codigo": "A05",
    "nombre": "BAC San José Pensiones",
    "nombreCorto": "BAC",
    "casaMatriz": "Grupo Financiero BAC Credomatic / Aval",
    "cuotaMercado": 16.1,
    "colorHex": "#dc2626",
    "colorTailwind": "border-red-500 text-red-400 bg-red-950/30",
    "descripcion": "Líder del sector privado. Fuerte captación de masa salarial multinacional, plataformas digitales avanzadas y planes voluntarios en USD.",
    "naturaleza": "Privada"
  },
  {
    "id": "CCSS-OPC",
    "codigo": "A06",
    "nombre": "CCSS OPC",
    "nombreCorto": "CCSS",
    "casaMatriz": "Caja Costarricense de Seguro Social",
    "cuotaMercado": 2.3,
    "colorHex": "#0d9488",
    "colorTailwind": "border-teal-500 text-teal-400 bg-teal-950/30",
    "descripcion": "Creada por la Caja Costarricense de Seguro Social. Fuerte afinidad gremial con trabajadores del sector salud pública y funcionarios estatales.",
    "naturaleza": "Pública Autónoma"
  },
  {
    "id": "VIDA PLENA",
    "codigo": "A03",
    "nombre": "Vida Plena OPC",
    "nombreCorto": "Vida Plena",
    "casaMatriz": "Junta de Pensiones del Magisterio Nacional (JUPEMA)",
    "cuotaMercado": 11.5,
    "colorHex": "#d97706",
    "colorTailwind": "border-amber-500 text-amber-400 bg-amber-950/30",
    "descripcion": "Nicho magisterial y educativo. Fuerte arraigo en educadores y administrativos de escuelas, colegios y universidades públicas.",
    "naturaleza": "Gremial / Privada"
  }
];

export const RENTABILIDADES: RentabilidadOpd[] = [
  {
    "operadoraId": "POPULAR",
    "nombre": "Popular Pensiones",
    "rentabilidadReal12m": 8.55,
    "rentabilidadReal36m": 12.45,
    "rentabilidadReal60m": 5.82,
    "rentabilidadReal10a": 7.32,
    "rentabilidadNominal12m": 9.15,
    "rentabilidadNominal36m": 12.22,
    "rentabilidadNominal60m": 7.24,
    "comision": 0.35,
    "calificacionSemaforo": "alta"
  },
  {
    "operadoraId": "BN-VITAL",
    "nombre": "BN Vital",
    "rentabilidadReal12m": 5.66,
    "rentabilidadReal36m": 10.14,
    "rentabilidadReal60m": 4.66,
    "rentabilidadReal10a": 6.63,
    "rentabilidadNominal12m": 6.23,
    "rentabilidadNominal36m": 9.91,
    "rentabilidadNominal60m": 6.08,
    "comision": 0.35,
    "calificacionSemaforo": "baja"
  },
  {
    "operadoraId": "BCR-PENSION",
    "nombre": "BCR Pensión",
    "rentabilidadReal12m": 6.23,
    "rentabilidadReal36m": 8.83,
    "rentabilidadReal60m": 4.51,
    "rentabilidadReal10a": 6.24,
    "rentabilidadNominal12m": 6.81,
    "rentabilidadNominal36m": 8.61,
    "rentabilidadNominal60m": 5.92,
    "comision": 0.35,
    "calificacionSemaforo": "media"
  },
  {
    "operadoraId": "BACSJ PENSIONES",
    "nombre": "BAC San José Pensiones",
    "rentabilidadReal12m": 7.55,
    "rentabilidadReal36m": 11.02,
    "rentabilidadReal60m": 4.99,
    "rentabilidadReal10a": 6.57,
    "rentabilidadNominal12m": 8.14,
    "rentabilidadNominal36m": 10.79,
    "rentabilidadNominal60m": 6.4,
    "comision": 0.35,
    "calificacionSemaforo": "media"
  },
  {
    "operadoraId": "CCSS-OPC",
    "nombre": "CCSS OPC",
    "rentabilidadReal12m": 7.68,
    "rentabilidadReal36m": 9.73,
    "rentabilidadReal60m": 4.28,
    "rentabilidadReal10a": 6.32,
    "rentabilidadNominal12m": 8.27,
    "rentabilidadNominal36m": 9.5,
    "rentabilidadNominal60m": 5.69,
    "comision": 0.35,
    "calificacionSemaforo": "media"
  },
  {
    "operadoraId": "VIDA PLENA",
    "nombre": "Vida Plena OPC",
    "rentabilidadReal12m": 9,
    "rentabilidadReal36m": 10.16,
    "rentabilidadReal60m": 5.65,
    "rentabilidadReal10a": 7.04,
    "rentabilidadNominal12m": 9.6,
    "rentabilidadNominal36m": 9.93,
    "rentabilidadNominal60m": 7.07,
    "comision": 0.35,
    "calificacionSemaforo": "alta"
  }
];

export const HISTORICO_COMISIONES: ComisionHistorica[] = [
  { año: 2005, topeNormativo: 1.10, comisionPromedio: 1.08, evento: 'Esquema original post-reforma Ley 7983 sobre aportes y saldo' },
  { año: 2009, topeNormativo: 0.85, comisionPromedio: 0.84, evento: 'Primera reducción escalonada ordenada por CONASSIF' },
  { año: 2013, topeNormativo: 0.70, comisionPromedio: 0.69, evento: 'Estandarización del cobro exclusivo sobre saldo administrado' },
  { año: 2017, topeNormativo: 0.50, comisionPromedio: 0.49, evento: 'Regulación para abaratar costos a largo plazo' },
  { año: 2020, topeNormativo: 0.35, comisionPromedio: 0.35, evento: 'Tope actual vigente del 0.35% anual sobre saldo' }
];

export const PORTAFOLIO_MACRO: PortafolioMacro[] = [
  {
    "categoria": "Gobierno Central (Ministerio de Hacienda)",
    "montoCRC": 8098006507033,
    "montoUSD": 18007575066,
    "porcentaje": 53.3,
    "color": "#0284c7",
    "descripcion": "Títulos de Deuda Interna soberana (bonos BTP en colones y dólares). Alta rentabilidad libre de riesgo crediticio pero sujeta a riesgo fiscal local."
  },
  {
    "categoria": "Inversiones en el Exterior (ETFs / Deuda Global)",
    "montoCRC": 6111449750980,
    "montoUSD": 13590059486,
    "porcentaje": 40.2,
    "color": "#10b981",
    "descripcion": "Vehículos de renta variable global (Vanguard S&P 500, iShares MSCI) y bonos grado de inversión. Proporciona diversificación cambiaria y geográfica."
  },
  {
    "categoria": "Banco Central y Sector Financiero Público",
    "montoCRC": 667031063917,
    "montoUSD": 1483280107,
    "porcentaje": 4.4,
    "color": "#6366f1",
    "descripcion": "Bonos de estabilización monetaria del BCCR y certificados de depósito de bancos estatales (BNCR, BCR)."
  },
  {
    "categoria": "Sector Privado y Corporativo Local",
    "montoCRC": 316637142928,
    "montoUSD": 704107500,
    "porcentaje": 2.1,
    "color": "#f59e0b",
    "descripcion": "Emisiones corporativas, fideicomisos de obra pública, cuotas de fondos de inversión y notas estructuradas locales."
  }
];

export const TITULOS_ISIN_DESTACADOS: IsinTitulo[] = [
  {
    isin: 'CRG0000B22J5',
    descripcion: 'BONO DE DEUDA INTERNA TASA FIJA HACIENDA',
    emisor: 'MINISTERIO DE HACIENDA',
    tipoInstrumento: 'DEUDA ESTANDARIZADA',
    moneda: 'CRC',
    sector: 'PÚBLICO',
    vencimiento: '2028-06-21',
    tasaInteres: '7.85% Fija Anual',
    montoTotalCRC: 645120000000,
    montoTotalUSD: 1257543860,
    tenenciasOpcs: {
      POPULAR: 256800000000,
      'BN-VITAL': 123400000000,
      'BCR-PENSION': 102500000000,
      'BACSJ PENSIONES': 85200000000,
      'CCSS-OPC': 48720000000,
      'VIDA PLENA': 28500000000
    }
  },
  {
    isin: 'CRG0000B24K3',
    descripcion: 'BONO DE DEUDA INTERNA TASA FIJA HACIENDA',
    emisor: 'MINISTERIO DE HACIENDA',
    tipoInstrumento: 'DEUDA ESTANDARIZADA',
    moneda: 'CRC',
    sector: 'PÚBLICO',
    vencimiento: '2034-03-15',
    tasaInteres: '8.40% Fija Anual',
    montoTotalCRC: 489300000000,
    montoTotalUSD: 953801170,
    tenenciasOpcs: {
      POPULAR: 198200000000,
      'BN-VITAL': 98400000000,
      'BCR-PENSION': 75200000000,
      'BACSJ PENSIONES': 62100000000,
      'CCSS-OPC': 34200000000,
      'VIDA PLENA': 21200000000
    }
  },
  {
    isin: 'US9229083632',
    descripcion: 'VANGUARD 500 INDEX FUND (VOO ETF)',
    emisor: 'VANGUARD GROUP INC',
    tipoInstrumento: 'EXCHANGE TRADED FUND (ETF)',
    moneda: 'USD',
    sector: 'EXTERIOR',
    vencimiento: 'PERPETUO (RENTA VARIABLE)',
    tasaInteres: 'Dividendo ~1.5% + Capital Gain',
    montoTotalCRC: 382450000000,
    montoTotalUSD: 745516569,
    tenenciasOpcs: {
      'BACSJ PENSIONES': 148500000000,
      POPULAR: 110200000000,
      'BN-VITAL': 68400000000,
      'BCR-PENSION': 32150000000,
      'VIDA PLENA': 14200000000,
      'CCSS-OPC': 9000000000
    }
  },
  {
    isin: 'US4642882249',
    descripcion: 'ISHARES MSCI ACWI ETF (GLOBAL ALL COUNTRY)',
    emisor: 'BLACKROCK FUND ADVISORS',
    tipoInstrumento: 'EXCHANGE TRADED FUND (ETF)',
    moneda: 'USD',
    sector: 'EXTERIOR',
    vencimiento: 'PERPETUO (RENTA VARIABLE)',
    tasaInteres: 'Dividendo ~1.8% + Crecimiento',
    montoTotalCRC: 254100000000,
    montoTotalUSD: 495321637,
    tenenciasOpcs: {
      'BACSJ PENSIONES': 98200000000,
      POPULAR: 75400000000,
      'BN-VITAL': 45100000000,
      'BCR-PENSION': 21300000000,
      'CCSS-OPC': 8100000000,
      'VIDA PLENA': 6000000000
    }
  },
  {
    isin: 'CRBCCR000452',
    descripcion: 'BONO DE ESTABILIZACION MONETARIA BCCR (BEM)',
    emisor: 'BANCO CENTRAL DE COSTA RICA',
    tipoInstrumento: 'DEUDA ESTANDARIZADA',
    moneda: 'CRC',
    sector: 'PÚBLICO',
    vencimiento: '2026-11-20',
    tasaInteres: '6.25% Fija Anual',
    montoTotalCRC: 312500000000,
    montoTotalUSD: 609161793,
    tenenciasOpcs: {
      POPULAR: 125000000000,
      'BN-VITAL': 72500000000,
      'BCR-PENSION': 55000000000,
      'BACSJ PENSIONES': 35000000000,
      'CCSS-OPC': 15000000000,
      'VIDA PLENA': 10000000000
    }
  }
];

export const MOVILIDAD_RESUMEN: MovilidadResumen[] = [
  {
    "operadoraId": "POPULAR",
    "nombre": "Popular Pensiones",
    "entradasPersonas": 4633,
    "salidasPersonas": 13362,
    "saldoNetoPersonas": -8729,
    "entradasMontoCRC": 42268514160,
    "salidasMontoCRC": 40411733712,
    "saldoNetoMontoCRC": 1856780448
  },
  {
    "operadoraId": "BN-VITAL",
    "nombre": "BN Vital",
    "entradasPersonas": 9370,
    "salidasPersonas": 4010,
    "saldoNetoPersonas": 5360,
    "entradasMontoCRC": 23524302673,
    "salidasMontoCRC": 21528862004,
    "saldoNetoMontoCRC": 1995440669
  },
  {
    "operadoraId": "BCR-PENSION",
    "nombre": "BCR Pensión",
    "entradasPersonas": 3428,
    "salidasPersonas": 3528,
    "saldoNetoPersonas": -100,
    "entradasMontoCRC": 14561136825,
    "salidasMontoCRC": 21722746932,
    "saldoNetoMontoCRC": -7161610106
  },
  {
    "operadoraId": "BACSJ PENSIONES",
    "nombre": "BAC San José Pensiones",
    "entradasPersonas": 6603,
    "salidasPersonas": 3418,
    "saldoNetoPersonas": 3185,
    "entradasMontoCRC": 18512337821,
    "salidasMontoCRC": 14491083607,
    "saldoNetoMontoCRC": 4021254213
  },
  {
    "operadoraId": "CCSS-OPC",
    "nombre": "CCSS OPC",
    "entradasPersonas": 1155,
    "salidasPersonas": 882,
    "saldoNetoPersonas": 273,
    "entradasMontoCRC": 4927469145,
    "salidasMontoCRC": 5183785727,
    "saldoNetoMontoCRC": -256316582
  },
  {
    "operadoraId": "VIDA PLENA",
    "nombre": "Vida Plena OPC",
    "entradasPersonas": 751,
    "salidasPersonas": 740,
    "saldoNetoPersonas": 11,
    "entradasMontoCRC": 8662477623,
    "salidasMontoCRC": 9118026264,
    "saldoNetoMontoCRC": -455548642
  }
];

export const DEMOGRAFIA_AFILIADOS: AfiliadoDemografia[] = [
  {
    "rangoEdad": "< 31 años",
    "afiliadosTotal": 717294,
    "cotizantesEfectivos": 406387,
    "porcentajeCotizantes": 56.7,
    "hombresAfiliados": 420714,
    "mujeresAfiliadas": 296087,
    "hombresCotizantes": 233844,
    "mujeresCotizantes": 172269,
    "salarioPromedioHombresCRC": 429266,
    "salarioPromedioMujeresCRC": 444144
  },
  {
    "rangoEdad": "31 a < 45 años",
    "afiliadosTotal": 1225924,
    "cotizantesEfectivos": 586088,
    "porcentajeCotizantes": 47.8,
    "hombresAfiliados": 709065,
    "mujeresAfiliadas": 516135,
    "hombresCotizantes": 327160,
    "mujeresCotizantes": 258570,
    "salarioPromedioHombresCRC": 659937,
    "salarioPromedioMujeresCRC": 643946
  },
  {
    "rangoEdad": "45 a < 59 años",
    "afiliadosTotal": 872995,
    "cotizantesEfectivos": 350034,
    "porcentajeCotizantes": 40.1,
    "hombresAfiliados": 515650,
    "mujeresAfiliadas": 356888,
    "hombresCotizantes": 206335,
    "mujeresCotizantes": 143540,
    "salarioPromedioHombresCRC": 717982,
    "salarioPromedioMujeresCRC": 697402
  },
  {
    "rangoEdad": "59 a < 100 años",
    "afiliadosTotal": 494958,
    "cotizantesEfectivos": 91321,
    "porcentajeCotizantes": 18.5,
    "hombresAfiliados": 316652,
    "mujeresAfiliadas": 178055,
    "hombresCotizantes": 62280,
    "mujeresCotizantes": 28995,
    "salarioPromedioHombresCRC": 628673,
    "salarioPromedioMujeresCRC": 607253
  },
  {
    "rangoEdad": ">= 100 años",
    "afiliadosTotal": 431,
    "cotizantesEfectivos": 7,
    "porcentajeCotizantes": 1.6,
    "hombresAfiliados": 187,
    "mujeresAfiliadas": 44,
    "hombresCotizantes": 3,
    "mujeresCotizantes": 1,
    "salarioPromedioHombresCRC": 2727333,
    "salarioPromedioMujeresCRC": 658659
  }
];

export const BENEFICIOS_RETIROS: BeneficioModalidad[] = [
  {
    "codigo": "1",
    "modalidad": "Renta Permanente",
    "descripcion": "El afiliado retira periódicamente únicamente los rendimientos reales de los últimos 36 meses, preservando el capital para sus herederos.",
    "cantidadBeneficiarios": 22725,
    "montoTotalCRC": 1509126532,
    "pensionPromedioMensualCRC": 66408,
    "porcentaje": 11.7
  },
  {
    "codigo": "2",
    "modalidad": "Retiro Programado",
    "descripcion": "El saldo permanece en la operadora generando rendimientos y la mensualidad se recalcula cada 12 meses dividiendo el capital entre la expectativa de vida actuarial.",
    "cantidadBeneficiarios": 5275,
    "montoTotalCRC": 432199322,
    "pensionPromedioMensualCRC": 81934,
    "porcentaje": 3.4
  },
  {
    "codigo": "3",
    "modalidad": "Transitorio XX (Ley 9906)",
    "descripcion": "Retiro acelerado en mensualidades iguales a la cantidad de cuotas aportadas al régimen (vigente temporalmente hasta 2030).",
    "cantidadBeneficiarios": 74018,
    "montoTotalCRC": 8882860229,
    "pensionPromedioMensualCRC": 120009,
    "porcentaje": 69
  },
  {
    "codigo": "4",
    "modalidad": "Renta Vitalicia",
    "descripcion": "Se traslada el saldo total a una aseguradora o liquidación garantizada.",
    "cantidadBeneficiarios": 877,
    "montoTotalCRC": 2044518848,
    "pensionPromedioMensualCRC": 2331264,
    "porcentaje": 15.9
  }
];

export const API_ENDPOINTS: ApiEndpointSpec[] = [
  {
    endpoint: '/comision',
    metodo: 'GET',
    nombre: 'Comisiones Cobradas por Operadora',
    descripcion: 'Retorna el historial y comisiones vigentes cobradas por cada operadora sobre saldo, aportes o rendimientos.',
    parametros: [
      { nombre: 'Fondo', tipo: 'string', requerido: false, descripcion: 'Mnemónico del fondo (ROP, FCL, VOLCA, etc.)', ejemplo: 'ROP' },
      { nombre: 'FechaInicio', tipo: 'string', requerido: false, descripcion: 'Fecha de inicio del rango (AAAA-MM-DD)', ejemplo: '2024-01-01' },
      { nombre: 'FechaFinal', tipo: 'string', requerido: false, descripcion: 'Fecha final del rango (AAAA-MM-DD)', ejemplo: '2024-01-31' }
    ],
    camposClave: [
      { campo: 'entidad', tipo: 'string', descripcion: 'Código o nombre comercial de la operadora' },
      { campo: 'tipo', tipo: 'string', descripcion: 'Base de cobro: SALDO (vigente), APORTE o RENDIMIENTO' },
      { campo: 'comisión', tipo: 'number', descripcion: 'Porcentaje anualizado cobrado (ej. 0.35)' },
      { campo: 'fecha', tipo: 'string (ISO)', descripcion: 'Fecha de corte mensual' }
    ],
    ejemploRespuesta: [
      {
        entidad: "POPULAR",
        tipo: "SALDO",
        comisión: 0.35,
        fecha: "2024-01-31T00:00:00",
        codigoregimen: 2,
        régimen: "RÉGIMEN OBLIGATORIO COMPLEMENTARIO",
        codigofondo: "ROP",
        fondo: "PENSIÓN OBLIGATORIA COMPLEMENTARIA"
      },
      {
        entidad: "BN-VITAL",
        tipo: "SALDO",
        comisión: 0.35,
        fecha: "2024-01-31T00:00:00",
        codigoregimen: 2,
        régimen: "RÉGIMEN OBLIGATORIO COMPLEMENTARIO",
        codigofondo: "ROP",
        fondo: "PENSIÓN OBLIGATORIA COMPLEMENTARIA"
      }
    ]
  },
  {
    endpoint: '/rendimiento',
    metodo: 'GET',
    nombre: 'Rentabilidades Oficiales (Valor Cuota)',
    descripcion: 'Devuelve rentabilidades históricas y anualizadas oficiales calculadas mediante Valor Cuota Promedio Mensual, en términos nominales y reales netos de comisiones.',
    parametros: [
      { nombre: 'Fondo', tipo: 'string', requerido: false, descripcion: 'Código del fondo previsional', ejemplo: 'ROP' },
      { nombre: 'FechaInicio', tipo: 'string', requerido: false, descripcion: 'Fecha de inicio (AAAA-MM-DD)', ejemplo: '2024-01-01' },
      { nombre: 'FechaFinal', tipo: 'string', requerido: false, descripcion: 'Fecha final (AAAA-MM-DD)', ejemplo: '2024-01-31' }
    ],
    camposClave: [
      { campo: 'entidad', tipo: 'string', descripcion: 'Nombre de la operadora' },
      { campo: 'tipo', tipo: 'string', descripcion: 'REAL (descuenta inflación IPC) o NOMINAL' },
      { campo: 'periodicidad', tipo: 'string', descripcion: '12 MESES, 36 MESES, 60 MESES, 10 AÑOS, HISTÓRICA' },
      { campo: 'rentabilidad', tipo: 'number', descripcion: 'Tasa porcentual anualizada geométrica' }
    ],
    ejemploRespuesta: [
      {
        entidad: "BACSJ PENSIONES",
        tipo: "REAL",
        periodicidad: "36 MESES",
        rentabilidad: 3.82,
        fecha: "2024-01-31T00:00:00",
        codigoregimen: 2,
        régimen: "RÉGIMEN OBLIGATORIO COMPLEMENTARIO",
        codigofondo: "ROP",
        fondo: "PENSIÓN OBLIGATORIA COMPLEMENTARIA"
      }
    ]
  },
  {
    endpoint: '/portafolio',
    metodo: 'GET',
    nombre: 'Composición Agregada de Portafolios',
    descripcion: 'Estructura agregada de las carteras de inversión clasificadas por emisor, sector, moneda, modalidad y plazo de vencimiento.',
    parametros: [
      { nombre: 'Fondo', tipo: 'string', requerido: false, descripcion: 'Fondo a consultar', ejemplo: 'ROP' },
      { nombre: 'FechaInicio', tipo: 'string', requerido: false, descripcion: 'Fecha inicio', ejemplo: '2024-01-31' },
      { nombre: 'FechaFinal', tipo: 'string', requerido: false, descripcion: 'Fecha fin', ejemplo: '2024-01-31' }
    ],
    camposClave: [
      { campo: 'emisor_gestor', tipo: 'string', descripcion: 'Nombre del emisor (ej. MINISTERIO DE HACIENDA)' },
      { campo: 'sector', tipo: 'string', descripcion: 'PUBLICO, EXTERNO o PRIVADO' },
      { campo: 'montocolones', tipo: 'number', descripcion: 'Valor de mercado en colones' },
      { campo: 'montodolares', tipo: 'number', descripcion: 'Valor de mercado en dólares' }
    ],
    ejemploRespuesta: [
      {
        entidad: "BN-VITAL",
        codigoentidad: "A02",
        codigomoneda: 1,
        moneda: "COLONES",
        modalidadinversion: "(2020) DEUDA ESTANDARIZADA NIVEL I",
        instrumento: "DEUDA ESTANDARIZADA",
        plazo: "ENTRE 360 Y 1800 DÍAS",
        sector: "PUBLICO",
        emisor_gestor: "MINISTERIO DE HACIENDA",
        montocolones: 185420300450.0,
        montodolares: 361443080.8,
        fecha: "2024-01-31T00:00:00"
      }
    ]
  },
  {
    endpoint: '/portafolioISIN',
    metodo: 'GET',
    nombre: 'Detalle de Inversiones Granular por Código ISIN',
    descripcion: 'El endpoint más exhaustivo del API. Devuelve cada título valor individual identificado con su código ISIN internacional de 12 caracteres.',
    parametros: [
      { nombre: 'Fondo', tipo: 'string', requerido: true, descripcion: 'Fondo puntual (ROP, FCL)', ejemplo: 'ROP' },
      { nombre: 'FechaInicio', tipo: 'string', requerido: true, descripcion: 'Misma fecha que fin', ejemplo: '2024-01-31' },
      { nombre: 'FechaFinal', tipo: 'string', requerido: true, descripcion: 'Misma fecha que inicio', ejemplo: '2024-01-31' }
    ],
    camposClave: [
      { campo: 'isin', tipo: 'string', descripcion: 'Código internacional único de 12 caracteres (CRG..., US..., IE...)' },
      { campo: 'emisor_gestor', tipo: 'string', descripcion: 'Emisor del título valor' },
      { campo: 'montocolones', tipo: 'number', descripcion: 'Posición valorada en colones' }
    ],
    ejemploRespuesta: [
      {
        entidad: "BN-VITAL",
        isin: "CRG0000B22J5",
        emisor_gestor: "MINISTERIO DE HACIENDA",
        instrumento: "DEUDA ESTANDARIZADA",
        montocolones: 1045145330.0,
        montodolares: 2037240.91,
        fecha: "2024-01-31T00:00:00"
      }
    ],
    consejosOptimizacion: 'SIEMPRE consultar para una única fecha de corte puntual (FechaInicio = FechaFinal) para evitar Timeout 504 debido al volumen masivo de títulos.'
  },
  {
    endpoint: '/LT',
    metodo: 'GET',
    nombre: 'Libre Transferencia (Traspasos entre OPCs)',
    descripcion: 'Matriz bilateral mensual de traslados de afiliados y dinero entre operadoras de origen y destino.',
    parametros: [
      { nombre: 'Fondo', tipo: 'string', requerido: false, descripcion: 'Fondo de origen', ejemplo: 'ROP' },
      { nombre: 'FechaInicio', tipo: 'string', requerido: false, descripcion: 'Fecha inicio', ejemplo: '2024-01-01' },
      { nombre: 'FechaFinal', tipo: 'string', requerido: false, descripcion: 'Fecha fin', ejemplo: '2024-01-31' }
    ],
    camposClave: [
      { campo: 'entidadorigen', tipo: 'string', descripcion: 'Operadora de la que salen los fondos' },
      { campo: '[OPC]_C', tipo: 'integer', descripcion: 'Cantidad de personas transferidas hacia esa OPC' },
      { campo: '[OPC]_M', tipo: 'number', descripcion: 'Monto monetario transferido hacia esa OPC' }
    ],
    ejemploRespuesta: [
      {
        entidadorigen: "BCR-PENSION",
        BN_VITAL_C: 805,
        BN_VITAL_M: 2401130854.44,
        POPULAR_C: 1073,
        POPULAR_M: 7404409329.01,
        BACSJ_PENSIONES_C: 412,
        BACSJ_PENSIONES_M: 3150240110.20,
        fecha: "2024-01-31T00:00:00"
      }
    ]
  },
  {
    endpoint: '/Afiliado',
    metodo: 'GET',
    nombre: 'Demografía de Afiliados y Cotizantes',
    descripcion: 'Estadísticas de la población laboral afiliada y cotizante, clasificada por sexo, rango etario y salarios promedios.',
    parametros: [
      { nombre: 'Fondo', tipo: 'string', requerido: false, descripcion: 'Fondo previsional', ejemplo: 'ROP' },
      { nombre: 'FechaInicio', tipo: 'string', requerido: false, descripcion: 'Fecha inicio', ejemplo: '2024-01-01' },
      { nombre: 'FechaFinal', tipo: 'string', requerido: false, descripcion: 'Fecha fin', ejemplo: '2024-01-31' }
    ],
    camposClave: [
      { campo: 'afiliados', tipo: 'integer', descripcion: 'Total de personas acumuladas registradas' },
      { campo: 'aportantes', tipo: 'integer', descripcion: 'Personas que cotizaron activamente en el mes' },
      { campo: 'salario_o_aporte_colones', tipo: 'number', descripcion: 'Salario o aporte promedio en colones' }
    ],
    ejemploRespuesta: [
      {
        entidad: "BN-VITAL",
        sexo: "FEMENINO",
        rangoedad: " 45 A < 59",
        afiliados: 60979,
        aportantes: 22454,
        salario_o_aporte_colones: 612149297.0,
        fecha: "2024-01-31T00:00:00"
      }
    ]
  },
  {
    endpoint: '/Beneficio',
    metodo: 'GET',
    nombre: 'Desembolsos y Retiro de Beneficios',
    descripcion: 'Reporte de beneficios desembolsados a los pensionados según modalidad (Renta Permanente, Retiro Programado, etc.), sexo y edad.',
    parametros: [
      { nombre: 'Fondo', tipo: 'string', requerido: false, descripcion: 'Fondo consultado', ejemplo: 'ROP' },
      { nombre: 'FechaInicio', tipo: 'string', requerido: false, descripcion: 'Fecha inicio', ejemplo: '2024-01-01' },
      { nombre: 'FechaFinal', tipo: 'string', requerido: false, descripcion: 'Fecha fin', ejemplo: '2024-01-31' }
    ],
    camposClave: [
      { campo: 'tipobeneficio', tipo: 'string', descripcion: 'Modalidad de retiro o pensión' },
      { campo: 'beneficio', tipo: 'integer', descripcion: 'Cantidad de personas beneficiarias' },
      { campo: 'beneficiocolones', tipo: 'number', descripcion: 'Monto total pagado en colones' }
    ],
    ejemploRespuesta: [
      {
        entidad: "BACSJ PENSIONES",
        tipobeneficio: "RENTA PERMANENTE",
        beneficio: 29,
        beneficiocolones: 1150099.48,
        fecha: "2024-01-31T00:00:00"
      }
    ]
  },
  {
    endpoint: '/Cuenta',
    metodo: 'GET',
    nombre: 'Estados Contables y Valor Cuota (NAV)',
    descripcion: 'Información contable estandarizada de los fondos: Activo Neto, Valor Cuota (NAV), Patrimonio, Inversiones, Ingresos y Gastos.',
    parametros: [
      { nombre: 'Fondo', tipo: 'string', requerido: false, descripcion: 'Fondo previsional', ejemplo: 'ROP' },
      { nombre: 'FechaInicio', tipo: 'string', requerido: false, descripcion: 'Fecha inicio', ejemplo: '2024-01-01' },
      { nombre: 'FechaFinal', tipo: 'string', requerido: false, descripcion: 'Fecha fin', ejemplo: '2024-01-31' }
    ],
    camposClave: [
      { campo: 'codigocuenta', tipo: 'string', descripcion: '0110000000000 (Activo Neto), 0130000000000 (Valor Cuota)' },
      { campo: 'cuenta', tipo: 'string', descripcion: 'Denominación oficial de la cuenta contable' },
      { campo: 'montocolones', tipo: 'number', descripcion: 'Saldo contable en colones' }
    ],
    ejemploRespuesta: [
      {
        entidad: "BN-VITAL",
        codigocuenta: "0110000000000",
        cuenta: "ACTIVO NETO DEL FONDO DE PENSIONES",
        montocolones: 2144947850088.42,
        fecha: "2024-01-31T00:00:00"
      }
    ]
  }
];

export const GLOSARIO: GlosarioItem[] = [
  {
    sigla: 'ROP',
    nombre: 'Régimen Obligatorio de Pensión Complementaria',
    definicion: 'Fondo de capitalización individual obligatoria creado por la Ley 7983. Cada trabajador aporta el 1.0% de su salario y el patrono aporta el 3.25% (total 4.25% mensual). El dinero se acumula en una cuenta individual gestionada por la OPC elegida.',
    baseLegal: 'Ley de Protección al Trabajador (Ley N.° 7983), Artículos 9 al 24',
    categoria: 'Regímenes'
  },
  {
    sigla: 'FCL',
    nombre: 'Fondo de Capitalización Laboral',
    definicion: 'Auxilio anticipado de cesantía financiado exclusivamente por el patrono con un 1.5% mensual del salario. El trabajador puede retirarlo ante cese laboral o cada 5 años continuos con el mismo patrono (retiro quinquenal).',
    baseLegal: 'Ley 7983, Artículos 3 al 8',
    categoria: 'Regímenes'
  },
  {
    sigla: 'NAV',
    nombre: 'Valor Cuota (Net Asset Value)',
    definicion: 'Precio unitario de una porción del fondo de pensiones. Se calcula diariamente dividiendo el patrimonio total del fondo entre el número de cuotas en circulación. Es la base técnica matemática para determinar la rentabilidad real neta de comisiones.',
    baseLegal: 'Reglamento de Gestión de Activos CONASSIF / SUPEN',
    categoria: 'Finanzas y Rentabilidad'
  },
  {
    sigla: 'LT',
    nombre: 'Libre Transferencia',
    definicion: 'Derecho legal gratuito que tiene todo trabajador costarricense de trasladar sus fondos acumulados en el ROP o FCL hacia cualquier otra operadora autorizada tras cumplir 6 meses de permanencia.',
    baseLegal: 'Ley 7983, Artículo 10',
    categoria: 'Operación'
  },
  {
    sigla: 'Fee Drag',
    nombre: 'Costo Oculto de la Comisión por Interés Compuesto',
    definicion: 'Efecto multiplicador a largo plazo donde una comisión cobrada anualmente sobre el saldo total reduce drásticamente el patrimonio futuro que hubiera generado interés compuesto. Una comisión de 0.35% a 35 años reduce el saldo final un ~7.5%, mientras que la comisión histórica de 1.10% reducía más del 23%.',
    baseLegal: 'Reglamentación CONASSIF de Tope de Comisiones',
    categoria: 'Finanzas y Rentabilidad'
  },
  {
    sigla: 'Minusvalía',
    nombre: 'Minusvalía Contable vs. Pérdida Real',
    definicion: 'Reducción contable transitoria en la cotización a precios de mercado de los títulos del fondo (ej. por alzas en tasas de interés o tipo de cambio). No constituye una pérdida real a menos que el trabajador se traslade o liquide sus cuotas en ese momento.',
    baseLegal: 'Norma de Valoración a Precios de Mercado SUPEN',
    categoria: 'Finanzas y Rentabilidad'
  },
  {
    sigla: 'Fondos Generacionales',
    nombre: 'Fondos de Ciclo de Vida (Target-Date Funds 2029)',
    definicion: 'Reforma estructural aprobada por CONASSIF para regir en 2029: el fondo único del ROP se divide en 4 fondos según la década de nacimiento del trabajador (Fondo A a D), asignando carteras dinámicas a los jóvenes y carteras conservadoras a quienes están por jubilarse.',
    baseLegal: 'Acuerdo CONASSIF de Fondos Generacionales 2029',
    categoria: 'Regímenes'
  },
  {
    sigla: 'ISIN',
    nombre: 'International Securities Identification Number',
    definicion: 'Código alfanumérico global único de 12 caracteres que identifica inequívocamente una emisión de títulos valores (bonos soberanos costarricenses CRG..., acciones, ETFs estadounidenses US..., etc.).',
    baseLegal: 'Estándar ISO 6166 / BVA / SUPEN',
    categoria: 'Operación'
  }
];

// ==========================================
// SERIES TEMPORALES MULTI-GRANULARIDAD (DÍAS, MESES, AÑOS)
// Según estándar metodológico de la SUPEN / CONASSIF
// ==========================================

// ==========================================
// SERIES TEMPORALES MULTI-GRANULARIDAD (DÍAS, MESES, AÑOS)
// Según estándar metodológico de la SUPEN / CONASSIF
// ==========================================

// ==========================================
// SERIES TEMPORALES MULTI-GRANULARIDAD (DÍAS, MESES, AÑOS)
// Según estándar metodológico de la SUPEN / CONASSIF
// ==========================================

// ==========================================
// SERIES TEMPORALES MULTI-GRANULARIDAD (DÍAS, MESES, AÑOS)
// Según estándar metodológico de la SUPEN / CONASSIF
// ==========================================

// ==========================================
// SERIES TEMPORALES MULTI-GRANULARIDAD (DÍAS, MESES, AÑOS)
// Según estándar metodológico de la SUPEN / CONASSIF
// ==========================================

// ==========================================
// SERIES TEMPORALES MULTI-GRANULARIDAD (DÍAS, MESES, AÑOS)
// Según estándar metodológico de la SUPEN / CONASSIF
// ==========================================

export const SERIE_DIARIA_VALOR_CUOTA: ValorCuotaDiario[] = [
  {
    "dia": 1,
    "fecha": "2026-11-01",
    "valores": {
      "POPULAR": 13964.92,
      "BN-VITAL": 13655.15,
      "BCR-PENSION": 13515.86,
      "BACSJ PENSIONES": 13646.11,
      "CCSS-OPC": 15335.39,
      "VIDA PLENA": 15551.84
    },
    "promedioSistema": 14278.21,
    "variacionDiariaPct": 0
  },
  {
    "dia": 2,
    "fecha": "2026-11-02",
    "valores": {
      "POPULAR": 13962.84,
      "BN-VITAL": 13629.72,
      "BCR-PENSION": 13539.6,
      "BACSJ PENSIONES": 13677.24,
      "CCSS-OPC": 15346.31,
      "VIDA PLENA": 15594
    },
    "promedioSistema": 14291.62,
    "variacionDiariaPct": 0.09
  },
  {
    "dia": 3,
    "fecha": "2026-11-03",
    "valores": {
      "POPULAR": 13951.5,
      "BN-VITAL": 13560.2,
      "BCR-PENSION": 13495.57,
      "BACSJ PENSIONES": 13627.53,
      "CCSS-OPC": 15330.6,
      "VIDA PLENA": 15577.1
    },
    "promedioSistema": 14257.08,
    "variacionDiariaPct": -0.24
  },
  {
    "dia": 4,
    "fecha": "2026-11-04",
    "valores": {
      "POPULAR": 14025.63,
      "BN-VITAL": 13623.57,
      "BCR-PENSION": 13569.96,
      "BACSJ PENSIONES": 13722.78,
      "CCSS-OPC": 15388.23,
      "VIDA PLENA": 15644.27
    },
    "promedioSistema": 14329.07,
    "variacionDiariaPct": 0.5
  },
  {
    "dia": 5,
    "fecha": "2026-11-05",
    "valores": {
      "POPULAR": 13781.35,
      "BN-VITAL": 13500.32,
      "BCR-PENSION": 13440.99,
      "BACSJ PENSIONES": 13600.7,
      "CCSS-OPC": 15166.24,
      "VIDA PLENA": 15520.79
    },
    "promedioSistema": 14168.4,
    "variacionDiariaPct": -1.12
  },
  {
    "dia": 6,
    "fecha": "2026-11-06",
    "valores": {
      "POPULAR": 13762.92,
      "BN-VITAL": 13389.82,
      "BCR-PENSION": 13383.66,
      "BACSJ PENSIONES": 13533.72,
      "CCSS-OPC": 15128.97,
      "VIDA PLENA": 15484.08
    },
    "promedioSistema": 14113.86,
    "variacionDiariaPct": -0.38
  },
  {
    "dia": 7,
    "fecha": "2026-11-07",
    "valores": {
      "POPULAR": 13741.25,
      "BN-VITAL": 13369.01,
      "BCR-PENSION": 13365.11,
      "BACSJ PENSIONES": 13514.95,
      "CCSS-OPC": 15105.18,
      "VIDA PLENA": 15467.22
    },
    "promedioSistema": 14093.79,
    "variacionDiariaPct": -0.14
  },
  {
    "dia": 8,
    "fecha": "2026-11-08",
    "valores": {
      "POPULAR": 13743.01,
      "BN-VITAL": 13370.52,
      "BCR-PENSION": 13366.91,
      "BACSJ PENSIONES": 13516.81,
      "CCSS-OPC": 15107.01,
      "VIDA PLENA": 15469.43
    },
    "promedioSistema": 14095.61,
    "variacionDiariaPct": 0.01
  },
  {
    "dia": 9,
    "fecha": "2026-11-09",
    "valores": {
      "POPULAR": 13856.88,
      "BN-VITAL": 13436.03,
      "BCR-PENSION": 13441.83,
      "BACSJ PENSIONES": 13585.05,
      "CCSS-OPC": 15221.65,
      "VIDA PLENA": 15544.52
    },
    "promedioSistema": 14180.99,
    "variacionDiariaPct": 0.61
  },
  {
    "dia": 10,
    "fecha": "2026-11-10",
    "valores": {
      "POPULAR": 13821.61,
      "BN-VITAL": 13481.58,
      "BCR-PENSION": 13420.04,
      "BACSJ PENSIONES": 13557.01,
      "CCSS-OPC": 15208.19,
      "VIDA PLENA": 15530.38
    },
    "promedioSistema": 14169.8,
    "variacionDiariaPct": -0.08
  },
  {
    "dia": 11,
    "fecha": "2026-11-11",
    "valores": {
      "POPULAR": 13870.26,
      "BN-VITAL": 13586.03,
      "BCR-PENSION": 13502.97,
      "BACSJ PENSIONES": 13627.46,
      "CCSS-OPC": 15306.93,
      "VIDA PLENA": 15531.79
    },
    "promedioSistema": 14237.57,
    "variacionDiariaPct": 0.48
  },
  {
    "dia": 12,
    "fecha": "2026-11-12",
    "valores": {
      "POPULAR": 13904.98,
      "BN-VITAL": 13584.1,
      "BCR-PENSION": 13502.93,
      "BACSJ PENSIONES": 13629.02,
      "CCSS-OPC": 15277.08,
      "VIDA PLENA": 15477.13
    },
    "promedioSistema": 14229.21,
    "variacionDiariaPct": -0.06
  },
  {
    "dia": 13,
    "fecha": "2026-11-13",
    "valores": {
      "POPULAR": 13812.61,
      "BN-VITAL": 13474.71,
      "BCR-PENSION": 13402.52,
      "BACSJ PENSIONES": 13539.92,
      "CCSS-OPC": 15176.85,
      "VIDA PLENA": 15415.53
    },
    "promedioSistema": 14137.02,
    "variacionDiariaPct": -0.65
  },
  {
    "dia": 14,
    "fecha": "2026-11-14",
    "valores": {
      "POPULAR": 13811.95,
      "BN-VITAL": 13473.81,
      "BCR-PENSION": 13402.19,
      "BACSJ PENSIONES": 13539.57,
      "CCSS-OPC": 15175.93,
      "VIDA PLENA": 15415.96
    },
    "promedioSistema": 14136.57,
    "variacionDiariaPct": 0
  },
  {
    "dia": 15,
    "fecha": "2026-11-15",
    "valores": {
      "POPULAR": 13813.81,
      "BN-VITAL": 13475.32,
      "BCR-PENSION": 13404.04,
      "BACSJ PENSIONES": 13541.43,
      "CCSS-OPC": 15177.77,
      "VIDA PLENA": 15418.45
    },
    "promedioSistema": 14138.47,
    "variacionDiariaPct": 0.01
  },
  {
    "dia": 16,
    "fecha": "2026-11-16",
    "valores": {
      "POPULAR": 13710.61,
      "BN-VITAL": 13413.39,
      "BCR-PENSION": 13374.37,
      "BACSJ PENSIONES": 13510.2,
      "CCSS-OPC": 15044.03,
      "VIDA PLENA": 15277.82
    },
    "promedioSistema": 14055.07,
    "variacionDiariaPct": -0.59
  },
  {
    "dia": 17,
    "fecha": "2026-11-17",
    "valores": {
      "POPULAR": 13609.49,
      "BN-VITAL": 13266.65,
      "BCR-PENSION": 13257.17,
      "BACSJ PENSIONES": 13391.76,
      "CCSS-OPC": 14912.4,
      "VIDA PLENA": 15147.61
    },
    "promedioSistema": 13930.85,
    "variacionDiariaPct": -0.88
  },
  {
    "dia": 18,
    "fecha": "2026-11-18",
    "valores": {
      "POPULAR": 13660.51,
      "BN-VITAL": 13293.16,
      "BCR-PENSION": 13303.58,
      "BACSJ PENSIONES": 13401.72,
      "CCSS-OPC": 14988.49,
      "VIDA PLENA": 15232.99
    },
    "promedioSistema": 13980.08,
    "variacionDiariaPct": 0.35
  },
  {
    "dia": 19,
    "fecha": "2026-11-19",
    "valores": {
      "POPULAR": 13585.01,
      "BN-VITAL": 13300.2,
      "BCR-PENSION": 13289.16,
      "BACSJ PENSIONES": 13384.35,
      "CCSS-OPC": 14936.61,
      "VIDA PLENA": 15208.33
    },
    "promedioSistema": 13950.61,
    "variacionDiariaPct": -0.21
  },
  {
    "dia": 20,
    "fecha": "2026-11-20",
    "valores": {
      "POPULAR": 13341.51,
      "BN-VITAL": 13041.25,
      "BCR-PENSION": 13099.92,
      "BACSJ PENSIONES": 13206.18,
      "CCSS-OPC": 14701.67,
      "VIDA PLENA": 15082.69
    },
    "promedioSistema": 13745.54,
    "variacionDiariaPct": -1.47
  },
  {
    "dia": 21,
    "fecha": "2026-11-21",
    "valores": {
      "POPULAR": 13338.2,
      "BN-VITAL": 13037.79,
      "BCR-PENSION": 13097.22,
      "BACSJ PENSIONES": 13203.41,
      "CCSS-OPC": 14697.8,
      "VIDA PLENA": 15080.87
    },
    "promedioSistema": 13742.55,
    "variacionDiariaPct": -0.02
  },
  {
    "dia": 22,
    "fecha": "2026-11-22",
    "valores": {
      "POPULAR": 13340.06,
      "BN-VITAL": 13039.3,
      "BCR-PENSION": 13099.07,
      "BACSJ PENSIONES": 13205.27,
      "CCSS-OPC": 14699.64,
      "VIDA PLENA": 15083.36
    },
    "promedioSistema": 13744.45,
    "variacionDiariaPct": 0.01
  },
  {
    "dia": 23,
    "fecha": "2026-11-23",
    "valores": {
      "POPULAR": 13578.11,
      "BN-VITAL": 13161.71,
      "BCR-PENSION": 13232.22,
      "BACSJ PENSIONES": 13328.72,
      "CCSS-OPC": 14882.1,
      "VIDA PLENA": 15166.84
    },
    "promedioSistema": 13891.62,
    "variacionDiariaPct": 1.07
  },
  {
    "dia": 24,
    "fecha": "2026-11-24",
    "valores": {
      "POPULAR": 13479.87,
      "BN-VITAL": 13103.84,
      "BCR-PENSION": 13154.74,
      "BACSJ PENSIONES": 13266.92,
      "CCSS-OPC": 14816.67,
      "VIDA PLENA": 15174.59
    },
    "promedioSistema": 13832.77,
    "variacionDiariaPct": -0.42
  },
  {
    "dia": 25,
    "fecha": "2026-11-25",
    "valores": {
      "POPULAR": 13432.82,
      "BN-VITAL": 12993,
      "BCR-PENSION": 13059.31,
      "BACSJ PENSIONES": 13172.31,
      "CCSS-OPC": 14759.55,
      "VIDA PLENA": 15158.78
    },
    "promedioSistema": 13762.63,
    "variacionDiariaPct": -0.51
  },
  {
    "dia": 26,
    "fecha": "2026-11-26",
    "valores": {
      "POPULAR": 13482.74,
      "BN-VITAL": 13108.56,
      "BCR-PENSION": 13199.59,
      "BACSJ PENSIONES": 13321.17,
      "CCSS-OPC": 14800.79,
      "VIDA PLENA": 15182.59
    },
    "promedioSistema": 13849.24,
    "variacionDiariaPct": 0.63
  },
  {
    "dia": 27,
    "fecha": "2026-11-27",
    "valores": {
      "POPULAR": 13573.49,
      "BN-VITAL": 13171.62,
      "BCR-PENSION": 13238.45,
      "BACSJ PENSIONES": 13359.53,
      "CCSS-OPC": 14916.82,
      "VIDA PLENA": 15286.28
    },
    "promedioSistema": 13924.36,
    "variacionDiariaPct": 0.54
  },
  {
    "dia": 28,
    "fecha": "2026-11-28",
    "valores": {
      "POPULAR": 13570.23,
      "BN-VITAL": 13168.27,
      "BCR-PENSION": 13235.85,
      "BACSJ PENSIONES": 13356.84,
      "CCSS-OPC": 14913.08,
      "VIDA PLENA": 15284.46
    },
    "promedioSistema": 13921.46,
    "variacionDiariaPct": -0.02
  },
  {
    "dia": 29,
    "fecha": "2026-11-29",
    "valores": {
      "POPULAR": 13572.09,
      "BN-VITAL": 13169.78,
      "BCR-PENSION": 13237.7,
      "BACSJ PENSIONES": 13358.69,
      "CCSS-OPC": 14914.94,
      "VIDA PLENA": 15286.94
    },
    "promedioSistema": 13923.36,
    "variacionDiariaPct": 0.01
  }
];

export const SERIE_MENSUAL_RENTABILIDAD: RentabilidadMensualPunto[] = [
  {
    "mesId": "2025-11",
    "mesLabel": "Nov 25",
    "mesNombre": "Noviembre 2025",
    "año": 2025,
    "valores": {
      "POPULAR": 11.05,
      "BN-VITAL": 9.61,
      "BCR-PENSION": 7.5,
      "BACSJ PENSIONES": 9.87,
      "CCSS-OPC": 7.28,
      "VIDA PLENA": 8.15
    },
    "promedioRealSistema": 9.75,
    "ipcAño": -1.87,
    "activosNetosCRC": 15486793500466
  },
  {
    "mesId": "2025-12",
    "mesLabel": "Dic 25",
    "mesNombre": "Diciembre 2025",
    "año": 2025,
    "valores": {
      "POPULAR": 12.17,
      "BN-VITAL": 10.94,
      "BCR-PENSION": 9.17,
      "BACSJ PENSIONES": 11.88,
      "CCSS-OPC": 8.61,
      "VIDA PLENA": 10.15
    },
    "promedioRealSistema": 11.23,
    "ipcAño": -1.87,
    "activosNetosCRC": 15486793500466
  },
  {
    "mesId": "2026-01",
    "mesLabel": "Ene 26",
    "mesNombre": "Enero 2026",
    "año": 2026,
    "valores": {
      "POPULAR": 14.88,
      "BN-VITAL": 13.52,
      "BCR-PENSION": 11.66,
      "BACSJ PENSIONES": 14.6,
      "CCSS-OPC": 11.44,
      "VIDA PLENA": 12.64
    },
    "promedioRealSistema": 13.87,
    "ipcAño": -1.87,
    "activosNetosCRC": 15486793500466
  },
  {
    "mesId": "2026-02",
    "mesLabel": "Feb 26",
    "mesNombre": "Febrero 2026",
    "año": 2026,
    "valores": {
      "POPULAR": 12.66,
      "BN-VITAL": 11.61,
      "BCR-PENSION": 10.5,
      "BACSJ PENSIONES": 12.91,
      "CCSS-OPC": 10.69,
      "VIDA PLENA": 11.55
    },
    "promedioRealSistema": 12.07,
    "ipcAño": -1.87,
    "activosNetosCRC": 15486793500466
  },
  {
    "mesId": "2026-03",
    "mesLabel": "Mar 26",
    "mesNombre": "Marzo 2026",
    "año": 2026,
    "valores": {
      "POPULAR": 11.79,
      "BN-VITAL": 10.19,
      "BCR-PENSION": 8.22,
      "BACSJ PENSIONES": 11.44,
      "CCSS-OPC": 9.36,
      "VIDA PLENA": 9.59
    },
    "promedioRealSistema": 10.72,
    "ipcAño": -1.87,
    "activosNetosCRC": 15486793500466
  },
  {
    "mesId": "2026-04",
    "mesLabel": "Abr 26",
    "mesNombre": "Abril 2026",
    "año": 2026,
    "valores": {
      "POPULAR": 15.03,
      "BN-VITAL": 12.6,
      "BCR-PENSION": 9.31,
      "BACSJ PENSIONES": 14.05,
      "CCSS-OPC": 13.33,
      "VIDA PLENA": 10.53
    },
    "promedioRealSistema": 13.23,
    "ipcAño": -1.87,
    "activosNetosCRC": 15486793500466
  },
  {
    "mesId": "2026-05",
    "mesLabel": "May 26",
    "mesNombre": "Mayo 2026",
    "año": 2026,
    "valores": {
      "POPULAR": 13.89,
      "BN-VITAL": 11.02,
      "BCR-PENSION": 8.84,
      "BACSJ PENSIONES": 11.58,
      "CCSS-OPC": 11.83,
      "VIDA PLENA": 9.6
    },
    "promedioRealSistema": 11.89,
    "ipcAño": -1.87,
    "activosNetosCRC": 15486793500466
  },
  {
    "mesId": "2026-06",
    "mesLabel": "Jun 26",
    "mesNombre": "Junio 2026",
    "año": 2026,
    "valores": {
      "POPULAR": 13.36,
      "BN-VITAL": 10.26,
      "BCR-PENSION": 8.19,
      "BACSJ PENSIONES": 10.22,
      "CCSS-OPC": 11.26,
      "VIDA PLENA": 9.62
    },
    "promedioRealSistema": 11.24,
    "ipcAño": -1.87,
    "activosNetosCRC": 15486793500466
  },
  {
    "mesId": "2026-07",
    "mesLabel": "Jul 26",
    "mesNombre": "Julio 2026",
    "año": 2026,
    "valores": {
      "POPULAR": 10.73,
      "BN-VITAL": 8.04,
      "BCR-PENSION": 7.1,
      "BACSJ PENSIONES": 8.8,
      "CCSS-OPC": 9.68,
      "VIDA PLENA": 9.76
    },
    "promedioRealSistema": 9.39,
    "ipcAño": -1.87,
    "activosNetosCRC": 15486793500466
  },
  {
    "mesId": "2026-08",
    "mesLabel": "Ago 26",
    "mesNombre": "Agosto 2026",
    "año": 2026,
    "valores": {
      "POPULAR": 10.99,
      "BN-VITAL": 8.31,
      "BCR-PENSION": 7.57,
      "BACSJ PENSIONES": 9.42,
      "CCSS-OPC": 9.82,
      "VIDA PLENA": 9.96
    },
    "promedioRealSistema": 9.72,
    "ipcAño": -1.87,
    "activosNetosCRC": 15486793500466
  },
  {
    "mesId": "2026-09",
    "mesLabel": "Sep 26",
    "mesNombre": "Septiembre 2026",
    "año": 2026,
    "valores": {
      "POPULAR": 9.5,
      "BN-VITAL": 6.86,
      "BCR-PENSION": 6.26,
      "BACSJ PENSIONES": 7.67,
      "CCSS-OPC": 8.57,
      "VIDA PLENA": 9.19
    },
    "promedioRealSistema": 8.32,
    "ipcAño": -1.87,
    "activosNetosCRC": 15486793500466
  },
  {
    "mesId": "2026-10",
    "mesLabel": "Oct 26",
    "mesNombre": "Octubre 2026",
    "año": 2026,
    "valores": {
      "POPULAR": 8.55,
      "BN-VITAL": 5.66,
      "BCR-PENSION": 6.23,
      "BACSJ PENSIONES": 7.55,
      "CCSS-OPC": 7.68,
      "VIDA PLENA": 9
    },
    "promedioRealSistema": 7.64,
    "ipcAño": -1.87,
    "activosNetosCRC": 15486793500466
  }
];

export const SERIE_ANUAL_HISTORICA: SerieAnualHistorica[] = [
  { año: 2015, valores: { 'BACSJ PENSIONES': 5.20, 'BN-VITAL': 4.80, 'BCR-PENSION': 4.60, 'POPULAR': 4.50, 'VIDA PLENA': 4.30, 'CCSS-OPC': 4.10 }, promedioRealSistema: 4.65, inflacionAnual: -0.81, activosTotalesCRC: 11200000000000, comisionTope: 0.70, totalAfiliados: 2150000, hito: 'Tope legal 0.70% CONASSIF' },
  { año: 2016, valores: { 'BACSJ PENSIONES': 5.60, 'BN-VITAL': 5.10, 'BCR-PENSION': 4.90, 'POPULAR': 4.80, 'VIDA PLENA': 4.60, 'CCSS-OPC': 4.35 }, promedioRealSistema: 5.00, inflacionAnual: 0.77, activosTotalesCRC: 13100000000000, comisionTope: 0.70, totalAfiliados: 2300000, hito: 'Crecimiento continuo de fondos' },
  { año: 2017, valores: { 'BACSJ PENSIONES': 6.30, 'BN-VITAL': 5.75, 'BCR-PENSION': 5.50, 'POPULAR': 5.40, 'VIDA PLENA': 5.20, 'CCSS-OPC': 4.90 }, promedioRealSistema: 5.60, inflacionAnual: 2.57, activosTotalesCRC: 15400000000000, comisionTope: 0.50, totalAfiliados: 2450000, hito: 'Desescalada escalonada a 0.50%' },
  { año: 2018, valores: { 'BACSJ PENSIONES': 4.20, 'BN-VITAL': 3.80, 'BCR-PENSION': 3.65, 'POPULAR': 3.55, 'VIDA PLENA': 3.40, 'CCSS-OPC': 3.15 }, promedioRealSistema: 3.70, inflacionAnual: 2.22, activosTotalesCRC: 17900000000000, comisionTope: 0.50, totalAfiliados: 2600000, hito: 'Estabilidad de tasas locales' },
  { año: 2019, valores: { 'BACSJ PENSIONES': 7.50, 'BN-VITAL': 6.90, 'BCR-PENSION': 6.70, 'POPULAR': 6.55, 'VIDA PLENA': 6.30, 'CCSS-OPC': 6.00 }, promedioRealSistema: 6.75, inflacionAnual: 1.52, activosTotalesCRC: 20200000000000, comisionTope: 0.50, totalAfiliados: 2750000, hito: 'Año bursátil excepcional' },
  { año: 2020, valores: { 'BACSJ PENSIONES': 8.80, 'BN-VITAL': 8.20, 'BCR-PENSION': 7.90, 'POPULAR': 7.75, 'VIDA PLENA': 7.50, 'CCSS-OPC': 7.15 }, promedioRealSistema: 8.00, inflacionAnual: 0.72, activosTotalesCRC: 22400000000000, comisionTope: 0.35, totalAfiliados: 2850000, hito: 'Fijación del tope definitivo 0.35%' },
  { año: 2021, valores: { 'BACSJ PENSIONES': 7.10, 'BN-VITAL': 6.50, 'BCR-PENSION': 6.20, 'POPULAR': 6.05, 'VIDA PLENA': 5.85, 'CCSS-OPC': 5.50 }, promedioRealSistema: 6.30, inflacionAnual: 3.30, activosTotalesCRC: 24100000000000, comisionTope: 0.35, totalAfiliados: 2950000, hito: 'Reapertura y reactivación económica' },
  { año: 2022, valores: { 'BACSJ PENSIONES': -0.90, 'BN-VITAL': -1.80, 'BCR-PENSION': -2.10, 'POPULAR': -2.40, 'VIDA PLENA': -2.70, 'CCSS-OPC': -3.10 }, promedioRealSistema: -2.15, inflacionAnual: 7.88, activosTotalesCRC: 23800000000000, comisionTope: 0.35, totalAfiliados: 3020000, hito: 'Minusvalías globales (Tasas Fed)' },
  { año: 2023, valores: { 'BACSJ PENSIONES': 6.80, 'BN-VITAL': 6.10, 'BCR-PENSION': 5.85, 'POPULAR': 5.70, 'VIDA PLENA': 5.55, 'CCSS-OPC': 5.30 }, promedioRealSistema: 5.95, inflacionAnual: -1.77, activosTotalesCRC: 27100000000000, comisionTope: 0.35, totalAfiliados: 3080000, hito: 'Rebote histórico del Valor Cuota' },
  { año: 2024, valores: { 'BACSJ PENSIONES': 6.84, 'BN-VITAL': 6.20, 'BCR-PENSION': 5.95, 'POPULAR': 5.80, 'VIDA PLENA': 5.65, 'CCSS-OPC': 5.42 }, promedioRealSistema: 6.04, inflacionAnual: -1.87, activosTotalesCRC: 27450890000000, comisionTope: 0.35, totalAfiliados: 3120450, hito: 'Consolidación récord (> ₡27.4B)' }
];
