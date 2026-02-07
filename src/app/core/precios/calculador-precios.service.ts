
import { Injectable } from '@angular/core';
import { BateriaInterface } from '../../interfaces/productos/bateria-interface';

type BateriaCruda = Omit<BateriaInterface, 'precioVenta'>;

const MARGENES_POR_MARCA_Y_LINEA = {
  'MAC':      { 'GOLD':       0.33, 'SILVER':       0.32,   'default': 0.33 },
  'DUNCAN':   { 'LIBERTY':    0.40, 'default':      0.40 },
  'COEXITO':  { 'EVOLUTION':  0.37, 'PROFESIONAL':  0.32,   'default': 0.32 },
  'BOSCH':    { 'S5 AGM':     0.26, 'default':      0.28 },
  'default':  { 'default':    0.30 }
};

const MARGENES_POR_MARCA_MOTORES = {
  'MAC':      { 'GOLD':       0.33, 'SILVER':       0.32,   'default': 0.33 },
  'DUNCAN':   { 'LIBERTY':    0.40, 'default':      0.40 },
  'COEXITO':  { 'EVOLUTION':  0.37, 'PROFESIONAL':  0.32,   'default': 0.32 },
  'BOSCH':    { 'S5 AGM':     0.26, 'default':      0.28 },
  'default':  { 'default':    0.30 }
};



@Injectable({
  providedIn: 'root'
})
export class CalculadorPreciosService {

  constructor() { }

  public calcularPreciosBaterias(bateriasCrudas: BateriaCruda[]): BateriaInterface[] {
    const bateriasConPrecio = bateriasCrudas.map(bateria => {
      const { marcaBateria, linea, precioCosto }    = bateria;
      const infoMarca                               = MARGENES_POR_MARCA_Y_LINEA[marcaBateria as keyof typeof MARGENES_POR_MARCA_Y_LINEA] || MARGENES_POR_MARCA_Y_LINEA['default'];
      const margen                                  = infoMarca[linea as keyof typeof infoMarca] || infoMarca.default;
      const precioVentaCalculado                    = precioCosto * (1 + margen);
      const precioVentaFinal                        = Math.ceil(precioVentaCalculado / 1000) * 1000;

      return {...bateria, precioVenta: precioVentaFinal,};
    });

    return bateriasConPrecio;
  }


  public calcularPreciosMotores(bateriasCrudas: BateriaCruda[]): BateriaInterface[] {
    const bateriasConPrecio = bateriasCrudas.map(bateria => {
      const { marcaBateria, linea, precioCosto }    = bateria;
      const infoMarca                               = MARGENES_POR_MARCA_MOTORES[marcaBateria as keyof typeof MARGENES_POR_MARCA_MOTORES] || MARGENES_POR_MARCA_MOTORES['default'];
      const margen                                  = infoMarca[linea as keyof typeof infoMarca] || infoMarca.default;
      const precioVentaCalculado                    = precioCosto * (1 + margen);
      const precioVentaFinal                        = Math.ceil(precioVentaCalculado / 1000) * 1000;

      return {...bateria, precioVenta: precioVentaFinal,};
    });

    return bateriasConPrecio;
  }




}
