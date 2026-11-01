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
// Fecha de corte oficial: 2026-09-30
// ============================================================================

export const KPI_SISTEMA: KpiResumen = {
  "activosTotalesCRC": 28750305724823,
  "activosTotalesUSD": 63290418978,
  "activosRopCRC": 15710549576406,
  "pesoPibRop": 33.3,
  "totalAfiliados": 3304845,
  "totalCotizantes": 1432982,
  "tasaDensidadCotizacion": 43.36,
  "rentabilidadReal5aPonderada": 5.05,
  "comisionPromedio": 0.35,
  "tipoCambioBccr": 454.26,
  "fechaCorte": "2026-09-30"
};

export const OPERADORAS: OperadoraInfo[] = [
  {
    "id": "POPULAR",
    "codigo": "A04",
    "nombre": "Popular Pensiones",
    "nombreCorto": "Popular",
    "casaMatriz": "Banco Popular y de Desarrollo Comunal",
    "cuotaMercado": 41,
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
    "cuotaMercado": 18.5,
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
    "cuotaMercado": 15.8,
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
    "cuotaMercado": 11.4,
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
    "rentabilidadReal12m": 9.5,
    "rentabilidadReal36m": 11.8,
    "rentabilidadReal60m": 5.65,
    "rentabilidadReal10a": 7.34,
    "rentabilidadNominal12m": 9.88,
    "rentabilidadNominal36m": 11.5,
    "rentabilidadNominal60m": 7.09,
    "comision": 0.35,
    "calificacionSemaforo": "alta"
  },
  {
    "operadoraId": "BN-VITAL",
    "nombre": "BN Vital",
    "rentabilidadReal12m": 6.86,
    "rentabilidadReal36m": 9.78,
    "rentabilidadReal60m": 4.46,
    "rentabilidadReal10a": 6.7,
    "rentabilidadNominal12m": 7.23,
    "rentabilidadNominal36m": 9.49,
    "rentabilidadNominal60m": 5.89,
    "comision": 0.35,
    "calificacionSemaforo": "media"
  },
  {
    "operadoraId": "BCR-PENSION",
    "nombre": "BCR Pensión",
    "rentabilidadReal12m": 6.26,
    "rentabilidadReal36m": 8.62,
    "rentabilidadReal60m": 4.3,
    "rentabilidadReal10a": 6.27,
    "rentabilidadNominal12m": 6.62,
    "rentabilidadNominal36m": 8.33,
    "rentabilidadNominal60m": 5.72,
    "comision": 0.35,
    "calificacionSemaforo": "media"
  },
  {
    "operadoraId": "BACSJ PENSIONES",
    "nombre": "BAC San José Pensiones",
    "rentabilidadReal12m": 7.67,
    "rentabilidadReal36m": 10.51,
    "rentabilidadReal60m": 4.61,
    "rentabilidadReal10a": 6.59,
    "rentabilidadNominal12m": 8.04,
    "rentabilidadNominal36m": 10.21,
    "rentabilidadNominal60m": 6.04,
    "comision": 0.35,
    "calificacionSemaforo": "media"
  },
  {
    "operadoraId": "CCSS-OPC",
    "nombre": "CCSS OPC",
    "rentabilidadReal12m": 8.57,
    "rentabilidadReal36m": 9.44,
    "rentabilidadReal60m": 4.13,
    "rentabilidadReal10a": 6.4,
    "rentabilidadNominal12m": 8.95,
    "rentabilidadNominal36m": 9.15,
    "rentabilidadNominal60m": 5.55,
    "comision": 0.35,
    "calificacionSemaforo": "alta"
  },
  {
    "operadoraId": "VIDA PLENA",
    "nombre": "Vida Plena OPC",
    "rentabilidadReal12m": 9.19,
    "rentabilidadReal36m": 9.9,
    "rentabilidadReal60m": 5.4,
    "rentabilidadReal10a": 7.1,
    "rentabilidadNominal12m": 9.57,
    "rentabilidadNominal36m": 9.61,
    "rentabilidadNominal60m": 6.84,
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
    "montoCRC": 8063740057026,
    "montoUSD": 17751375990,
    "porcentaje": 52.5,
    "color": "#0284c7",
    "descripcion": "Títulos de Deuda Interna soberana (bonos BTP en colones y dólares). Alta rentabilidad libre de riesgo crediticio pero sujeta a riesgo fiscal local."
  },
  {
    "categoria": "Inversiones en el Exterior (ETFs / Deuda Global)",
    "montoCRC": 6357136028180,
    "montoUSD": 13994487800,
    "porcentaje": 41.4,
    "color": "#10b981",
    "descripcion": "Vehículos de renta variable global (Vanguard S&P 500, iShares MSCI) y bonos grado de inversión. Proporciona diversificación cambiaria y geográfica."
  },
  {
    "categoria": "Banco Central y Sector Financiero Público",
    "montoCRC": 638364468787,
    "montoUSD": 1405284350,
    "porcentaje": 4.2,
    "color": "#6366f1",
    "descripcion": "Bonos de estabilización monetaria del BCCR y certificados de depósito de bancos estatales (BNCR, BCR)."
  },
  {
    "categoria": "Sector Privado y Corporativo Local",
    "montoCRC": 308094917798,
    "montoUSD": 678234751,
    "porcentaje": 2,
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
    "entradasPersonas": 5697,
    "salidasPersonas": 15986,
    "saldoNetoPersonas": -10289,
    "entradasMontoCRC": 51077852374,
    "salidasMontoCRC": 46413664490,
    "saldoNetoMontoCRC": 4664187884
  },
  {
    "operadoraId": "BN-VITAL",
    "nombre": "BN Vital",
    "entradasPersonas": 10135,
    "salidasPersonas": 4818,
    "saldoNetoPersonas": 5317,
    "entradasMontoCRC": 25457398801,
    "salidasMontoCRC": 27217513178,
    "saldoNetoMontoCRC": -1760114377
  },
  {
    "operadoraId": "BCR-PENSION",
    "nombre": "BCR Pensión",
    "entradasPersonas": 4480,
    "salidasPersonas": 4122,
    "saldoNetoPersonas": 358,
    "entradasMontoCRC": 18159423674,
    "salidasMontoCRC": 25898306505,
    "saldoNetoMontoCRC": -7738882832
  },
  {
    "operadoraId": "BACSJ PENSIONES",
    "nombre": "BAC San José Pensiones",
    "entradasPersonas": 8092,
    "salidasPersonas": 3899,
    "saldoNetoPersonas": 4193,
    "entradasMontoCRC": 23178374296,
    "salidasMontoCRC": 16251924494,
    "saldoNetoMontoCRC": 6926449801
  },
  {
    "operadoraId": "CCSS-OPC",
    "nombre": "CCSS OPC",
    "entradasPersonas": 1507,
    "salidasPersonas": 993,
    "saldoNetoPersonas": 514,
    "entradasMontoCRC": 5063478593,
    "salidasMontoCRC": 6032793777,
    "saldoNetoMontoCRC": -969315184
  },
  {
    "operadoraId": "VIDA PLENA",
    "nombre": "Vida Plena OPC",
    "entradasPersonas": 825,
    "salidasPersonas": 918,
    "saldoNetoPersonas": -93,
    "entradasMontoCRC": 9516643924,
    "salidasMontoCRC": 10638969217,
    "saldoNetoMontoCRC": -1122325293
  }
];

export const DEMOGRAFIA_AFILIADOS: AfiliadoDemografia[] = [
  {
    "rangoEdad": "< 31 años",
    "afiliadosTotal": 718529,
    "cotizantesEfectivos": 407460,
    "porcentajeCotizantes": 56.7,
    "hombresAfiliados": 421685,
    "mujeresAfiliadas": 296343,
    "hombresCotizantes": 235152,
    "mujeresCotizantes": 172002,
    "salarioPromedioHombresCRC": 424425,
    "salarioPromedioMujeresCRC": 444099
  },
  {
    "rangoEdad": "31 a < 45 años",
    "afiliadosTotal": 1224987,
    "cotizantesEfectivos": 585774,
    "porcentajeCotizantes": 47.8,
    "hombresAfiliados": 708665,
    "mujeresAfiliadas": 515607,
    "hombresCotizantes": 327452,
    "mujeresCotizantes": 257973,
    "salarioPromedioHombresCRC": 641037,
    "salarioPromedioMujeresCRC": 628755
  },
  {
    "rangoEdad": "45 a < 59 años",
    "afiliadosTotal": 869196,
    "cotizantesEfectivos": 349305,
    "porcentajeCotizantes": 40.2,
    "hombresAfiliados": 513639,
    "mujeresAfiliadas": 355099,
    "hombresCotizantes": 206257,
    "mujeresCotizantes": 142887,
    "salarioPromedioHombresCRC": 693540,
    "salarioPromedioMujeresCRC": 676655
  },
  {
    "rangoEdad": "59 a < 100 años",
    "afiliadosTotal": 491702,
    "cotizantesEfectivos": 90435,
    "porcentajeCotizantes": 18.4,
    "hombresAfiliados": 314706,
    "mujeresAfiliadas": 176746,
    "hombresCotizantes": 61827,
    "mujeresCotizantes": 28561,
    "salarioPromedioHombresCRC": 619320,
    "salarioPromedioMujeresCRC": 595492
  },
  {
    "rangoEdad": ">= 100 años",
    "afiliadosTotal": 431,
    "cotizantesEfectivos": 8,
    "porcentajeCotizantes": 1.9,
    "hombresAfiliados": 187,
    "mujeresAfiliadas": 44,
    "hombresCotizantes": 3,
    "mujeresCotizantes": 2,
    "salarioPromedioHombresCRC": 3647184,
    "salarioPromedioMujeresCRC": 222788
  }
];

export const BENEFICIOS_RETIROS: BeneficioModalidad[] = [
  {
    "codigo": "1",
    "modalidad": "Renta Permanente",
    "descripcion": "El afiliado retira periódicamente únicamente los rendimientos reales de los últimos 36 meses, preservando el capital para sus herederos.",
    "cantidadBeneficiarios": 22080,
    "montoTotalCRC": 1422979299,
    "pensionPromedioMensualCRC": 64447,
    "porcentaje": 11.5
  },
  {
    "codigo": "2",
    "modalidad": "Retiro Programado",
    "descripcion": "El saldo permanece en la operadora generando rendimientos y la mensualidad se recalcula cada 12 meses dividiendo el capital entre la expectativa de vida actuarial.",
    "cantidadBeneficiarios": 5215,
    "montoTotalCRC": 393074216,
    "pensionPromedioMensualCRC": 75374,
    "porcentaje": 3.2
  },
  {
    "codigo": "3",
    "modalidad": "Transitorio XX (Ley 9906)",
    "descripcion": "Retiro acelerado en mensualidades iguales a la cantidad de cuotas aportadas al régimen (vigente temporalmente hasta 2030).",
    "cantidadBeneficiarios": 73401,
    "montoTotalCRC": 8783302421,
    "pensionPromedioMensualCRC": 119662,
    "porcentaje": 71.1
  },
  {
    "codigo": "4",
    "modalidad": "Renta Vitalicia",
    "descripcion": "Se traslada el saldo total a una aseguradora o liquidación garantizada.",
    "cantidadBeneficiarios": 808,
    "montoTotalCRC": 1757990716,
    "pensionPromedioMensualCRC": 2175731,
    "porcentaje": 14.2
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

export const SERIE_DIARIA_VALOR_CUOTA: ValorCuotaDiario[] = [
  {
    "dia": 1,
    "fecha": "2026-09-27",
    "valores": {
      "POPULAR": 14226.5,
      "BN-VITAL": 13970.97,
      "BCR-PENSION": 13602.79,
      "BACSJ PENSIONES": 13661.99,
      "CCSS-OPC": 15591.27,
      "VIDA PLENA": 15617.18
    },
    "promedioSistema": 14445.12,
    "variacionDiariaPct": 0
  },
  {
    "dia": 2,
    "fecha": "2026-09-28",
    "valores": {
      "POPULAR": 14196.17,
      "BN-VITAL": 13944.95,
      "BCR-PENSION": 13574.71,
      "BACSJ PENSIONES": 13638.33,
      "CCSS-OPC": 15569.04,
      "VIDA PLENA": 15607.14
    },
    "promedioSistema": 14421.72,
    "variacionDiariaPct": -0.16
  },
  {
    "dia": 3,
    "fecha": "2026-09-29",
    "valores": {
      "POPULAR": 14226.13,
      "BN-VITAL": 13965,
      "BCR-PENSION": 13601.06,
      "BACSJ PENSIONES": 13655.48,
      "CCSS-OPC": 15594.65,
      "VIDA PLENA": 15624.89
    },
    "promedioSistema": 14444.53,
    "variacionDiariaPct": 0.16
  },
  {
    "dia": 4,
    "fecha": "2026-09-30",
    "valores": {
      "POPULAR": 14276.53,
      "BN-VITAL": 14015.64,
      "BCR-PENSION": 13664.75,
      "BACSJ PENSIONES": 13712.56,
      "CCSS-OPC": 15622.21,
      "VIDA PLENA": 15617.85
    },
    "promedioSistema": 14484.92,
    "variacionDiariaPct": 0.28
  },
  {
    "dia": 5,
    "fecha": "2026-10-01",
    "valores": {
      "POPULAR": 14278.08,
      "BN-VITAL": 13993.91,
      "BCR-PENSION": 13613.33,
      "BACSJ PENSIONES": 13648.49,
      "CCSS-OPC": 15614.1,
      "VIDA PLENA": 15611.11
    },
    "promedioSistema": 14459.84,
    "variacionDiariaPct": -0.17
  },
  {
    "dia": 6,
    "fecha": "2026-10-02",
    "valores": {
      "POPULAR": 14356.77,
      "BN-VITAL": 14085.5,
      "BCR-PENSION": 13700.63,
      "BACSJ PENSIONES": 13737.85,
      "CCSS-OPC": 15740.81,
      "VIDA PLENA": 15748.69
    },
    "promedioSistema": 14561.71,
    "variacionDiariaPct": 0.7
  },
  {
    "dia": 7,
    "fecha": "2026-10-03",
    "valores": {
      "POPULAR": 14345.8,
      "BN-VITAL": 14074.68,
      "BCR-PENSION": 13691.88,
      "BACSJ PENSIONES": 13729.31,
      "CCSS-OPC": 15728.91,
      "VIDA PLENA": 15740.91
    },
    "promedioSistema": 14551.92,
    "variacionDiariaPct": -0.07
  },
  {
    "dia": 8,
    "fecha": "2026-10-04",
    "valores": {
      "POPULAR": 14347.48,
      "BN-VITAL": 14076.18,
      "BCR-PENSION": 13693.63,
      "BACSJ PENSIONES": 13731.19,
      "CCSS-OPC": 15730.73,
      "VIDA PLENA": 15742.92
    },
    "promedioSistema": 14553.69,
    "variacionDiariaPct": 0.01
  },
  {
    "dia": 9,
    "fecha": "2026-10-05",
    "valores": {
      "POPULAR": 14391.47,
      "BN-VITAL": 14130.48,
      "BCR-PENSION": 13721.97,
      "BACSJ PENSIONES": 13754.86,
      "CCSS-OPC": 15767.97,
      "VIDA PLENA": 15777.41
    },
    "promedioSistema": 14590.69,
    "variacionDiariaPct": 0.25
  },
  {
    "dia": 10,
    "fecha": "2026-10-06",
    "valores": {
      "POPULAR": 14402.88,
      "BN-VITAL": 14163.17,
      "BCR-PENSION": 13760.43,
      "BACSJ PENSIONES": 13799.67,
      "CCSS-OPC": 15765.44,
      "VIDA PLENA": 15784.23
    },
    "promedioSistema": 14612.64,
    "variacionDiariaPct": 0.15
  },
  {
    "dia": 11,
    "fecha": "2026-10-07",
    "valores": {
      "POPULAR": 14354.71,
      "BN-VITAL": 14096.5,
      "BCR-PENSION": 13692.02,
      "BACSJ PENSIONES": 13730.21,
      "CCSS-OPC": 15710.77,
      "VIDA PLENA": 15738.07
    },
    "promedioSistema": 14553.71,
    "variacionDiariaPct": -0.4
  },
  {
    "dia": 12,
    "fecha": "2026-10-08",
    "valores": {
      "POPULAR": 14250.6,
      "BN-VITAL": 14013.31,
      "BCR-PENSION": 13646.83,
      "BACSJ PENSIONES": 13686.83,
      "CCSS-OPC": 15604.46,
      "VIDA PLENA": 15677.42
    },
    "promedioSistema": 14479.91,
    "variacionDiariaPct": -0.51
  },
  {
    "dia": 13,
    "fecha": "2026-10-09",
    "valores": {
      "POPULAR": 14313.8,
      "BN-VITAL": 14026.15,
      "BCR-PENSION": 13683.9,
      "BACSJ PENSIONES": 13736.17,
      "CCSS-OPC": 15656.59,
      "VIDA PLENA": 15728.99
    },
    "promedioSistema": 14524.27,
    "variacionDiariaPct": 0.31
  },
  {
    "dia": 14,
    "fecha": "2026-10-10",
    "valores": {
      "POPULAR": 14274.49,
      "BN-VITAL": 13987.87,
      "BCR-PENSION": 13651.56,
      "BACSJ PENSIONES": 13704.09,
      "CCSS-OPC": 15614.21,
      "VIDA PLENA": 15699.16
    },
    "promedioSistema": 14488.56,
    "variacionDiariaPct": -0.25
  },
  {
    "dia": 15,
    "fecha": "2026-10-11",
    "valores": {
      "POPULAR": 14276.24,
      "BN-VITAL": 13989.36,
      "BCR-PENSION": 13653.34,
      "BACSJ PENSIONES": 13705.96,
      "CCSS-OPC": 15616.05,
      "VIDA PLENA": 15701.38
    },
    "promedioSistema": 14490.39,
    "variacionDiariaPct": 0.01
  },
  {
    "dia": 16,
    "fecha": "2026-10-12",
    "valores": {
      "POPULAR": 14247.18,
      "BN-VITAL": 13995.28,
      "BCR-PENSION": 13655.05,
      "BACSJ PENSIONES": 13717.91,
      "CCSS-OPC": 15595.98,
      "VIDA PLENA": 15696.81
    },
    "promedioSistema": 14484.7,
    "variacionDiariaPct": -0.04
  },
  {
    "dia": 17,
    "fecha": "2026-10-13",
    "valores": {
      "POPULAR": 14228.49,
      "BN-VITAL": 13937.49,
      "BCR-PENSION": 13625.48,
      "BACSJ PENSIONES": 13700.44,
      "CCSS-OPC": 15573.68,
      "VIDA PLENA": 15677.7
    },
    "promedioSistema": 14457.21,
    "variacionDiariaPct": -0.19
  },
  {
    "dia": 18,
    "fecha": "2026-10-14",
    "valores": {
      "POPULAR": 14150.4,
      "BN-VITAL": 13896.89,
      "BCR-PENSION": 13604.72,
      "BACSJ PENSIONES": 13672.77,
      "CCSS-OPC": 15509.34,
      "VIDA PLENA": 15642.87
    },
    "promedioSistema": 14412.83,
    "variacionDiariaPct": -0.31
  },
  {
    "dia": 19,
    "fecha": "2026-10-15",
    "valores": {
      "POPULAR": 14138.93,
      "BN-VITAL": 13798.53,
      "BCR-PENSION": 13582.77,
      "BACSJ PENSIONES": 13671.09,
      "CCSS-OPC": 15484.75,
      "VIDA PLENA": 15639.28
    },
    "promedioSistema": 14385.89,
    "variacionDiariaPct": -0.19
  },
  {
    "dia": 20,
    "fecha": "2026-10-16",
    "valores": {
      "POPULAR": 14052.13,
      "BN-VITAL": 13786.69,
      "BCR-PENSION": 13572.14,
      "BACSJ PENSIONES": 13674.82,
      "CCSS-OPC": 15442.26,
      "VIDA PLENA": 15616.31
    },
    "promedioSistema": 14357.39,
    "variacionDiariaPct": -0.2
  },
  {
    "dia": 21,
    "fecha": "2026-10-17",
    "valores": {
      "POPULAR": 14051.58,
      "BN-VITAL": 13785.93,
      "BCR-PENSION": 13571.97,
      "BACSJ PENSIONES": 13674.71,
      "CCSS-OPC": 15441.59,
      "VIDA PLENA": 15616.69
    },
    "promedioSistema": 14357.08,
    "variacionDiariaPct": 0
  },
  {
    "dia": 22,
    "fecha": "2026-10-18",
    "valores": {
      "POPULAR": 14053.33,
      "BN-VITAL": 13787.42,
      "BCR-PENSION": 13573.77,
      "BACSJ PENSIONES": 13676.58,
      "CCSS-OPC": 15443.43,
      "VIDA PLENA": 15618.9
    },
    "promedioSistema": 14358.9,
    "variacionDiariaPct": 0.01
  },
  {
    "dia": 23,
    "fecha": "2026-10-19",
    "valores": {
      "POPULAR": 14091.63,
      "BN-VITAL": 13759.82,
      "BCR-PENSION": 13577.62,
      "BACSJ PENSIONES": 13670.7,
      "CCSS-OPC": 15452.03,
      "VIDA PLENA": 15615.06
    },
    "promedioSistema": 14361.14,
    "variacionDiariaPct": 0.02
  },
  {
    "dia": 24,
    "fecha": "2026-10-20",
    "valores": {
      "POPULAR": 14073.09,
      "BN-VITAL": 13746.76,
      "BCR-PENSION": 13568.03,
      "BACSJ PENSIONES": 13675.35,
      "CCSS-OPC": 15445.49,
      "VIDA PLENA": 15624.23
    },
    "promedioSistema": 14355.49,
    "variacionDiariaPct": -0.04
  },
  {
    "dia": 25,
    "fecha": "2026-10-21",
    "valores": {
      "POPULAR": 14154.96,
      "BN-VITAL": 13808.19,
      "BCR-PENSION": 13623.98,
      "BACSJ PENSIONES": 13731.02,
      "CCSS-OPC": 15508.59,
      "VIDA PLENA": 15663.78
    },
    "promedioSistema": 14415.09,
    "variacionDiariaPct": 0.42
  },
  {
    "dia": 26,
    "fecha": "2026-10-22",
    "valores": {
      "POPULAR": 14079.14,
      "BN-VITAL": 13776.4,
      "BCR-PENSION": 13592.07,
      "BACSJ PENSIONES": 13707,
      "CCSS-OPC": 15436.23,
      "VIDA PLENA": 15610.33
    },
    "promedioSistema": 14366.86,
    "variacionDiariaPct": -0.33
  },
  {
    "dia": 27,
    "fecha": "2026-10-23",
    "valores": {
      "POPULAR": 14065.04,
      "BN-VITAL": 13721.33,
      "BCR-PENSION": 13576.36,
      "BACSJ PENSIONES": 13692.46,
      "CCSS-OPC": 15404.27,
      "VIDA PLENA": 15587.27
    },
    "promedioSistema": 14341.12,
    "variacionDiariaPct": -0.18
  },
  {
    "dia": 28,
    "fecha": "2026-10-24",
    "valores": {
      "POPULAR": 14032.55,
      "BN-VITAL": 13689.95,
      "BCR-PENSION": 13549.02,
      "BACSJ PENSIONES": 13664.86,
      "CCSS-OPC": 15368.88,
      "VIDA PLENA": 15562.27
    },
    "promedioSistema": 14311.26,
    "variacionDiariaPct": -0.21
  },
  {
    "dia": 29,
    "fecha": "2026-10-25",
    "valores": {
      "POPULAR": 14034.31,
      "BN-VITAL": 13691.46,
      "BCR-PENSION": 13550.82,
      "BACSJ PENSIONES": 13666.72,
      "CCSS-OPC": 15370.71,
      "VIDA PLENA": 15564.48
    },
    "promedioSistema": 14313.08,
    "variacionDiariaPct": 0.01
  },
  {
    "dia": 30,
    "fecha": "2026-10-26",
    "valores": {
      "POPULAR": 14092.46,
      "BN-VITAL": 13711.64,
      "BCR-PENSION": 13573.95,
      "BACSJ PENSIONES": 13688.75,
      "CCSS-OPC": 15419.06,
      "VIDA PLENA": 15572.56
    },
    "promedioSistema": 14343.07,
    "variacionDiariaPct": 0.21
  },
  {
    "dia": 31,
    "fecha": "2026-10-27",
    "valores": {
      "POPULAR": 14160.69,
      "BN-VITAL": 13795.96,
      "BCR-PENSION": 13620.36,
      "BACSJ PENSIONES": 13732.04,
      "CCSS-OPC": 15485.33,
      "VIDA PLENA": 15617.91
    },
    "promedioSistema": 14402.05,
    "variacionDiariaPct": 0.41
  }
];

export const SERIE_MENSUAL_RENTABILIDAD: RentabilidadMensualPunto[] = [
  {
    "mesId": "2025-10",
    "mesLabel": "Oct 25",
    "mesNombre": "Octubre 2025",
    "año": 2025,
    "valores": {
      "POPULAR": 11.32,
      "BN-VITAL": 9.76,
      "BCR-PENSION": 7.8,
      "BACSJ PENSIONES": 10.22,
      "CCSS-OPC": 6.97,
      "VIDA PLENA": 8.3
    },
    "promedioRealSistema": 9.99,
    "ipcAño": -1.87,
    "activosNetosCRC": 15710549576406
  },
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
    "activosNetosCRC": 15710549576406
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
    "activosNetosCRC": 15710549576406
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
    "activosNetosCRC": 15710549576406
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
    "activosNetosCRC": 15710549576406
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
    "activosNetosCRC": 15710549576406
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
    "activosNetosCRC": 15710549576406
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
    "activosNetosCRC": 15710549576406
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
    "activosNetosCRC": 15710549576406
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
    "activosNetosCRC": 15710549576406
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
    "activosNetosCRC": 15710549576406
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
    "activosNetosCRC": 15710549576406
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
