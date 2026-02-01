export interface UsuarioInterface {
    id:                     string;
    nombre_usuario:         string;
    email:                  string;
    nombre_mostrado:        string;
    url_foto:               string;
    rol_usuario:            'LEAD' | 'CLIENTE' | 'ADMIN' | 'SOPORTE';
    fecha_creacion:         string;
    ultima_actividad:       string;
  
    // Gestión de Flota y Actividad
    ids_mis_vehiculos:      string[]; // Array de IDs para acceso rápido a sus carros
    cantidad_vehiculos:     number;
    notificaciones_activas: number;  // Alertas pendientes de sus mantenimientos
    compras_realizadas:     number;  // Historial de pedidos a Sumiplus
    
    // Estado en el Marketplace
    es_vendedor:            boolean;
    reputacion_vendedor:    number;   // Basado en la calidad de sus mantenimientos
    ventas_exitosas:        number;
    
    // Ubicación para Servicios en el Valle de Aburrá
    ciudad_residencia:      'COPACABANA' | 'GIRARDOTA' | 'BARBOSA' | 'BELLO' | 'MEDELLIN' | 'ITAGUI' | 'ENVIGADO' | 'SABANETA' | 'LA_ESTRELLA' | 'CALDAS';
    direccion_entrega?:     string;
  }