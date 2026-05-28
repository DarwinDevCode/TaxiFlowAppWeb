TaxiFlow - Mock UI

Este directorio contiene una SPA estática que representa una interfaz visual del sistema TaxiFlow (mock), implementada con HTML/CSS/JS y Bootstrap 5.

Estructura:
- index.html: archivo principal
- css/styles.css: estilos globales
- js/mock-data.js: datos mock tomados del modelo SQL
- js/app.js: lógica SPA mínima para navegar entre páginas

Cómo ver la UI (Windows):
1. Abrir el archivo `frontend/index.html` en un navegador (doble clic) o
2. Servir mediante Python: abrir PowerShell y ejecutar:
   python -m http.server 8000 ; Start-Process http://localhost:8000/frontend/index.html

Notas:
- No hay backend ni conexiones a BD. Todos los datos son mock.
- Las pantallas implementadas: Dashboard, Gestión de Viajes (lista, filtros, modal registrar), Pagos (resumen), Reportes (4 tipos).
- Diseñado para presentaciones, capturas y documentación.

PANTALLAS IMPLEMENTADAS:

1. Dashboard
   - KPIs: viajes totales, ingresos aproximados, zonas únicas.
   - Gráficos: viajes por día (barra), distribución por tipo de pago (doughnut).
   - Tabla: últimos viajes registrados.

2. Gestión de Viajes
   - Tabla completa de viajes con filtros (fecha, zona).
   - Badges de estado: COMPLETED (verde), CANCELLED (rojo), IN_PROGRESS (amarillo).
   - Botón "+ Registrar viaje" abre modal con formulario.
   - Edición simulada (mock).

3. Pagos
   - Tabla de pagos con ID, Trip ID, monto y fecha.
   - Total acumulado en header.

4. Reportes y Estadísticas Operacionales (NUEVO)
   - Selector de tipo de reporte: 4 opciones
     - Reporte de Ingresos (CU10):
       * KPIs: total ingresos, viajes registrados, ingreso promedio, modalidades
       * Gráfico: barras de ingresos por modalidad de pago
       * Tabla: desglose de ingresos por tipo de pago con porcentajes
     
     - Análisis de Zonas (CU11):
       * Top 10 zonas de recogida por volumen de viajes
       * Gráfico: barras horizontales ordenadas por cantidad
       * Tabla: zonas, cantidad de viajes, porcentaje del total
     
     - Análisis de Horarios (CU12):
       * Distribución de viajes por hora del día (0-23h)
       * Gráfico: línea con tendencia temporal
       * Tabla: hora, cantidad de viajes, porcentaje
     
     - Estadísticas de Viajes (CU13):
       * KPIs: distancia promedio, duración promedio, tarifa promedio, rango de distancias
       * Gráfico 1: distribución de distancias por rangos (0-2, 2-5, 5-10, 10km+)
       * Gráfico 2: distribución de tarifas por rangos (<$10, $10-20, $20-30, $30+)
   
   - Filtros globales: período (desde/hasta), zona opcional
   - Botón "Generar" para actualizar reporte
   - Botón "Exportar" (mock) para simular descarga en CSV/PDF

Mapeo a Casos de Uso (CUs) implementados:

PAQUETE 1 - GESTIÓN DE VIAJES:
✓ CU01 - Registrar viaje (Modal formulario en Gestión de Viajes)
✓ CU02 - Consultar viajes (Tabla de viajes con listado)
✓ CU05 - Filtrar viajes (Filtros por fecha y zona)

PAQUETE 2 - GESTIÓN DE PAGOS:
✓ CU06 - Registrar pago (Pago asociado al registrar viaje)
✓ CU08 - Consultar pagos (Tabla de Pagos)
✓ CU09 - Consultar ingresos por período (Dashboard + Reporte de Ingresos)

PAQUETE 3 - REPORTES Y ESTADÍSTICAS:
✓ CU10 - Generar reportes (Reporte de Ingresos)
✓ CU11 - Analizar zonas con mayor demanda (Análisis de Zonas)
✓ CU12 - Analizar horarios con mayor tráfico (Análisis de Horarios)
✓ CU13 - Generar estadísticas de viajes (Estadísticas de Viajes)
✓ CU14 - Exportar reportes (Botón de exportación - mock)
✓ CU15 - Visualizar indicadores operativos (Dashboard + Reportes con KPIs)

PAQUETE 4 - ADMINISTRACIÓN:
✗ CU16-CU19 (No implementados - requerirían backend real)

Datos Mock:
- 30 viajes generados automáticamente con timestamps aleatorios
- 3 vendors (Yellow Taxi Co., City Cabs)
- 3 tipos de pago (Credit Card, Cash, No Charge)
- 4 zonas de taxi (Chelsea, Midtown, JFK Airport, Brooklyn Heights)
- Estados de viaje variados (COMPLETED, CANCELLED, IN_PROGRESS)

Para probar:
1. Dashboard: revisar KPIs y gráficos
2. Gestión de Viajes: filtrar, crear nuevo viaje (modal)
3. Pagos: ver tabla de pagos
4. Reportes: cambiar entre los 4 tipos de reportes, generar, filtrar, exportar (mock)

