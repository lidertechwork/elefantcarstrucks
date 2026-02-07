
import { Component, computed, inject, signal, OnDestroy, WritableSignal, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Title, Meta } from '@angular/platform-browser';
import { toSignal } from '@angular/core/rxjs-interop';
import { Subject } from 'rxjs';
import { takeUntil, startWith } from 'rxjs/operators';

// Interfaces
import { BateriaInterface } from '../../interfaces/productos/bateria-interface';

// Components
import { CardBateriaComponent } from '../../components/cardBateria/cardBateria';


// Services
import { CalculadorPreciosService } from '../../core/precios/calculador-precios.service';
import { BATERIAS_DATA } from '../../data/constants/baterias';

@Component({
  selector: 'app-baterias-venta',
  standalone: true,
  imports: [    CommonModule,    ReactiveFormsModule,    MatFormFieldModule,    MatInputModule,    MatSelectModule,    CardBateriaComponent,
  ],
  templateUrl: './baterias-venta.html',
  styleUrls: ['./baterias-venta.css']
})
export class BateriasVentaComponent implements OnDestroy {

  public marcaVehiculoControl   = new FormControl<string | null>(null);
  public modeloVehiculoControl  = new FormControl<string | null>(null);

  private baterias: WritableSignal<BateriaInterface[]> = signal([]);
  private destroy$              = new Subject<void>();
  private titleService          = inject(Title);
  private metaService           = inject(Meta);
  private calculadorPrecios     = inject(CalculadorPreciosService);

  public marcasDisponibles: Signal<string[]>;
  public modelosDisponibles: Signal<string[]>;
  public bateriasFiltradas: Signal<BateriaInterface[]>;

  constructor() {
    this.configurarMetaTags();
    this.cargarBaterias();

    const marcaSeleccionada  = toSignal(this.marcaVehiculoControl.valueChanges.pipe(startWith(null)));
    const modeloSeleccionado = toSignal(this.modeloVehiculoControl.valueChanges.pipe(startWith(null)));

    this.marcaVehiculoControl.valueChanges.pipe(takeUntil(this.destroy$)).subscribe(() => {
      this.modeloVehiculoControl.reset(null, { emitEvent: false });
    });

    this.marcasDisponibles = computed(() => {
      const marcas = this.baterias().flatMap(b => b.aplicaciones.map(app => app.marcaVehiculo));
      return [...new Set(marcas)].sort();
    });

    this.modelosDisponibles = computed(() => {
      const marca = marcaSeleccionada();
      if (!marca) return [];
      const modelos = this.baterias()
        .flatMap(b => b.aplicaciones)
        .filter(app => app.marcaVehiculo === marca)
        .flatMap(app => app.modelos);
      return [...new Set(modelos)].sort();
    });

    this.bateriasFiltradas = computed(() => {
      const bateriasOriginales = this.baterias();
      const marca              = marcaSeleccionada();
      const modelo             = modeloSeleccionado();

      if (!marca) {
        return bateriasOriginales;
      }

      const bateriasPorMarca = bateriasOriginales.filter(bateria =>
        bateria.aplicaciones.some(app => app.marcaVehiculo === marca)
      );

      if (!modelo) {
        return bateriasPorMarca;
      }

      return bateriasPorMarca.filter(bateria =>
        bateria.aplicaciones.some(app => app.modelos.includes(modelo))
      );
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private cargarBaterias(): void {
    const bateriasConPrecio = this.calculadorPrecios.calcularPreciosBaterias(BATERIAS_DATA);
    this.baterias.set(bateriasConPrecio);
  }

  private configurarMetaTags(): void {
    this.titleService.setTitle('Buscador de Baterías por Vehículo | ElefantApp');
    this.metaService.addTags([
      { name: 'description', content: 'Encuentra la batería exacta para tu carro. Selecciona la marca y el modelo de tu vehículo para ver las opciones compatibles de las mejores marcas.' },
      { name: 'keywords', content: 'buscador de baterias, bateria por modelo, bateria por marca, Chevrolet, Renault, Mazda, Kia, Hyundai' }
    ]);
  }


  // --- NUEVO MÉTODO ---
  public limpiarFiltros(): void {
    this.marcaVehiculoControl.reset();
    this.modeloVehiculoControl.reset();
  }









  // fin del componente o servicio
}
