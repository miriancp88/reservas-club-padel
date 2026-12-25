# Seguimiento semanal

Cada domingo comparo el estado del tablero de GitHub Projects con el cronograma y anoto aquí cómo voy.

## Qué hago cada domingo (15 minutos)

1. Abro el [tablero](https://github.com/users/miriancp88/projects/1) y muevo cada tarea a su columna real: Pendiente, En curso, En revisión o Hecho.
2. Miro el Gantt de [plan-de-ejecucion.md](plan-de-ejecucion.md) y compruebo si voy adelantada, al día o con retraso.
3. Anoto en la tabla de abajo las tareas hechas esa semana y el estado respecto al cronograma.
4. Si hay retraso, escribo el ajuste: absorberlo con el margen (8 al 14 de febrero de 2027) o aplicar la gestión de cambios (ver [cambios.md](cambios.md)).
5. Repaso las incidencias abiertas y las decisiones nuevas ([decisiones.md](decisiones.md)).
6. Hago la copia de seguridad semanal: exporto la base de datos y copio la carpeta del proyecto a OneDrive.

## Tabla semanal

| Semana (domingo) | Tareas hechas | Estado respecto al cronograma | Ajustes |
|---|---|---|---|
| 22/11/2026 | Plan de seguimiento y control (Fase 4A) en preparación. Sin tareas T01 a T15 cerradas | Entregas del ciclo en marcha; el desarrollo del servidor aún no empieza | – |
| 29/11/2026 | Entrega de la Fase 4A (plan de seguimiento y control) y de la Fase 4B (prototipo y guía de estilo en Figma). Sin tareas T01 a T15 cerradas | Avanzo en el diseño; el servidor sigue sin empezar | T03 pasa a «En curso» |
| 06/12/2026 | Empieza el periodo de la Fase 5A (prototipo con Bootstrap, del 7 al 20/12). Sin tareas T01 a T15 cerradas | Servidor sin empezar | – |
| 13/12/2026 | Periodo de trabajo de la Fase 5A. Sin tareas T01 a T15 cerradas | Servidor sin empezar | – |
| 20/12/2026 | Termina el periodo de la Fase 5A. Sin tareas T01 a T15 cerradas | Servidor sin empezar | – |
| 25/12/2026 (revisión atrasada) | Tablero tras la revisión: 12 tareas en Pendiente, 2 En curso (T01 y T10), 1 En revisión (T03) y ninguna en Hecho. Hecho fuera de esas tareas: prototipo estático con Bootstrap (F5A) y calendario de reservas en JavaScript con datos de prueba (F5B), que adelantan parte de T03 y T10 | Por debajo del cronograma de desarrollo: el servidor (T04 a T09) no se ha empezado | Dar prioridad a T04 y T05 en cuanto terminen las entregas de la Fase 5. Si no se recupera, aplicar la gestión de cambios y recortar funciones no esenciales |
| 27/12/2026 | Por rellenar | | |

Las filas del 22/11 al 20/12 las he anotado el 25/12 a partir del calendario de entregas y del estado del tablero, no son revisiones hechas en esos domingos. El proyecto es una simulación del curso y las fechas de las entregas se han ido conociendo por el camino, por eso el plan se ha adaptado (ver [cambios.md](cambios.md), cambio C01).

## Notas del día

### 28/11/2026 (sábado)

- T03 (Bocetos y plantilla base) pasa a «En curso». Tengo hechos los bocetos de las pantallas esenciales, la guía de estilo y el prototipo en Figma. Falta la lista de recursos con su licencia y la plantilla que se vea bien en móvil y ordenador.
- T01 (Preparar el entorno y el repositorio) sigue «En curso».
- Ninguna tarea está en «Hecho» todavía.
- He creado en docs/ las plantillas de seguimiento: pruebas, cambios, usuarios, requisitos e indicadores, y la plantilla de incidencias en GitHub.
- No hay pruebas ejecutadas ni incidencias registradas.

### 25/12/2026 (viernes)

- He hecho el prototipo estático con Bootstrap 5 (cuatro pantallas: inicio, reservar, clases e iniciar sesión).
- He programado el calendario de la pantalla de reserva en JavaScript, con datos de prueba y gestión de eventos con delegación. Está en la carpeta [`web/`](../web/).
- Los datos inventados del club que uso siempre son: nombre «Club de pádel», correo reservas@clubpadel.test y teléfono 965 000 000.
- Pendiente de la Fase 5B: repetir las pruebas del calendario yo misma, grabar el vídeo y subir el PDF.
- Estado del tablero antes de la revisión: 13 en Pendiente, 2 En curso (T01 y T03), 0 En revisión y 0 Hecho. Hoy he movido T03 a «En revisión» y T10 a «En curso». Ahora hay 12 en Pendiente, 2 En curso (T01 y T10), 1 En revisión (T03) y 0 Hecho.
- T03 (bocetos y plantilla base) ya tiene los bocetos, la guía de estilo y una plantilla que se adapta a móvil y ordenador. Solo le faltaba la lista de recursos con su licencia, que añado hoy en [recursos.md](recursos.md). Por eso hoy la paso a «En revisión». Pasará a «Hecho» cuando compruebe la lista de comprobación de la Fase 4A.
