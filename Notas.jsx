// ─────────────────────────────────────────────────────────────
// Datos simulados de las 3 Realtime Databases de Firebase.
// Cuando conectes Firebase real, reemplaza estas constantes por
// listeners onValue() sobre las mismas formas de datos.
// ─────────────────────────────────────────────────────────────

export const DATABASES = [
  {
    id: 'db1',
    key: 'ai-studio-6b70c362-a479-4ea0-8bb5-1686dcd422ee',
    nombre: 'Tienda & Inventario',
    icono: '🏪',
    color: 'var(--color-accent)',
  },
  {
    id: 'db2',
    key: 'ai-studio-74761c75-22b4-4132-8f2e-603bd6848191',
    nombre: 'Finanzas & RH',
    icono: '💼',
    color: 'var(--color-warning)',
  },
  {
    id: 'db3',
    key: 'ai-studio-bf7f468a-a141-43f6-bdcd-8c950ea8248a',
    nombre: 'Finanzas Personales',
    icono: '💰',
    color: 'var(--color-positive)',
  },
];

// ---------- DATABASE 1: Tienda / Suplidora ----------
export const inventario = [
  { id: 'prod001', nombre: 'Champú Reparador X', cantidad: 45, precio: 250, proveedor: 'Distribuidora ABC', ultimaVenta: '2026-06-28' },
  { id: 'prod002', nombre: 'Acondicionador X', cantidad: 38, precio: 280, proveedor: 'Distribuidora ABC', ultimaVenta: '2026-06-27' },
  { id: 'prod003', nombre: 'Crema Peinar Rizos', cantidad: 12, precio: 420, proveedor: 'BelleTech RD', ultimaVenta: '2026-06-30' },
  { id: 'prod004', nombre: 'Aceite de Argán 100ml', cantidad: 6, precio: 650, proveedor: 'BelleTech RD', ultimaVenta: '2026-06-25' },
  { id: 'prod005', nombre: 'Shampoo Anticaspa', cantidad: 22, precio: 310, proveedor: 'Distribuidora ABC', ultimaVenta: '2026-06-29' },
  { id: 'prod006', nombre: 'Mascarilla Capilar 500g', cantidad: 9, precio: 780, proveedor: 'Nordic Hair Co.', ultimaVenta: '2026-06-22' },
  { id: 'prod007', nombre: 'Gel Fijador Fuerte', cantidad: 51, precio: 195, proveedor: 'Distribuidora ABC', ultimaVenta: '2026-07-01' },
  { id: 'prod008', nombre: 'Tinte Castaño Natural', cantidad: 4, precio: 540, proveedor: 'Nordic Hair Co.', ultimaVenta: '2026-06-20' },
];

export const ventasTienda = [
  { id: 'vta001', fecha: '2026-07-03', cliente: 'Yolanda Peña', monto: 5000, productos: ['prod001', 'prod002'], estado: 'completada' },
  { id: 'vta002', fecha: '2026-07-03', cliente: 'Salón Bella Vista', monto: 12400, productos: ['prod006', 'prod008'], estado: 'completada' },
  { id: 'vta003', fecha: '2026-07-02', cliente: 'Cliente mostrador', monto: 890, productos: ['prod007'], estado: 'completada' },
  { id: 'vta004', fecha: '2026-07-02', cliente: 'Estética Luz', monto: 3200, productos: ['prod003'], estado: 'pendiente' },
  { id: 'vta005', fecha: '2026-07-01', cliente: 'Cliente mostrador', monto: 1450, productos: ['prod005'], estado: 'completada' },
  { id: 'vta006', fecha: '2026-06-30', cliente: 'Salón Bella Vista', monto: 7600, productos: ['prod004'], estado: 'completada' },
  { id: 'vta007', fecha: '2026-06-29', cliente: 'Estética Luz', monto: 2100, productos: ['prod001'], estado: 'completada' },
];

export const proveedores = [
  { id: 'prov001', nombre: 'Distribuidora ABC', contacto: '809-555-0102', saldo: 18500, ultimaCompra: '2026-06-24' },
  { id: 'prov002', nombre: 'BelleTech RD', contacto: '829-555-0177', saldo: 6200, ultimaCompra: '2026-06-18' },
  { id: 'prov003', nombre: 'Nordic Hair Co.', contacto: '849-555-0143', saldo: 0, ultimaCompra: '2026-06-10' },
];

export const pagosFijosTienda = [
  { id: 'pf001', nombre: 'Alquiler local', monto: 32000, frecuencia: 'Mensual', proximoPago: '2026-07-05', pagado: false },
  { id: 'pf002', nombre: 'Electricidad', monto: 8400, frecuencia: 'Mensual', proximoPago: '2026-07-08', pagado: false },
  { id: 'pf003', nombre: 'Internet local', monto: 2500, frecuencia: 'Mensual', proximoPago: '2026-07-15', pagado: true },
];

// ---------- DATABASE 2: Finanzas y RH ----------
export const gastosRH = [
  { id: 'gasto001', tipo: 'fijo', nombre: 'Renta oficina', monto: 10000, fecha: '2026-07-01' },
  { id: 'gasto002', tipo: 'variable', nombre: 'Suministros de oficina', monto: 2350, fecha: '2026-07-02' },
  { id: 'gasto003', tipo: 'fijo', nombre: 'Seguro colectivo', monto: 6800, fecha: '2026-07-01' },
  { id: 'gasto004', tipo: 'cesantia', nombre: 'Liquidación M. Reyes', monto: 24500, fecha: '2026-06-28' },
  { id: 'gasto005', tipo: 'variable', nombre: 'Mantenimiento equipos', monto: 3100, fecha: '2026-06-26' },
];

export const nomina = [
  { id: 'emp001', nombre: 'Juan Ramírez', monto: 35000, estado: 'pendiente', fecha_vencimiento: '2026-07-15' },
  { id: 'emp002', nombre: 'Carla Sosa', monto: 28000, estado: 'pagado', fecha_vencimiento: '2026-06-30' },
  { id: 'emp003', nombre: 'Halid Fernández', monto: 42000, estado: 'pendiente', fecha_vencimiento: '2026-07-15' },
  { id: 'emp004', nombre: 'Deyanira Cruz', monto: 26500, estado: 'pagado', fecha_vencimiento: '2026-06-30' },
];

export const clientesRH = [
  { id: 'cli001', nombre: 'Salón Bella Vista', saldo: 4200, ultimasCompras: 3, creditoDisponible: 15000, activo: true },
  { id: 'cli002', nombre: 'Estética Luz', saldo: 0, ultimasCompras: 5, creditoDisponible: 20000, activo: true },
  { id: 'cli003', nombre: 'Spa Relax', saldo: 8900, ultimasCompras: 1, creditoDisponible: 10000, activo: false },
];

// ---------- DATABASE 3: Finanzas Personales ----------
export const categoriasPersonal = [
  { nombre: 'Comida Fuera', monto: 8500, porcentaje: 20 },
  { nombre: 'Gasolina', monto: 7200, porcentaje: 17 },
  { nombre: 'Otros', monto: 6800, porcentaje: 16 },
  { nombre: 'Uber', monto: 6400, porcentaje: 15 },
  { nombre: 'Supermercado', monto: 4800, porcentaje: 11 },
  { nombre: 'Internet', monto: 3400, porcentaje: 8 },
  { nombre: 'Gym', monto: 1700, porcentaje: 4 },
  { nombre: 'Equipos', monto: 1250, porcentaje: 3 },
  { nombre: 'Delivery', monto: 1050, porcentaje: 2 },
  { nombre: 'Streaming', monto: 950, porcentaje: 2 },
];

export const resumenPersonal = {
  periodo: 'JUNIO 2026',
  balanceTotal: 42551.94,
  cambioBalance: -5200,
  ingresos: 0,
  cambioIngresos: 0,
  gastos: 42551.94,
  cambioGastos: 15,
};

export const budgets = [
  { id: 'budget001', nombre: 'Comida', limite: 10000, gastado: 8500, mes: '2026-07' },
  { id: 'budget002', nombre: 'Transporte', limite: 8000, gastado: 6400, mes: '2026-07' },
  { id: 'budget003', nombre: 'Entretenimiento', limite: 3000, gastado: 1900, mes: '2026-07' },
];

export const goals = [
  { id: 'goal001', nombre: 'Fondo de emergencia', meta: 100000, actual: 62000 },
  { id: 'goal002', nombre: 'Viaje fin de año', meta: 40000, actual: 15500 },
];

export const transaccionesPersonal = [
  { id: 'txn001', monto: 1200, categoria: 'Comida Fuera', fecha: '2026-07-03', tipo: 'gasto', descripcion: 'Cena con amigos' },
  { id: 'txn002', monto: 2500, categoria: 'Gasolina', fecha: '2026-07-02', tipo: 'gasto', descripcion: 'Tanque lleno' },
  { id: 'txn003', monto: 850, categoria: 'Streaming', fecha: '2026-07-01', tipo: 'gasto', descripcion: 'Suscripciones' },
  { id: 'txn004', monto: 3400, categoria: 'Internet', fecha: '2026-06-30', tipo: 'gasto', descripcion: 'Factura mensual' },
];

// ---------- NOTAS (tipo Notion) ----------
export const notasIniciales = [
  {
    id: 'nota001',
    titulo: 'Revisión de Presupuesto Q3',
    space: 'Finanzas',
    tags: ['#finanzas', '#importante'],
    asignadoA: 'Halid',
    fechaLimite: '2026-07-15',
    fijada: true,
    contenido: 'Revisar gastos de junio\nAprobar presupuesto Q3\nHablar con proveedor ABC\nVincular: Ver gastos de junio',
    vinculo: { tipo: 'gastos', label: 'Ver gastos de junio' },
  },
  {
    id: 'nota002',
    titulo: 'Reposición de inventario bajo',
    space: 'Tienda',
    tags: ['#inventario'],
    asignadoA: 'Juan',
    fechaLimite: '2026-07-08',
    fijada: false,
    contenido: 'Aceite de Argán y Tinte Castaño están por debajo de 10 unidades. Contactar a Nordic Hair Co.',
    vinculo: { tipo: 'proveedores', label: 'Ver Nordic Hair Co.' },
  },
  {
    id: 'nota003',
    titulo: 'Seguimiento nómina julio',
    space: 'RH',
    tags: ['#rh', '#pendiente'],
    asignadoA: 'Carla',
    fechaLimite: '2026-07-15',
    fijada: false,
    contenido: 'Confirmar pagos pendientes de Juan y Halid antes del 15.',
    vinculo: { tipo: 'nomina', label: 'Ver nómina' },
  },
];

export const SPACES = ['Finanzas', 'Tienda', 'RH', 'General'];
