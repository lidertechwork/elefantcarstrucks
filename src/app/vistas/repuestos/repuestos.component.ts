import { ChangeDetectionStrategy, Component, computed, inject, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { map } from 'rxjs/operators';
import { Subscription } from 'rxjs'; // Importar Subscription

// --- Módulos de Angular Material ---
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

// --- Componentes ---
import { CardProductoComponent } from '../../components/card-producto/card-producto.component';
import { DetalleProductoComponent } from '../../components/detalle-producto/detalle-producto.component';

// --- Servicios e Interfaces ---
import { ReadService } from '../../core/firebase/read/read';
import { MasterProductInterface } from '../../interfaces/productos/master-product-interface';

// --- Enums ---
import { StateEnum } from '../../global/state-enum';

@Component({
  selector: 'app-repuestos',
  standalone: true,
  imports: [ CommonModule, ReactiveFormsModule,  MatFormFieldModule,  MatInputModule,  MatIconModule,  MatProgressSpinnerModule,  CardProductoComponent,  DetalleProductoComponent, ],
  templateUrl: './repuestos.component.html',
  styleUrls: ['./repuestos.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RepuestosComponent implements OnDestroy { // Implementar OnDestroy

  // --- Inyección de Dependencias ---
  private route                   = inject(ActivatedRoute);
  private readSvc                 = inject(ReadService);

  // --- Signals de Estado y Control ---
  public terminoBusqueda          = new FormControl('');
  public productos                = signal<MasterProductInterface[]>([]);
  public estado                   = signal<StateEnum>(StateEnum.CARGANDO);
  readonly StateEnum              = StateEnum;

  // --- Suscripciones ---
  private terminoBusquedaSub: Subscription; // Variable para guardar la suscripción

  // --- Signals Derivados (Computed) ---
  public productoId = toSignal(
    this.route.paramMap.pipe(map(params => params.get('id')))
  );

  public productosFiltrados = computed(() => {
    const todos = this.productos();
    const termino = this.terminoBusqueda.value?.toLowerCase() || '';

    if (!termino) {
      return todos;
    }

    return todos.filter(p =>
      (p.nombre?.toLowerCase() || '').includes(termino) ||
      (p.marcaNombre?.toLowerCase() || '').includes(termino) ||
      (p.referencia?.toLowerCase() || '').includes(termino)
    );
  });

  constructor() {
    this.cargarProductos();
    // Guardar la suscripción en la variable
    this.terminoBusquedaSub = this.terminoBusqueda.valueChanges.subscribe(() => {
        this.actualizarEstadoPostFiltro();
    });
  }

  // --- Hook del Ciclo de Vida para Limpieza ---
  ngOnDestroy(): void {
    // Desuscribirse cuando el componente se destruye
    if (this.terminoBusquedaSub) {
      this.terminoBusquedaSub.unsubscribe();
    }
  }

  // --- Métodos de Lógica ---
  private async cargarProductos(): Promise<void> {
    try {
      this.estado.set(StateEnum.CARGANDO);
      const { data: productosSinTratar } = await this.readSvc.obtenerDocumentosPorFiltro<any>('Productos', [], 50);

      const productosTransformados = productosSinTratar.map((p: any) => {
        if (p.marcas && p.marcas.length > 0 && typeof p.marcas[0] === 'string') {
          const marcasCorregidas = p.marcas.map((nombreMarca: string) => ({
            marca: nombreMarca,
            costo: p.precioConIva || 0,
            durabilidad: '',
            logoUrl: `/assets/logos/${nombreMarca.toLowerCase()}.png`
          }));
          return { ...p, marcas: marcasCorregidas };
        }
        return p;
      }) as MasterProductInterface[];

      this.productos.set(productosTransformados);
      this.actualizarEstadoPostFiltro();
    } catch (error) {
      console.error('Error al cargar y transformar productos:', error);
      this.estado.set(StateEnum.ERROR);
    }
  }

  private actualizarEstadoPostFiltro(): void {
    if (this.productosFiltrados().length > 0) {
      this.estado.set(StateEnum.EXITO);
    } else {
        this.estado.set(StateEnum.VACIO);
    }
  }
}







// fin del componente