# TaxiFlow - Módulo de Reportes y Estadísticas

## Resumen Ejecutivo

Se ha implementado un módulo completo de **Reportes y Estadísticas Operacionales** que cubre 6 casos de uso del sistema (CU10-CU15 del Paquete 3). La interfaz permite generar 4 tipos de reportes distintos con visualizaciones, indicadores clave y tablas de detalle, todo funcional con datos mock en memoria.

---

## Funcionalidades Implementadas

### 1. **Reporte de Ingresos** (CU10 - Generar reportes)

**Propósito:** Consolidar ingresos totales y analizarlos por modalidad de pago.

**Componentes:**
- **KPI Cards** (4 indicadores):
  - Total de ingresos ($)
  - Viajes registrados (cantidad)
  - Ingreso promedio por viaje ($)
  - Modalidades de pago (cantidad)

- **Visualización Gráfica:**
  - Chart.js bar chart: ingresos agrupados por tipo de pago (Credit Card, Cash, No Charge)
  - Colores consistentes con la paleta corporativa

- **Tabla Detalle:**
  - Modalidad de pago
  - Total por modalidad ($)
  - Porcentaje respecto al total

**Mapeo a CU10 (Generar reportes):**
- ✓ Consolidación de ingresos por período determinado
- ✓ Desglose por modalidad de pago
- ✓ Presentación de totales y promedios

---

### 2. **Análisis de Zonas** (CU11 - Analizar zonas con mayor demanda)

**Propósito:** Identificar las zonas geográficas con mayor volumen de viajes.

**Componentes:**
- **Top 10 Zonas:**
  - Análisis de viajes de recogida (pickup) por zona
  - Ordenadas por volumen descendente
  - Representación en gráfico de barras horizontales

- **Visualización Gráfica:**
  - Chart.js horizontal bar chart
  - Eje Y: nombres de zonas
  - Eje X: cantidad de viajes

- **Tabla Detalle:**
  - Nombre de zona
  - Cantidad de viajes
  - Porcentaje del total de viajes

**Mapeo a CU11 (Analizar zonas con mayor demanda):**
- ✓ Identificación de zonas con mayor concentración de viajes
- ✓ Visualización de patrones de demanda espacial
- ✓ Ranking de zonas por actividad

---

### 3. **Análisis de Horarios** (CU12 - Analizar horarios con mayor tráfico)

**Propósito:** Identificar las franjas horarias con mayor volumen de actividad.

**Componentes:**
- **Distribución Temporal:**
  - Análisis de viajes agrupados por hora del día (0-23h)
  - Datos derivados del campo `pickup_datetime`

- **Visualización Gráfica:**
  - Chart.js line chart con área rellena
  - Eje X: horas del día (00:00 - 23:00)
  - Eje Y: cantidad de viajes por hora
  - Permite identificar horas pico claramente

- **Tabla Detalle:**
  - Hora del día
  - Cantidad de viajes registrados
  - Porcentaje respecto al total

**Mapeo a CU12 (Analizar horarios con mayor tráfico):**
- ✓ Identificación de franjas horarias con mayor actividad
- ✓ Visualización de patrones temporales de demanda
- ✓ Apoyo a planificación operativa basada en horarios

---

### 4. **Estadísticas de Viajes** (CU13 - Generar estadísticas de viajes)

**Propósito:** Proporcionar indicadores estadísticos consolidados sobre el comportamiento de los viajes.

**Componentes:**

**KPI Cards** (4 indicadores derivados de cálculos):
- Distancia promedio (km)
- Duración promedio (minutos)
- Tarifa promedio ($)
- Rango de distancias (mín - máx en km)

**Visualización 1 - Distribución de Distancias:**
- Chart.js bar chart con 4 rangos:
  - 0-2 km
  - 2-5 km
  - 5-10 km
  - 10 km+
- Muestra cantidad de viajes en cada rango

**Visualización 2 - Distribución de Tarifas:**
- Chart.js bar chart con 4 rangos de precio:
  - <$10
  - $10-20
  - $20-30
  - $30+
- Muestra cantidad de viajes en cada rango

**Mapeo a CU13 (Generar estadísticas de viajes):**
- ✓ Cálculo de promedios: distancia, duración, tarifa
- ✓ Análisis de distribuciones por rangos
- ✓ Indicadores estadísticos consolidados

---

### 5. **Exportar Reportes** (CU14 - Exportar reportes)

**Funcionalidad:**
- Botón "⬇️ Exportar" en la interfaz de reportes
- Mock: muestra alert confirmando que "se descargará un archivo en formato CSV/PDF"
- En un backend real: generaría archivo descargable del reporte actual

**Mapeo a CU14:**
- ✓ Interfaz para exportar reportes
- ✓ Notificación visual de la acción

---

### 6. **Visualizar Indicadores Operativos** (CU15 - Visualizar indicadores operativos)

**Funcionalidad:**
- Dashboard integrado con indicadores en cada tipo de reporte
- KPI Cards en todos los reportes (4 al abrir cada sección)
- Gráficos múltiples para monitoreo visual
- Diseño de "tablero de control" coherente

**Mapeo a CU15:**
- ✓ Consolidación de indicadores clave en un panel
- ✓ Presentación de métricas principales sin ejecutar consultas individuales
- ✓ Actualizaciones visuales al cambiar de tipo de reporte

---

## Arquitectura Técnica

### Funciones Principales en `app.js`:

1. **`renderReports()`**
   - Renderiza la interfaz principal del módulo
   - Incluye selector de tipo de reporte, filtros y botones de acción
   - Inicia con tipo "ingresos" por defecto
   - Asigna event listeners a botones y selectores

2. **`renderReportContent(type)`**
   - Función dispatcher que según el `type` renderiza contenido específico
   - Calcula agregaciones y estadísticas desde `MOCK.trips` y `MOCK.payments`
   - Renderiza HTML con cards, gráficos y tablas
   - Inicializa Chart.js después de renderizar el DOM

### Filtros Disponibles:
- **Período desde / hasta** (inputs date)
- **Zona opcional** (select con dropdown de todas las zonas)
- **Tipo de reporte** (selector principal)

### Datos Utilizados:
- `MOCK.trips` - viajes con: vendor, zonas, tiempos, distancia, tarifa, pago, estado
- `MOCK.payments` - pagos con: monto, tipo, fecha asociada a viaje
- `MOCK.taxi_zones` - lista de zonas para filtros y análisis
- `MOCK.payment_types` - tipos de pago para desglose

---

## Coherencia con el Sistema

### Diseño Visual:
- Cards de estadísticas: mismo estilo que Dashboard
- Gráficos Chart.js: colores de paleta corporativa (#0d6efd, #6c757d, #adb5bd)
- Tablas: diseño consistente con otras secciones
- Sidebar: ícono de Reportes alineado con otros módulos

### Navegación SPA:
- Accesible desde sidebar → "Reportes"
- Cambio dinámico entre tipos de reportes sin recargar página
- Filtros aplicables en tiempo real (mock)

### Limitaciones Documentadas:
- Datos en memoria (se pierden al recargar)
- Filtros de período y zona no aplican realmente (la UI está lista para ello)
- Exportación es mockup (alerta visual)
- No hay persistencia ni backend

---

## Cobertura de CUs

| CU  | Nombre                              | Estado          | Nota                           |
|-----|-------------------------------------|-----------------|--------------------------------|
| 10  | Generar reportes                    | ✓ Implementado  | Reporte de Ingresos           |
| 11  | Analizar zonas con mayor demanda    | ✓ Implementado  | Top 10 zonas con gráficos     |
| 12  | Analizar horarios con mayor tráfico | ✓ Implementado  | Distribución horaria          |
| 13  | Generar estadísticas de viajes      | ✓ Implementado  | Promedios y distribuciones    |
| 14  | Exportar reportes                   | ✓ Implementado  | Mock (alerta visual)          |
| 15  | Visualizar indicadores operativos   | ✓ Implementado  | Tablero con KPIs              |

---

## Cómo Probar

### Desde el Navegador:
1. Abrir `frontend/index.html` o servir con `python -m http.server 8000`
2. Hacer clic en sidebar → **Reportes**
3. Ver reporte de ingresos (por defecto)
4. Cambiar tipo de reporte desde dropdown
5. Probar botones: Generar, Exportar
6. Revisar cada tipo de reporte en detalle

### Casos de Prueba:
- ✓ Reporte de Ingresos: verificar totales y distribución por tipo de pago
- ✓ Análisis de Zonas: identificar top 3-5 zonas en tabla y gráfico
- ✓ Análisis de Horarios: reconocer horas pico en gráfico de líneas
- ✓ Estadísticas: revisar promedios coherentes con datos mock
- ✓ Exportar: confirmar que muestra mensaje de confirmación

---

## Mejoras Futuras (si se conecta backend real)

- Aplicar filtros de período realmente sobre los datos
- Permitir filtrado por zona en todos los reportes
- Agregar filtro por modalidad de pago
- Implementar exportación real a CSV/PDF
- Agregar paginación a tablas grandes
- Permitir customización de rangos en distribuciones
- Agregar comparación período anterior
- Implementar gráficos adicionales (pie, scatter, etc.)
- Cacheo de reportes generados

---

**Versión:** 0.1 Mock UI  
**Fecha:** 2026-05-27  
**Autor:** Sistema TaxiFlow  
**Alcance:** ~25% funcional del proyecto (Paquete 3 + Dashboard + Gestión de Viajes)

