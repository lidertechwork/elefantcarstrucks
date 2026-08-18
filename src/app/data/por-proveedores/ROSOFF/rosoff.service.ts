// services/catalogo.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin, of } from 'rxjs';
import { map, switchMap } from 'rxjs/operators';
import { ProductoRosoffInterface, CategoriaProductosInterface } from '../../../interfaces/rosoff-interface';

// Importar todos los JSONs directamente (mejor rendimiento)
import daihatsuElectrico from './data/daihatsu.electrico.json';
import daihatsuMotor from './data/daihatsu.motor.json';
import daihatsuSuspension from './data/daihatsu.suspension.json';
import daihatsuTransmision from './data/daihatsu.transmision.json';

import nissanElectrico from './data/nissan.electrico.json';
import nissanFrenos from './data/nissan.frenos.json';
import nissanMotor from './data/nissan.motor.json';
import nissanSuspension from './data/nissan.suspension.json';
import nissanTransmision from './data/nissan.transmision.json';

import mitsubishiElectrico from './data/mitsubishi.electrico.json';
import mitsubishiMotor from './data/mitsubishi.motor.json';
import mitsubishiSuspension from './data/mitsubishi.suspension.json';
import mitsubishiTransmision from './data/mitsubishi.transmision.json';

import toyotaElectrico from './data/toyota.electrico.json';
import toyotaFrenos from './data/toyota.frenos.json';
import toyotaMotor from './data/toyota.motor.json';
import toyotaSuspension from './data/toyota.suspension.json';
import toyotaTransmision from './data/toyota.transmision.json';

import hiqFrenos from './data/hiq.frenos.json';

@Injectable({
  providedIn: 'root',
})
export class RosoffService {





  // Catálogo completo (cargado en memoria)
  private catalogoCompleto: CategoriaProductosInterface[] = [];

  constructor(private http: HttpClient) {
    this.inicializarCatalogo();
  }

  /**
   * Inicializa el catálogo con todos los JSONs importados
   */
  private inicializarCatalogo(): void {
    const aplicarMargen = (productos: any[]) => productos.map(p => ({
      ...p,
      precio: Math.round(p.precio * 2.00)
    }));

    this.catalogoCompleto = [
      // DAIHATSU
      { submarca: 'DAIHATSU', categoria: 'ELECTRICO', productos: aplicarMargen(daihatsuElectrico) },
      { submarca: 'DAIHATSU', categoria: 'MOTOR', productos: aplicarMargen(daihatsuMotor) },
      { submarca: 'DAIHATSU', categoria: 'SUSPENSION', productos: aplicarMargen(daihatsuSuspension) },
      { submarca: 'DAIHATSU', categoria: 'TRANSMISION', productos: aplicarMargen(daihatsuTransmision) },

      // NISSAN
      { submarca: 'NISSAN', categoria: 'ELECTRICO', productos: aplicarMargen(nissanElectrico) },
      { submarca: 'NISSAN', categoria: 'FRENOS', productos: aplicarMargen(nissanFrenos) },
      { submarca: 'NISSAN', categoria: 'MOTOR', productos: aplicarMargen(nissanMotor) },
      { submarca: 'NISSAN', categoria: 'SUSPENSION', productos: aplicarMargen(nissanSuspension) },
      { submarca: 'NISSAN', categoria: 'TRANSMISION', productos: aplicarMargen(nissanTransmision) },

      // MITSUBISHI
      { submarca: 'MITSUBISHI', categoria: 'ELECTRICO', productos: aplicarMargen(mitsubishiElectrico) },
      { submarca: 'MITSUBISHI', categoria: 'MOTOR', productos: aplicarMargen(mitsubishiMotor) },
      { submarca: 'MITSUBISHI', categoria: 'SUSPENSION', productos: aplicarMargen(mitsubishiSuspension) },
      { submarca: 'MITSUBISHI', categoria: 'TRANSMISION', productos: aplicarMargen(mitsubishiTransmision) },

      // TOYOTA
      { submarca: 'TOYOTA', categoria: 'ELECTRICO', productos: aplicarMargen(toyotaElectrico) },
      { submarca: 'TOYOTA', categoria: 'FRENOS', productos: aplicarMargen(toyotaFrenos) },
      { submarca: 'TOYOTA', categoria: 'MOTOR', productos: aplicarMargen(toyotaMotor) },
      { submarca: 'TOYOTA', categoria: 'SUSPENSION', productos: aplicarMargen(toyotaSuspension) },
      { submarca: 'TOYOTA', categoria: 'TRANSMISION', productos: aplicarMargen(toyotaTransmision) },

      // HI-Q FRENOS
      { submarca: 'HI-Q', categoria: 'FRENOS', productos: aplicarMargen(hiqFrenos) }
    ];
  }

  /**
   * Obtiene todo el catálogo
   */
  getCatalogoCompleto(): CategoriaProductosInterface[] {
    return this.catalogoCompleto;
  }

  /**
   * Obtiene todos los productos (como array plano)
   */
  getTodosLosProductos(): ProductoRosoffInterface[] {
    return this.catalogoCompleto.flatMap(cat => cat.productos);
  }

  /**
   * Obtiene productos por submarca
   */
  getProductosBySubmarca(submarca: string): ProductoRosoffInterface[] {
    return this.catalogoCompleto
      .filter(cat => cat.submarca === submarca)
      .flatMap(cat => cat.productos);
  }

  /**
   * Obtiene productos por categoría
   */
  getProductosByCategoria(categoria: string): ProductoRosoffInterface[] {
    return this.catalogoCompleto
      .filter(cat => cat.categoria === categoria)
      .flatMap(cat => cat.productos);
  }

  /**
   * Obtiene productos por submarca y categoría
   */
  getProductosBySubmarcaAndCategoria(submarca: string, categoria: string): ProductoRosoffInterface[] {
    const categoriaObj = this.catalogoCompleto.find(
      cat => cat.submarca === submarca && cat.categoria === categoria
    );
    return categoriaObj ? categoriaObj.productos : [];
  }

  /**
   * Obtiene todas las submarcas únicas
   */
  getSubmarcas(): string[] {
    return [...new Set(this.catalogoCompleto.map(cat => cat.submarca))];
  }

  /**
   * Obtiene todas las categorías únicas
   */
  getCategorias(): string[] {
    return [...new Set(this.catalogoCompleto.map(cat => cat.categoria))];
  }

  /**
   * Busca productos por referencia, descripción o marca
   */
  buscarProductos(query: string): ProductoRosoffInterface[] {
    const q = query.toLowerCase().trim();
    if (!q) return this.getTodosLosProductos();

    return this.getTodosLosProductos().filter(p =>
      p.referencia.toLowerCase().includes(q) ||
      p.descripcion.toLowerCase().includes(q) ||
      p.marca.toLowerCase().includes(q)
    );
  }

  /**
   * Obtiene el conteo total de productos
   */
  getTotalProductos(): number {
    return this.getTodosLosProductos().length;
  }

  /**
   * Obtiene estadísticas por submarca
   */
  getEstadisticas(): { submarca: string; total: number }[] {
    const stats: { [key: string]: number } = {};
    this.catalogoCompleto.forEach(cat => {
      if (!stats[cat.submarca]) stats[cat.submarca] = 0;
      stats[cat.submarca] += cat.productos.length;
    });
    return Object.entries(stats).map(([submarca, total]) => ({ submarca, total }));
  }

}


