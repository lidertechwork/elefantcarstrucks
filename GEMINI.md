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

### Flujo de Datos en ElefantApp
Registro Técnico: El usuario vincula su carro a un motor_id para obtener su ficha técnica.

Seguimiento: Se registran mantenimientos con evidencia fotográfica (viejo vs nuevo) y cálculo de vida útil.

Venta: Con un clic en en_venta, el vehículo se publica en el marketplace con su historial certificado.