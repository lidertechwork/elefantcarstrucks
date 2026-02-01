## Blueprint de Desarrollo: ElefantApp
### 1. Arquitectura y Estándares (ArquiLider L10)
Frontend: Angular con nueva sintaxis (@if, @for, @switch).

Estado: Uso exclusivo de Signals para un flujo reactivo moderno.

UI: Angular Material con etiquetas semánticas para SEO y uso de la librería box.css.

Formularios: Siempre Reactive Forms (sin ngModel) aprovechando Signals Forms al máximo.

Nomenclatura: Variables y constantes en español (ej: estado, formGroup, formBuilder).

Métodos: Todos los nombres de métodos deben ser en español para proyectos lidertech.

### 2. Gestión de Datos y eCommerce
Búsqueda de Repuestos: Conexión directa con el inventario de Sumiplus mediante oem_referencia.

Pedidos Directos: Flujo dinámico desde CotizacionInterface hacia PedidoInterface.

Multitenencia: Soporte para que un usuario gestione múltiples vehículos y sus respectivos mantenimientos.

### 3. Convenciones de Código (LiderMethod)
Indentación: Alineación vertical del signo = en declaraciones y constantes.

Encapsulamiento: Datos internos de métodos encapsulados en variables de lectura.

Estructura de Bloques: Bloques try-catch con el mismo nivel de indentación que el método contenedor.

Limpieza: Implementación obligatoria de onDestroy en componentes que usen servicios de estado.

### 4. Documentación y Cierre
Sin Comentarios: No agregar comentarios explicativos dentro del código generado.

Finalización: Incluir siempre un comentario que indique el "fin del componente o servicio".

Espaciado: Mantener 5 líneas de separación antes del comentario de cierre de bloque.

### 5. Arquitectura de Acceso a Datos (Firestore)
Nuestra aplicación implementa un sistema de acceso a datos de Firestore robusto y altamente optimizado, compuesto por tres servicios universales que cubren todas las necesidades de la aplicación.

**A. `ReadService` (Lecturas por Lotes y Paginadas)**

*   **Propósito:** Es el servicio para obtener colecciones de datos "bajo demanda" (`pull`). Utiliza `getDocs` de Firestore para realizar lecturas de un solo disparo.
*   **Funcionamiento:** Su método `obtenerDocumentos()` gestiona internamente el estado (la paginación) mediante Signals.
*   **Caso de Uso:** Poblar listas y tablas (ej: lista de vehículos, historiales).
*   **Ventaja Principal:** Máxima eficiencia de costes al leer solo los datos necesarios.

**B. `ReadRealTimeService` (Suscripciones en Tiempo Real)**

*   **Propósito:** Proporciona flujos de datos "vivos" (`push`) para documentos o consultas específicas. Utiliza `onSnapshot` de Firestore.
*   **Funcionamiento:** Sus métodos devuelven un `Observable` que emite datos con cada cambio. **Debe** consumirse con el pipe `async` en la plantilla.
*   **Caso de Uso:** Vistas de detalle que deben reflejar cambios al instante (ej: el precio de un vehículo).
*   **Ventaja Principal:** Experiencia de usuario dinámica y reactiva.

**Colaboración `Read` y `ReadRealTime`: El Patrón Óptimo "Lista-Detalle"**

1.  La lista de vehículos se carga usando `ReadService` (bajo coste).
2.  Al hacer clic en un vehículo, la vista de detalle usa `ReadRealTimeService` para suscribirse únicamente a ese documento (reactividad precisa).

**C. `WriteService` (Operaciones de Escritura)**

*   **Propósito:** Centraliza todas las operaciones de modificación de datos: Crear, Actualizar y Eliminar (CUD).
*   **Funcionamiento:** Proporciona métodos asíncronos y directos para cada operación (`crearDocumento`, `actualizarDocumento`, `eliminarDocumento`, etc.). Encapsula toda la lógica de Firestore.
*   **Caso de Uso:** Se utiliza en cualquier parte de la aplicación donde un usuario necesite guardar, modificar o borrar información (ej: guardar un nuevo mantenimiento, poner un vehículo en venta, eliminar un repuesto de una cotización).
*   **Ventaja Principal:** Mantiene los componentes limpios y agnósticos a la base de datos. Centraliza la lógica de escritura, facilitando el mantenimiento y la consistencia del código.

### Flujo de Datos en ElefantApp
Registro Técnico: El usuario vincula su carro a un motor_id para obtener su ficha técnica.

Seguimiento: Se registran mantenimientos con evidencia fotográfica (viejo vs nuevo) y cálculo de vida útil.

Venta: Con un clic en en_venta, el vehículo se publica en el marketplace con su historial certificado.