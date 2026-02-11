import { Component, Input, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { toSignal } from '@angular/core/rxjs-interop';
import { BehaviorSubject, switchMap, of, map } from 'rxjs'; // Se importa el operador 'map'

import { ReadRealTimeService } from '../../core/firebase/read/read-real-time.service';
import { MasterProductInterface } from '../../interfaces/productos/master-product-interface';
import { MatToolbar } from "@angular/material/toolbar";

@Component({
  selector: 'app-detalle-producto',
  templateUrl: './detalle-producto.component.html',
  styleUrls: ['./detalle-producto.component.css'],
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule, MatToolbar],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DetalleProductoComponent {

  // --- Entradas y Flujos Reactivos ---
  
  private productoId$ = new BehaviorSubject<string | undefined>(undefined);

  @Input({ required: true })
  set productoId(id: string) {  this.productoId$.next(id);  }

  // --- Inyecciones y Estado Interno ---

  private location          = inject(Location);
  private readRealTimeSvc   = inject(ReadRealTimeService);

  // Observable que escucha el producto y transforma los datos para retrocompatibilidad.
  private productoObservable$ = this.productoId$.pipe(
    switchMap(id => {
      if (id) {
        // Se pide como 'any' para evitar errores de tipo en la capa de lectura.
        return this.readRealTimeSvc.escucharDocumento<any>('Productos', id);
      }
      return of(undefined);
    }),
    map(productoSinTratar => {
        // Si no hay producto, se devuelve undefined inmediatamente.
        if (!productoSinTratar) {
            return undefined;
        }

        // **INICIO DE LA MIGRACIÓN AL VUELO**
        // Si 'marcas' existe, tiene items y el primer item es un string, es el formato antiguo.
        if (productoSinTratar.marcas && productoSinTratar.marcas.length > 0 && typeof productoSinTratar.marcas[0] === 'string') {
            const marcasCorregidas = productoSinTratar.marcas.map((nombreMarca: string) => ({
                marca: nombreMarca,
                costo: productoSinTratar.precioConIva || 0,
                durabilidad: '',
                logoUrl: `/assets/logos/${nombreMarca.toLowerCase()}.png`
            }));
            
            // Retorna el producto con la estructura de 'marcas' ya corregida.
            return { ...productoSinTratar, marcas: marcasCorregidas } as MasterProductInterface;
        }
        // **FIN DE LA MIGRACIÓN**

        // Si ya tiene el formato correcto o no tiene 'marcas', simplemente se castea y se devuelve.
        return productoSinTratar as MasterProductInterface;
    })
  );
  
  public producto = toSignal<MasterProductInterface | undefined>(this.productoObservable$);

  
  // --- Métodos Públicos ---

  public regresar(): void {
    this.location.back();
  }

}






// fin del componente