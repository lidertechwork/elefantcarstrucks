import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { map } from 'rxjs/operators';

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
export class RepuestosComponent {

  // --- Inyección de Dependencias ---
  private route              = inject(ActivatedRoute);
  private readSvc            = inject(ReadService);

  // --- Signals de Estado y Control ---
  public terminoBusqueda     = new FormControl('');
  public productos           = signal<MasterProductInterface[]>([]);
  public estado              = signal<StateEnum>(StateEnum.CARGANDO);
  readonly StateEnum         = StateEnum;

  // --- Signals Derivados (Computed) ---

  // Obtiene el ID del producto de la URL. Si no existe, es `null`.
  public productoId = toSignal(
    this.route.paramMap.pipe(map(params => params.get('id')))
  );

  // Filtra los productos en tiempo real basándose en el término de búsqueda.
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
    this.terminoBusqueda.valueChanges.subscribe(() => {
        this.actualizarEstadoPostFiltro();
    });
  }

  // --- Métodos de Lógica ---

  // Carga inicial de todos los productos desde el servicio.
  private async cargarProductos(): Promise<void> {
    try {
      this.estado.set(StateEnum.CARGANDO);
      const { data } = await this.readSvc.obtenerDocumentosPorFiltro<MasterProductInterface>('Productos', [], 50);
      this.productos.set(data);
      this.actualizarEstadoPostFiltro();
    } catch (error) {
      console.error('Error al cargar productos:', error);
      this.estado.set(StateEnum.ERROR);
    }
  }

  // Actualiza el estado (exitoso o vacío) después de que los productos se cargan o se filtran.
  private actualizarEstadoPostFiltro(): void {
    if (this.productosFiltrados().length > 0) {
      this.estado.set(StateEnum.EXITO);
    } else {
        this.estado.set(StateEnum.VACIO);
    }
  }
}






// fin del componente