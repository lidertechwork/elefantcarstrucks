export interface ModeloVehiculo {
  nombre: string;
  foto: string;
  ruta: string;
}

export interface ModelosPorMarca {
  [key: string]: ModeloVehiculo[];
}
