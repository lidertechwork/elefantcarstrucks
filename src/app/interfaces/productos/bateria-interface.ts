export interface BateriaInterface {
  id              : string;
  referencia      : string;
  marcaBateria    : string;
  linea           : string;
  grupo           : string;
  amperaje        : string;
  cca             : number;
  rc              : number;
  garantiaMeses   : number;
  precioCosto     : number;
  precioVenta     : number;
  stockActual     : number;
  rotacionMensual : number;
  imagen?         : string; // <-- Propiedad añadida
  aplicaciones    : {
    marcaVehiculo : string;
    modelos       : string[];
  }[];
}