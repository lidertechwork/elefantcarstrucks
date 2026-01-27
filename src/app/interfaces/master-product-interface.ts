export interface MasterProductInterface {
    id:                       string;
    codigo:                   string;
    descripcion:              string;
    fuente:                   string;
    modelo:                   string;
    linea:                    string;
    precio:                   number;
    tipo:                     string;
    precioConIva:             number;
    precioVenta:              number;
    precioInternetMasBajo:    number;
    margen:                   number;
    proveedor:                string;
    numeroProveedor:          string;
    esOEMOriginal:            boolean;
    activo:                   boolean;
    marcas:                   string[];
    aplicacion:               string[];
    busquedasTop:             string[];
    disponibilidad:           'en stock' | 'fuera de stock' | 'pedido anticipado';
    condicion:                'nuevo' | 'refaccionado' | 'usado';
    gtin?:                    string;
    imagenes:                 string[];
    categoriaGoogle:          string;
  }
  
  
  
  
  
  // Fin de la interface MasterProductInterface