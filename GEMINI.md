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

### 5. Arquitectura de Lectura de Datos (Firestore)
Nuestra aplicación implementa un sistema de lectura de datos dual, robusto y altamente optimizado, compuesto por dos servicios universales que trabajan en conjunto para alimentar los componentes de manera eficiente y escalable.

**A. `ReadService` (Lecturas por Lotes y Paginadas)**

*   **Propósito:** Es el servicio principal para obtener colecciones de datos "bajo demanda". Utiliza la función `getDocs` de Firestore para realizar lecturas de un solo disparo (one-shot).
*   **Funcionamiento:** Su método `obtenerDocumentos()` es inteligente y gestiona el estado internamente mediante Signals. Se encarga automáticamente de la paginación, guardando el último documento visto para saber desde dónde continuar la siguiente carga.
*   **Caso de Uso Principal:** Poblar listas y tablas de datos (ej: la lista de vehículos en el marketplace, historiales de mantenimiento).
*   **Ventajas:**
    *   **Eficiencia de Costes:** Minimiza drásticamente el número de lecturas de Firestore. Solo se lee lo que el usuario pide ver.
    *   **Rendimiento:** Cargas iniciales rápidas y controladas.
    *   **Simplicidad en Componentes:** Los componentes solo necesitan llamar a un método para cargar más datos; el servicio gestiona toda la complejidad de la paginación.

**B. `ReadRealTimeService` (Suscripciones en Tiempo Real)**

*   **Propósito:** Proporciona flujos de datos "vivos" para documentos o consultas específicas. Utiliza la función `onSnapshot` de Firestore para establecer una conexión persistente.
*   **Funcionamiento:** Sus métodos (`escucharDocumentoEnTiempoReal`, `escucharColeccionEnTiempoReal`) devuelven un `Observable`. Este `Observable` emite nuevos datos cada vez que hay un cambio en el backend.
*   **Uso Obligatorio:** Para consumir los datos de forma segura y evitar fugas de memoria, **se debe usar siempre el pipe `async`** en la plantilla del componente.
*   **Caso de Uso Principal:** Ver detalles de un elemento específico que necesita reflejar cambios al instante (ej: el precio o estado de un vehículo, un chat, notificaciones).
*   **Ventajas:**
    *   **Experiencia de Usuario Superior:** La UI reacciona instantáneamente a los cambios en los datos sin necesidad de recargar la página.
    *   **Precisión Quirúrgica:** Diseñado para suscribirse a un volumen muy pequeño de datos (idealmente un solo documento), lo que lo mantiene optimizado en costes.

**Colaboración: El Patrón Óptimo "Lista-Detalle"**

La combinación de ambos servicios es la clave para una aplicación de alto rendimiento.

**Ejemplo:** En el marketplace:
1.  **La lista de vehículos** se carga usando `ReadService` para traer los datos en lotes paginados (ej: de 20 en 20).
2.  Cuando el usuario **hace clic en un vehículo**, el componente de detalle usa `ReadRealTimeService` para suscribirse **únicamente a ese documento**.

Este patrón garantiza un bajo coste de lecturas para las listas grandes y, al mismo tiempo, ofrece la experiencia mágica de las actualizaciones en tiempo real para los datos que el usuario está viendo activamente.

### Flujo de Datos en ElefantApp
Registro Técnico: El usuario vincula su carro a un motor_id para obtener su ficha técnica.

Seguimiento: Se registran mantenimientos con evidencia fotográfica (viejo vs nuevo) y cálculo de vida útil.

Venta: Con un clic en en_venta, el vehículo se publica en el marketplace con su historial certificado.