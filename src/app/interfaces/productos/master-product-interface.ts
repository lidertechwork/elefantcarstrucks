export interface MasterProductInterface {
  id:                     string;
  referencia:             string;
  fuente:                 string;
  modelo:                 'IMPORTADO' | 'NACIONAL';
  descripcion:            string;
  nombre:                 string;
  categoria:              'Bujias' | 'Arranques' | 'Alternadores' | 'Correas' | 'Iluminacion';
  seccion?:               string;
  linea?:                 string;
  
  // Propiedades de Marca (Aplanadas)
  marcas:                 string[];
  marcaNombre:            string;
  marcaUrlLogo:           string;
  numeroProveedor:        string;
  categoriaGoogle:        string;
  
  aplicacion:             string[];
  precio:                 number;
  tipo:                   string;
  precioConIva?:          number;
  precioVenta:            number;
  precioInternetMasBajo:  number;
  margen:                 number;
  proveedor?:             string;
  esOEMOriginal?:         boolean;
  activo:                 boolean;    
  
  busquedasTop:           string[];
  disponibilidad:         'en stock' | 'fuera de stock' | 'pedido anticipado';
  gtin?:                  string;
  imagenes:               string[];

  // --- Compatibilidad --- 
  compatibilidad: {
        motores_ids: string[]; // IDs de los motores compatibles
        modelos_ids: string[]; // IDs de los modelos de vehículos compatibles
    };
  
  // --- ATRIBUTOS AÑADIDOS PARA GOOGLE MERCHANT CENTER ---
  link:                   string;
  condition:              'new' | 'used' | 'refurbished';
}





// Fin de la interface MasterProductInterface