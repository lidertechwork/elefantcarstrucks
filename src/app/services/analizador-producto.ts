import { inject, Injectable, signal } from '@angular/core';
import { MasterProductInterface } from '../interfaces/master-product-interface';

@Injectable({
  providedIn: 'root'
})
export class AnalizadorProductoService {

  // 1️⃣ Diccionario Maestro de Fabricantes OEM
  private readonly fabricantesOEM = {
    'HYUNDAI':    ['MOBIS', 'DOOWON', 'SANGSHIN', 'VALEO PHC', 'MANDO'],
    'KIA':        ['MOBIS', 'VALEO PHC', 'SANGSHIN', 'CTR', 'MANDO'],
    'TOYOTA':     ['DENSO', 'AISIN', 'ADVICS', 'KYB', 'NGK', 'KOYO'],
    'MAZDA':      ['DENSO', 'MITSUBISHI ELECTRIC', 'EXEDY', 'HITACHI'],
    'NISSAN':     ['HITACHI', 'NGK', 'AISIN', 'TOKICO', 'EXEDY'],
    'CHEVROLET':  ['ACDELCO', 'GM GENUINE', 'DELPHI', 'BOSCH'],
    'RENAULT':    ['VALEO', 'SAGEM', 'BOSCH', 'SNR', 'HUTCHINSON'],
    'FORD':       ['MOTORCRAFT', 'FOCOMO', 'BOSCH', 'DELPHI']
  };

  // 2️⃣ Signals para el estado de la herramienta
  public estado           = signal<'reposo' | 'procesando' | 'error'>('reposo');
  public productoSugerido = signal<MasterProductInterface | null>(null);

  /**
   * Procesa una línea de texto cruda y la convierte en MasterProductInterface
   * @param linea Texto copiado de la lista de precios
   * @param marcaVehiculo Marca a la que pertenece el repuesto para validar OEM
   */
  public async procesarLineaParaLiderCar(linea: string, marcaVehiculo: string): Promise<void> {
    this.estado.set('procesando');

    try {
      const datosBase     = this.extraerInformacionPorRegex(linea);
      const esOriginal    = this.validarSiEsOriginal(datosBase.fuente, marcaVehiculo);
      const precioSugerido= this.calcularPrecioVentaGanador(datosBase.precioConIva, esOriginal);
      
      const producto: MasterProductInterface = {
        id:                       `prod-${datosBase.codigo.replace(/-/g, '')}`,
        codigo:                   datosBase.codigo,
        descripcion:              datosBase.descripcion,
        fuente:                   datosBase.fuente,
        modelo:                   'IMPORTADO',
        linea:                    'AUTOPARTES',
        precio:                   datosBase.precioNeto,
        tipo:                     'LIVIANO',
        precioConIva:             datosBase.precioConIva,
        precioVenta:              precioSugerido,
        precioInternetMasBajo:    precioSugerido - 5000, // Simulación de estudio de mercado
        margen:                   precioSugerido - datosBase.precioConIva,
        proveedor:                'Repuestera',
        numeroProveedor:          '3121234567',
        esOEMOriginal:            esOriginal,
        activo:                   true,
        marcas:                   [marcaVehiculo],
        aplicacion:               [datosBase.descripcion],
        busquedasTop:             this.generarFrasesSEO(datosBase.descripcion, marcaVehiculo, esOriginal),
        disponibilidad:           'en stock',
        condicion:                'nuevo',
        gtin:                     '',
        imagenes:                 [],
        categoriaGoogle:          this.asignarCategoriaGoogle(datosBase.descripcion)
      };

      this.productoSugerido.set(producto);
      this.estado.set('reposo');
    }
    catch (error) {
      console.error('Error al procesar la línea:', error);
      this.estado.set('error');
    }
  }

  private validarSiEsOriginal(fuente: string, marca: string): boolean {
    const listaOEM = this.fabricantesOEM[marca.toUpperCase() as keyof typeof this.fabricantesOEM] || [];
    return listaOEM.includes(fuente.toUpperCase());
  }

  private calcularPrecioVentaGanador(costoIva: number, esOriginal: boolean): number {
    const factorUtilidad = esOriginal ? 1.48 : 1.35;
    const precioBruto    = costoIva * factorUtilidad;
    // Redondeo a la centena superior para precio comercial
    return Math.ceil(precioBruto / 100) * 100;
  }

  private extraerInformacionPorRegex(linea: string) {
    // Variable de lectura para encapsular datos internos
    const regex     = /^(\S+)\s+(.+?)\s+([A-Z]+)\s+IMPORTADO\s+.+?\$\s+([\d,]+).+?\$\s+([\d,]+)/;
    const matches   = linea.match(regex);

    if (!matches) throw new Error('Formato de línea no reconocido');

    return {
      codigo:       matches[1],
      descripcion:  matches[2].trim(),
      fuente:       matches[3],
      precioNeto:   parseInt(matches[4].replace(/,/g, '')),
      precioConIva: parseInt(matches[5].replace(/,/g, ''))
    };
  }

  private generarFrasesSEO(desc: string, marca: string, esOriginal: boolean): string[] {
    const base = `${desc} ${marca}`;
    return [
      base,
      esOriginal ? `${base} Original` : `${base} Repuesto`,
      `Precio ${desc}`
    ];
  }

  private asignarCategoriaGoogle(desc: string): string {
    const d = desc.toLowerCase();
    if (d.includes('bobina')) return 'Vehículos > Partes > Sistemas de encendido > Bobinas';
    if (d.includes('bomba'))  return 'Vehículos > Partes > Sistemas de motor > Bombas';
    if (d.includes('sensor')) return 'Vehículos > Partes > Sensores';
    return 'Vehículos > Partes > Accesorios';
  }

}





// Fin del servicio AnalizadorProductoService