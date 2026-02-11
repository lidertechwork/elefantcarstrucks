import { Component, Input, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { toSignal } from '@angular/core/rxjs-interop';
import { BehaviorSubject, switchMap, of } from 'rxjs';

import { ReadRealTimeService } from '../../core/firebase/read/read-real-time.service';
import { MasterProductInterface } from '../../interfaces/productos/master-product-interface';

@Component({
  selector: 'app-detalle-producto',
  templateUrl: './detalle-producto.component.html',
  styleUrls: ['./detalle-producto.component.css'],
  standalone: true,
  imports: [
    CommonModule, 
    MatCardModule, 
    MatButtonModule, 
    MatIconModule, 
    MatProgressSpinnerModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DetalleProductoComponent {

  // --- Entradas y Flujos Reactivos ---
  
  private productoId$ = new BehaviorSubject<string | undefined>(undefined);

  @Input({ required: true })
  set productoId(id: string) {
    this.productoId$.next(id);
  }

  // --- Injecciones y Estado Interno ---

  private location          = inject(Location);
  private readRealTimeSvc   = inject(ReadRealTimeService);

  private productoObservable$ = this.productoId$.pipe(
    switchMap(id => {
      if (id) {
        // CORREGIDO: Se usa 'Productos' con 'P' mayúscula.
        return this.readRealTimeSvc.escucharDocumento<MasterProductInterface>('Productos', id);
      }
      return of(undefined);
    })
  );
  
  public producto = toSignal<MasterProductInterface | undefined>(this.productoObservable$);

  
  // --- Métodos Públicos ---

  public regresar(): void {
    this.location.back();
  }




}






// fin del componente