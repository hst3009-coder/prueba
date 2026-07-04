# Dashboard Centralizado

Scaffold funcional (con datos simulados) de la app que integra Tienda,
Finanzas & RH, Finanzas Personales y Notas, según los prompts originales.
**Todavía no está conectado a Firebase** — todo corre sobre datos mock en
`src/data/mockData.js`, tal como se pidió para esta primera entrega.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre la URL que te muestre la terminal (normalmente `http://localhost:5173`).

## Qué incluye

- **Dashboard**: resumen de las 3 áreas + gráfico + alertas de pagos por vencer.
- **Tienda & Inventario**: tabs de Inventario (con búsqueda y filtro por
  proveedor), Ventas, Proveedores y Pagos Fijos (marcar como pagado).
- **Finanzas & RH**: Gastos (filtrable por tipo, con gráfico), Nómina, Clientes.
- **Finanzas Personales**: filtros de período, cards de resumen, tabla de
  desglose + gráfico de pastel interactivo (clic en una porción filtra la
  tabla), presupuestos y metas con barras de progreso.
- **Notas**: estilo Notion con spaces, fijar notas, búsqueda y vínculos a
  otras secciones.

Todo el layout es responsive: sidebar colapsable en mobile/tablet.

## Conectar Firebase (próximo paso)

1. Regenera la API Key en Firebase Console — la que aparecía en tus notas
   quedó expuesta y no debe usarse.
2. Renombra `src/services/firebase.example.js` a `firebase.js` y crea un
   `.env.local` con tus credenciales (variables `VITE_FIREBASE_*`).
3. Instala el SDK: `npm install firebase`.
4. Reemplaza los imports de `src/data/mockData.js` en cada página por los
   `subscribeTo...` de `src/services/firebase.js`, guardando el resultado
   en `useState` dentro de cada página (o en un Context si prefieres
   compartir el estado global).
5. Aplica las reglas en `firebase/database.rules.example.json` (ajusta el
   nombre a `database.rules.json`) desde Firebase Console → Realtime
   Database → Reglas. Ahora mismo exigen que el usuario esté autenticado
   para leer o escribir cualquiera de las 3 fuentes; sube desde ahí según
   necesites (por ejemplo, restringir Finanzas Personales a un solo uid).
6. Implementa el login con `login()` / `logout()` ya expuestos en el
   template, y protege las rutas hasta que `auth.currentUser` exista.

## Estructura

```
src/
├── components/     # Card, Badge, DataTable, CategoryPie, SummaryCard, TrendCard
├── layout/         # Sidebar, Header
├── pages/          # Dashboard, Tienda, FinanzasRH, FinanzasPersonal, Notas
├── data/           # mockData.js — reemplazar por Firebase real
├── services/       # firebase.example.js — plantilla de conexión
└── lib/            # format.js — helpers de moneda/fecha/porcentaje
```
