export interface PedidoInterface {
    id:                   string;
    vehiculo_id:          string;
    motor_id:             string;
    cliente_id:           string;
    fecha_pedido:         string;
    items_solicitados:    string[];
    valor_total:          number;
    estado_pedido:        'COTIZACION' | 'SOLICITADO' | 'EN_CAMINO' | 'ENTREGADO';
  }