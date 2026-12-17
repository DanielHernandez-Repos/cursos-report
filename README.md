# Reporte de inscripciones

Aplicación en Angular 22 que consume un endpoint de prueba y muestra los cursos en los que está inscrita una persona, con su sector, avance y fechas.

## Funcionalidades

- Datos de la persona y lista de sus cursos.
- Resumen con el total de cursos completados, en progreso y sin iniciar.
- Búsqueda por curso o sector y filtro por avance.
- Tarjetas con el color del sector e insignia en los cursos completados.
- Estados de carga, error (con reintento) y lista vacía.

## Requisitos

- Node.js `^22.22.0`, `^24.13.1` o `^26.0.0`
- npm y Git
- Conexión a internet

## Cómo ejecutar

```bash
git clone https://github.com/DanielHernandez-Repos/cursos-report.git
cd cursos-report
npm ci        # instala las versiones exactas del proyecto
npm start     # abre http://localhost:4200
```

| Comando | Qué hace |
|---|---|
| `npm start` | Servidor de desarrollo, con proxy |
| `npm test -- --watch=false` | Ejecuta las pruebas una vez |
| `npm run build` | Genera la versión de producción en `dist/` |

## Estructura

```
src/app/
├── core/        # datos y reglas: modelos, servicio, validación y URL
├── shared/      # estados reutilizables: carga, error y vacío
└── features/
    └── inscriptions/   # página, catálogo, tarjeta, encabezado y filtros
```

## Decisiones técnicas

- **Componentes standalone:** cada uno declara lo que usa, sin `NgModule`.
- **Interfaces sin `any`:** el editor y el compilador detectan errores de nombres y tipos. `imageUrl` y `reactionId` son opcionales porque no vienen en todos los registros.
- **Separación de componentes:** la página pide los datos y decide qué mostrar; los demás componentes solo presentan lo que reciben por `input`.
- **Estados:** un solo tipo (`loading`, `error`, `success`) impide combinaciones contradictorias. La lista vacía es un caso de `success`.
- **Flujo de datos:** se usa el pipe `async`, que cancela la suscripción al destruirse el componente. `switchMap` permite reintentar cancelando la petición anterior.
- **Errores:** el servicio los traduce a mensajes entendibles y la pantalla ofrece reintentar.
- **Diseño:** CSS propio con Grid y Flexbox, variables para colores, un color de acento y la tipografía del sistema. Cada tarjeta usa además el color de sector que envía el endpoint.
- **Resumen:** los totales se calculan con `computed` y reutilizan la función de los filtros, así ambos coinciden siempre.
- **Búsqueda y filtros:** la lógica está en una función separada de la pantalla (`inscription-filters.ts`), así se prueba sola. El catálogo guarda el texto y el filtro en `signals` y calcula la lista visible con `computed`. La búsqueda ignora acentos y mayúsculas.
- **Pruebas:** cubren las reglas de validación, el servicio, los filtros, los componentes y los estados de la página.

## Reglas de validación

El documento de la prueba habla de productos, pero el endpoint devuelve cursos. Las reglas se interpretaron así:

| Regla | Aplicación |
|---|----------------|
| Nombre obligatorio | `course.name` no puede estar vacío ni tener solo espacios |
| Precio mayor a 0 | **No aplica:** no existe ningún campo de precio. No se sustituyó por `advance` ni `scoreCourse`, donde 0 es un valor válido |
| Categoría existente | `course.sector` debe tener `id` y `name`; no hay un catálogo contra el cual comparar |
| Datos completos | Se exigen `courseId`, `advance` e `inscripcionDate` |

Los registros que no cumplen no se muestran.

Otras decisiones sobre los datos:

- Si un curso no tiene imagen o esta falla, se muestra un reemplazo.
- La fecha de certificación solo aparece con 100 % de avance, porque el endpoint la envía incluso en cursos sin avance.

## Endpoint y CORS

Se usa la URL:
`https://besvc.capacitateparaelempleo.org/old/api/inscriptions/TestReport`

El servidor no permite peticiones desde otro origen (CORS), por lo que `proxy.conf.json` las reenvía en desarrollo. **El proxy solo funciona con `npm start`**: para publicar la aplicación, el backend tendría que permitir el origen o habría que configurar un proxy en el servidor web.

## Áreas de mejora

- Mostrar los cursos poco a poco, en lugar de todos al mismo tiempo.
- Agregar un filtro para ver los cursos de un solo sector.
- Revisar con más detalle que la información que llega del servidor venga completa y correcta.
- Comprobar que la página sea fácil de usar para personas con discapacidad, por ejemplo con un programa que lee la pantalla en voz alta.
- Agregar pruebas que recorran la aplicación como lo haría una persona: entrar, buscar y filtrar.
- Dejar lista la conexión con el servidor para publicar la aplicación en internet, ya que hoy solo funciona en la computadora de desarrollo.