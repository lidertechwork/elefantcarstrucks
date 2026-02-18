export interface ProductosRepuesteraInterface {
    codigo:             string;
    proveedor:          'REPUESTERA';
    formato:            string;
    fuente:             'PDF';
    fecha_extraccion:   Date;
    descripcion?:       string;
    marca?:             string;
    linea?:             string;
    pagina?:            number;
    tipo?:              string;
    modelo?:            string;
    precio?:            number;
    precio_con_iva?:    number;
    estado?:            'COMPLETO' | 'INCOMPLETO' | 'REVISION';
    observaciones?:     string;
  }