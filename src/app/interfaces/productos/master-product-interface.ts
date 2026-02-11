
export interface MasterProductInterface {
    id:                     string;
    referencia:             string;
    descripcion:            string;
    nombre:                 string;
    categoria:              'Bujias' | 'Arranques' | 'Alternadores' | 'Correas' | 'Iluminacion';
    seccion?:               string;
    linea?:                 string;

    // Propiedad de Marca con estructura anidada (inline)
    marcas:                 {
        marca:          string;
        costo:          number;
        durabilidad:    string;
        logoUrl?:       string; // Opcional
    }[]; // <-- CORRECCIÓN CLAVE ANIDADA
    
    // Propiedades heredadas que pueden ser redundantes
    marcaNombre:            string;
    marcaUrlLogo:           string;

    numeroProveedor:        string;
    categoriaGoogle:        string;
    aplicacion:             string[];
    precio:                 number;
    tipo:                   string;
    precioConIva:           number;
    precioVenta:            number;
    precioInternetMasBajo:  number;
    margen:                 number;
    proveedor:              string;
    esOEMOriginal:          boolean;
    activo:                 boolean;
    busquedasTop:           string[];
    disponibilidad:         string;
    gtin:                   string;
    imagenes:               string[];
    compatibilidad:         { motores_ids: string[], modelos_ids: string[] };
    link:                   string;
    condition:              string;
    fuente?:                string; 
    modelo?:                string; 
}







// fin de la interfaz
