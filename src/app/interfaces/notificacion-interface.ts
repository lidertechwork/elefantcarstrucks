export interface NotificacionInterface {
    id:                   string;
    vehiculo_id:          string;
    propietario_id:       string;
    tipo_alerta:          'CAMBIO_ACEITE' | 'CORREA_DISTRIBUCION' | 'SISTEMA_FRENOS' | 'LIQUIDO_FRENOS' | 'SOBRECALENTAMIENTO' | 'PRESION_ACEITE' | 'SISTEMA_DIRECCION' | 'LLANTAS_DESGASTE' | 'AMORTIGUACION' | 'FUGA_COMBUSTIBLE' | 'FALLO_MOTOR_CHECK' | 'SISTEMA_CARGA_BATERIA' | 'SINCRONIZACION' | 'SOAT' | 'TECNOMECANICA';
    prioridad:            'BAJA' | 'MEDIA' | 'ALTA' | 'CRITICA';
    fecha_programada:     string;
    mensaje:              string;
    leido:                boolean;
    estado_notificacion:  'PENDIENTE' | 'ENVIADA' | 'ATENDIDA' | 'OMITIDA';
  }