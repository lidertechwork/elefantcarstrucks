export interface CotizacionInterface {
    id:                   string;
    usuario_id:           string;
    vehiculo_id:          string;
    motor_id:             string;
    fecha_cotizacion:     string;
    fecha_vencimiento:    string;
    
    // Detalle Comercial de Sumiplus
    items_cotizados: {
      producto_id:        string;
      nombre_repuesto:    string;
      referencia:         string;
      marca:              string;
      cantidad:           number;
      precio_unitario:    number;
      subtotal:           number;
      tiempo_entrega:     string; // Ej: "3 días hábiles"
    }[];
  
    // Totales y Condiciones
    valor_total:          number;
    moneda:               'COP';
    estado_cotizacion:    'PENDIENTE' | 'ACEPTADA' | 'RECHAZADA' | 'VENCIDA';
    metodo_pago_sugerido: 'EFECTIVO' | 'TRANSFERENCIA' | 'TRANSAK'; //
    observaciones:        string;
    
    // Registro de Seguimiento
    convertida_en_pedido: boolean;
    pedido_id?:           string;
  }