# 🎬 GUÍA VISUAL DE PANTALLAS - QUÉ VER EN CADA SECCIÓN

## 📊 DASHBOARD (Pantalla inicial)

### Qué verás:
```
┌─────────────────────────────────────────────────────────────┐
│ Panel de Control                                            │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ [Card]          [Card]          [Card]                     │
│ Viajes: 30      Ingresos        Zonas: 4                   │
│                 $524.57                                     │
│                                                             │
│ ┌─────────────────────┐  ┌─────────────────────┐          │
│ │ Viajes por día      │  │ Distribución        │          │
│ │ (Bar Chart)         │  │ por tipo de pago    │          │
│ │                     │  │ (Doughnut Chart)    │          │
│ └─────────────────────┘  └─────────────────────┘          │
│                                                             │
│ Últimos viajes:                                             │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ ID  │ Pickup │ Dropoff │ Zone1 │ Zone2 │ Total │    │   │
│ ├─────┼────────┼─────────┼───────┼───────┼───────┤    │   │
│ │1000 │ ...    │ ...     │ ...   │ ...   │ $5.50 │    │   │
│ │1001 │ ...    │ ...     │ ...   │ ...   │ $8.20 │    │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Datos que ves:
- ✓ 3 cards de KPIs
- ✓ 2 gráficos (viajes por día, distribución de pagos)
- ✓ Tabla con últimos 8 viajes

---

## 🚖 GESTIÓN DE VIAJES

### Pantalla:
```
┌─────────────────────────────────────────────────────────────┐
│ Gestión de Viajes              [+ Registrar viaje]         │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ [Fecha desde▼] [Fecha hasta▼] [Zona▼] [Aplicar] [Limpiar]│
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ ID │ Pickup  │ Dropoff │ Pickup Zone │ Dropoff Zone│   │
│ │    │         │         │             │             │   │
│ ├────┼─────────┼─────────┼─────────────┼─────────────┤   │
│ │1000│23-05-26 │23-05-26 │ Chelsea     │ Midtown    │   │
│ │    │10:30 AM │10:45 AM │             │            │   │
│ ├────┼─────────┼─────────┼─────────────┼─────────────┤   │
│ │1001│23-05-25 │23-05-25 │ Midtown     │ JFK Airport│   │
│ │    │02:15 PM │03:10 PM │             │            │   │
│ ├────┴─────────┴─────────┴─────────────┴─────────────┤   │
│ │   (scrollea para ver más filas)                   │   │
│ └──────────────────────────────────────────────────────┘   │
│                                                             │
│ Cada fila tiene:                                            │
│ • Hover effect (fondo claro)                                │
│ • Badge de estado: COMPLETED ✓ CANCELLED ✗ IN_PROGRESS ⟳ │
│ • Botón [Editar] (abre modal)                               │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Interacciones:
- ✓ Filtrar por fecha (desde/hasta)
- ✓ Filtrar por zona (dropdown con todas las zonas)
- ✓ Botón "Aplicar" para filtrar tabla
- ✓ Botón "Limpiar" para restaurar vista completa
- ✓ Botón "+ Registrar viaje" → abre MODAL
- ✓ Botón "Editar" en cada fila → abre MODAL con datos

### MODAL: Registrar / Editar Viaje
```
┌────────────────────────────────────┐
│ Registrar / Editar viaje       [X] │
├────────────────────────────────────┤
│                                    │
│ [Vendor▼]          [Tipo pago▼]   │
│                                    │
│ [Zona pickup▼]     [Zona dropoff▼]│
│                                    │
│ [Pickup datetime]  [Dropoff datetime]
│                                    │
│ [Pasajeros]        [Distancia (km)]
│                                    │
│ [Total ($)]                        │
│                                    │
│      [Cancelar]   [Guardar]       │
└────────────────────────────────────┘
```

---

## 💳 PAGOS

### Pantalla:
```
┌─────────────────────────────────────────────────────────────┐
│ Pagos                          Total: $XXXX.XX              │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ ┌──────────────────────────────────────────────────────┐   │
│ │ ID Pago │ Trip ID │ Monto   │ Fecha              │   │
│ ├─────────┼─────────┼─────────┼────────────────────┤   │
│ │2001     │1000     │$5.50    │23-05-26 10:45 AM   │   │
│ │2002     │1001     │$8.20    │23-05-25 03:10 PM   │   │
│ │2003     │1002     │$6.75    │23-05-24 11:20 AM   │   │
│ │...      │...      │...      │...                 │   │
│ │         │         │         │                    │   │
│ │         │         │ TOTAL → │$XXXX.XX            │   │
│ └──────────────────────────────────────────────────┘   │
│                                                             │
│ (scrollea para ver más registros)                           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Datos que ves:
- ✓ Tabla de 30 pagos
- ✓ Columnas: Payment ID, Trip ID, Monto, Fecha
- ✓ Total acumulado en header

---

## 📊 REPORTES Y ESTADÍSTICAS OPERACIONALES (NUEVO)

### Panel de Control de Reportes:
```
┌─────────────────────────────────────────────────────────────┐
│ Reportes y Estadísticas Operacionales                       │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐ │
│ │ [Tipo de reporte▼]  [Desde▼]  [Hasta▼]  [Zona▼]        │ │
│ │   • Reporte de Ingresos                                │ │
│ │   • Análisis de Zonas                  [Generar][Exportar]
│ │   • Análisis de Horarios               │
│ │   • Estadísticas de Viajes             │
│ └─────────────────────────────────────────────────────────┘ │
│                                                             │
│ ═══════════════════════════════════════════════════════════ │
│ CONTENIDO DEL REPORTE (dinámico según selección)           │
│ ═══════════════════════════════════════════════════════════ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

### REPORTE 1: INGRESOS (CU10)

```
┌─────────────────────────────────────────────────────────────┐
│ REPORTE: INGRESOS                                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ [Card: Total]    [Card: Viajes]  [Card: Promedio] [Card]  │
│ $524.57          30               $17.49          Modalid │
│                                                             │
│ ┌──────────────────────────────┐ ┌───────────────────────┐│
│ │ Ingresos por modalidad       │ │ Detalles:             ││
│ │ (Bar Chart)                  │ │                       ││
│ │                              │ │ Modalidad  │ Total    ││
│ │ ████ Credit Card: $200       │ │ CC: $200   │ 38.1%   ││
│ │ ███  Cash: $180              │ │ Cash: $180 │ 34.3%   ││
│ │ ██   No Charge: $144         │ │ NC: $144   │ 27.5%   ││
│ │                              │ │                       ││
│ └──────────────────────────────┘ └───────────────────────┘│
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Datos que ves:
- ✓ 4 KPI cards
- ✓ Bar chart: ingresos por modalidad
- ✓ Tabla: desglose con porcentajes

---

### REPORTE 2: ANÁLISIS DE ZONAS (CU11)

```
┌─────────────────────────────────────────────────────────────┐
│ REPORTE: ANÁLISIS DE ZONAS                                  │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Top 10 Zonas de recogida por demanda                        │
│                                                             │
│ ┌─────────────────────────────────────────────────────┐   │
│ │ Chelsea ████████████ 15 viajes (50%)                 │   │
│ │ Midtown ██████ 7 viajes (23%)                        │   │
│ │ JFK ████ 5 viajes (16%)                             │   │
│ │ Brooklyn ██ 3 viajes (10%)                          │   │
│ │                                                     │   │
│ │ (Horizontal Bar Chart)                              │   │
│ │                                                     │   │
│ └─────────────────────────────────────────────────────┘   │
│                                                             │
│ ┌─────────────────────────────────────────────────────┐   │
│ │ Zona          │ Viajes │ % del total                 │   │
│ ├───────────────┼────────┼──────────────               │   │
│ │ Chelsea       │  15    │ 50%                         │   │
│ │ Midtown       │   7    │ 23%                         │   │
│ │ JFK Airport   │   5    │ 16%                         │   │
│ │ Brooklyn      │   3    │ 10%                         │   │
│ └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Datos que ves:
- ✓ Top 10 zonas ordenadas
- ✓ Horizontal bar chart (fácil lectura)
- ✓ Tabla con porcentajes

---

### REPORTE 3: ANÁLISIS DE HORARIOS (CU12)

```
┌─────────────────────────────────────────────────────────────┐
│ REPORTE: ANÁLISIS DE HORARIOS                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ Distribución de viajes por hora del día                     │
│                                                             │
│ ┌─────────────────────────────────────────────────────┐   │
│ │                                                     │   │
│ │ Viajes                   ╱╲                        │   │
│ │  10    ╱─╲              ╱  ╲                       │   │
│ │   8   ╱   ╲      ╱╲    ╱    ╲╱─╲                  │   │
│ │   6  ╱     ╲    ╱  ╲  ╱        │   ╲              │   │
│ │   4 ╱       ╲  ╱    ╲╱         │    ╲    ╱─╲     │   │
│ │   2╱         ╲╱              │      ╲  ╱   ╲    │   │
│ │   0                                    ╱      ╲  │   │
│ │  00h 04h 08h 12h 16h 20h 00h          (Hora)   │   │
│ │           (Line Chart)                         │   │
│ │                                                     │   │
│ └─────────────────────────────────────────────────────┘   │
│                                                             │
│ ┌─────────────────────────────────────────────────────┐   │
│ │ Hora │ Cantidad de viajes │ % del total             │   │
│ ├──────┼────────────────────┼────────────────          │   │
│ │06:00 │ 8                  │ 26%                      │   │
│ │08:00 │ 5                  │ 16%                      │   │
│ │10:00 │ 7                  │ 23%                      │   │
│ │16:00 │ 4                  │ 13%                      │   │
│ │20:00 │ 3                  │ 10%                      │   │
│ │...   │ ...                │ ...                      │   │
│ └─────────────────────────────────────────────────────┘   │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Datos que ves:
- ✓ Distribución por las 24 horas del día
- ✓ Line chart con tendencia clara (horas pico visibles)
- ✓ Tabla de detalle

---

### REPORTE 4: ESTADÍSTICAS DE VIAJES (CU13)

```
┌─────────────────────────────────────────────────────────────┐
│ REPORTE: ESTADÍSTICAS DE VIAJES                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ [Distancia promedio] [Duración promedio] [Tarifa promedio] │
│ 4.52 km              22.3 min             $17.49            │
│                                                             │
│ [Rango de distancias]                                       │
│ 0.50 - 15.30 km                                             │
│                                                             │
│ ┌──────────────────────────┐ ┌──────────────────────────┐ │
│ │ Distribución Distancias  │ │ Distribución Tarifas    │ │
│ │                          │ │                         │ │
│ │ ████ 0-2km: 12 (40%)    │ │ ████ <$10: 10 (33%)   │ │
│ │ ███  2-5km: 10 (33%)    │ │ ███  $10-20: 12 (40%) │ │
│ │ ██   5-10km: 6 (20%)    │ │ ██   $20-30: 5 (16%)  │ │
│ │ █    10+km: 2 (7%)      │ │ █    $30+: 3 (10%)    │ │
│ │                          │ │                         │ │
│ │ (Bar Chart)              │ │ (Bar Chart)             │ │
│ │                          │ │                         │ │
│ └──────────────────────────┘ └──────────────────────────┘ │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Datos que ves:
- ✓ 4 KPI cards con promedios calculados
- ✓ 2 bar charts: distribuciones por rangos
- ✓ Análisis de comportamiento del viaje

---

## 🔍 BÚSQUEDA GLOBAL (Topbar)

En la barra superior derecha:
```
┌──────────────────────────┬────┐
│ Buscar viajes, zonas ... │ 🔍 │
└──────────────────────────┴────┘
```

**Funciones:**
- Buscar por ID de viaje (ej: 1005)
- Buscar por nombre de zona (ej: Chelsea)
- Localiza y destaca en la tabla

---

## 🎨 ELEMENTOS VISUALES

### Badges de Estado (en tabla de viajes):
- 🟢 **COMPLETED** → Verde (viaje completado)
- 🔴 **CANCELLED** → Rojo (viaje cancelado)
- 🟡 **IN_PROGRESS** → Amarillo (viaje en curso)

### Colores Corporativos:
- Primario: Azul #0d6efd
- Secundario: Gris neutral
- Texto: Gris oscuro
- Fondo: Gris muy claro

### Elementos Interactivos:
- Hover en filas de tabla (fondo claro)
- Hover en botones (cambio de tonalidad)
- Transiciones suaves (0.2s)
- Desplazamiento leve en items del sidebar

---

## 📱 RESPONSIVE (Mobile)

En pantallas pequeñas:
- Sidebar se colapsa (icono ☰ en topbar)
- Tablas se hacen scrolleables horizontalmente
- Modales se adaptan al ancho
- Gráficos se redimensionan

---

## ✅ CHECKLIST PARA PROBAR

Abre el navegador y prueba en orden:

1. **Dashboard**
   - [ ] Ver 3 cards de KPIs
   - [ ] Gráfico de viajes por día
   - [ ] Gráfico de distribución de pagos
   - [ ] Tabla de últimos viajes

2. **Gestión de Viajes**
   - [ ] Ver tabla completa (30 filas)
   - [ ] Ver badges de estado en cada fila
   - [ ] Filtrar por fecha (aplicar/limpiar)
   - [ ] Filtrar por zona
   - [ ] Clic "+ Registrar viaje" → abre modal
   - [ ] Completar formulario y guardar
   - [ ] Confirmar que nueva fila aparece arriba

3. **Pagos**
   - [ ] Ver tabla de pagos
   - [ ] Ver total acumulado

4. **Reportes** (cambiar entre cada uno)
   - [ ] Reporte de Ingresos (4 KPIs + bar + tabla)
   - [ ] Análisis de Zonas (top 10 + horizontal bar + tabla)
   - [ ] Análisis de Horarios (24h + line chart + tabla)
   - [ ] Estadísticas de Viajes (4 KPIs + 2 bar charts)

5. **Búsqueda Global**
   - [ ] Buscar por ID (ej: 1000)
   - [ ] Buscar por zona (ej: Chelsea)

6. **Responsividad**
   - [ ] Redimensionar ventana
   - [ ] Abrir en mobile

---

**¡Listo para explorar! 🚀**

