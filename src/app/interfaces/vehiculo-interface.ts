export interface VehiculoInterface {
    // DATOS OBLIGATORIOS
    id:                   string;
    placa:                string;
    motor_id:             string;
    propietario_id:       string;
    vin:                  string;
    modelo_anio:          number;
    color:                string;
    kilometraje_actual:   number;
    fecha_registro:       string;
    ultima_revision:      string;
    aseguradora:          string;
    vencimiento_soat:     string;
    vencimiento_tecno:    string;
    estado_vehiculo:      'ACTIVO' | 'EN_TALLER' | 'INACTIVO';
  
    // DOCUMENTACIÓN TÉCNICA
    manual_usuario_url:   string;
    guia_fusibles_img:    string;
    presion_llantas:      string;
  
    // INTERRUPTOR DE MARKETPLACE
    en_venta:             boolean;
  
    // DATOS COMERCIALES Y LEGALES (Opcionales)
    precio_venta?:        number;
    ciudad_venta?:        'COPACABANA' | 'GIRARDOTA' | 'BARBOSA' | 'BELLO' | 'MEDELLIN' | 'ITAGUI' | 'ENVIGADO' | 'SABANETA' | 'LA_ESTRELLA' | 'CALDAS';
    
    // SECCIÓN LEGAL DE TRASPASO
    listo_traspaso?:      boolean;
    impuestos_al_dia?:    boolean;
    transito_donde_esta?: string; // Ej: Transito de Copacabana o Bello
    gastos_traspaso?:     'COMPRADOR' | 'VENDEDOR' | 'MITAD_Y_MITAD';
  
    galeria_fotos?:       string[];
    descripcion_comercial?: string;
    transmision_tipo?:    'MECANICA' | 'AUTOMATICA';
    tipo_combustible?:    'GASOLINA' | 'DIESEL' | 'GAS_GASOLINA' | 'ELECTRICO';
    unico_dueno?:         boolean;
    negociable?:          boolean;
    recibe_peritaje?:     boolean;
    blindado?:            boolean;
    numero_puertas?:      number;
    asientos_material?:   'CUERO' | 'TELA' | 'SINTETICO';
  }