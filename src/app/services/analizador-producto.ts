import { inject, Injectable, signal } from '@angular/core';
import { MasterProductInterface } from '../interfaces/productos/master-product-interface';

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

  public async procesarLineaParaLiderCar(linea: string, marcaVehiculo: string): Promise<void> {
    this.estado.set('procesando');

    try {
      const datosBase      = this.extraerInformacionPorRegex(linea);
      const esOriginal     = this.validarSiEsOriginal(datosBase.fuente, marcaVehiculo);
      const precioSugerido = this.calcularPrecioVentaGanador(datosBase.precioConIva, esOriginal);
      const productoId     = `prod-${datosBase.referencia.replace(/-/g, '')}`;
      
      const producto: MasterProductInterface = {
        id:                       productoId,
        referencia:               datosBase.referencia,
        nombre:                   datosBase.descripcion,
        descripcion:              datosBase.descripcion,
        fuente:                   datosBase.fuente,
        modelo:                   'IMPORTADO',
        linea:                    'AUTOPARTES',
        categoria:                this.asignarCategoriaInterna(datosBase.descripcion),
        
        // CORRECCIÓN: Construir el array de marcas con la estructura correcta.
        marcas: [{
            marca:          datosBase.fuente, 
            costo:          datosBase.precioConIva,
            durabilidad:    '', // No tenemos este dato en el análisis inicial
            logoUrl:        `/assets/logos/${datosBase.fuente.toLowerCase()}.png`
        }],

        marcaNombre:              datosBase.fuente, // Redundante, pero se mantiene por ahora
        marcaUrlLogo:             `/assets/logos/${datosBase.fuente.toLowerCase()}.png`, // Redundante

        numeroProveedor:          '3121234567',
        categoriaGoogle:          this.asignarCategoriaGoogle(datosBase.descripcion),
        aplicacion:               [datosBase.descripcion],
        precio:                   datosBase.precioNeto,
        tipo:                     'LIVIANO',
        precioConIva:             datosBase.precioConIva,
        precioVenta:              precioSugerido,
        precioInternetMasBajo:    precioSugerido - 5000, 
        margen:                   precioSugerido - datosBase.precioConIva,
        proveedor:                'Repuestera',
        esOEMOriginal:            esOriginal,
        activo:                   true,
        busquedasTop:             this.generarFrasesSEO(datosBase.descripcion, marcaVehiculo, esOriginal),
        disponibilidad:           'en stock',
        gtin:                     '',
        imagenes:                 [],
        compatibilidad:           { motores_ids: [], modelos_ids: [] },
        link:                     `/producto/${productoId}`,
        condition:                'new'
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
    return Math.ceil(precioBruto / 100) * 100;
  }

  private extraerInformacionPorRegex(linea: string) {
    const regex     = /^(\S+)\s+(.+?)\s+([A-Z]+)\s+IMPORTADO\s+.+?\$\s+([\d,]+).+?\$\s+([\d,]+)/;
    const matches   = linea.match(regex);

    if (!matches) throw new Error('Formato de línea no reconocido');

    return {
      referencia:   matches[1],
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

  private asignarCategoriaInterna(desc: string): 'Bujias' | 'Arranques' | 'Alternadores' | 'Correas' | 'Iluminacion' {
    const d = desc.toLowerCase();
    if (d.includes('bujia')) return 'Bujias';
    if (d.includes('arranque')) return 'Arranques';
    if (d.includes('alternador')) return 'Alternadores';
    if (d.includes('correa')) return 'Correas';
    if (d.includes('faro') || d.includes('stop') || d.includes('bombillo')) return 'Iluminacion';
    return 'Bujias'; // Fallback por defecto
  }

  private asignarCategoriaGoogle(desc: string): string {
    const d = desc.toLowerCase();
    if (d.includes('bobina')) return 'Vehículos > Partes > Sistemas de encendido > Bobinas';
    if (d.includes('bomba'))  return 'Vehículos > Partes > Sistemas de motor > Bombas';
    if (d.includes('sensor')) return 'Vehículos > Partes > Sensores';
    return 'Vehículos > Partes > Accesorios';
  }

}





// fin del servicio
