export interface PdfOriginalInterface {
    // Obligatorios
  id:                           string;
  nombreDocumento:              string;
  fechaSubida:                  Date;           // ← La pone el worker (new Date())
  fechaPublicacion:             string;    // ← La extrae del PDF "17-feb-26"
  tamaño:                       number;
  linea:                        string;
  total_productos:              number;
  estado:                       'procesado' | 'error';
  ruta_r2:                      string;
  usuario:                      string;

  // Opcionales
  url_descarga?:                string;
  observaciones?:               string;
  tiempo_procesamiento_ms?:     number;
  errores?:                     string[];      
          
  }