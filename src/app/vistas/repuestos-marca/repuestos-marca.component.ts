import { Component, computed, inject, signal, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Title, Meta } from '@angular/platform-browser';
import { toSignal } from '@angular/core/rxjs-interop';
import { Subject } from 'rxjs';
import { takeUntil, startWith } from 'rxjs/operators';

// Services & Interfaces
import { RosoffService } from '../../data/por-proveedores/ROSOFF/rosoff.service';
import { ProductoRosoffInterface } from '../../interfaces/rosoff-interface';

@Component({
  selector: 'app-repuestos-marca',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './repuestos-marca.component.html',
  styleUrls: ['./repuestos-marca.component.css']
})
export class RepuestosMarcaComponent implements OnDestroy {

  public controlBusqueda = new FormControl<string>('');
  public controlCategoria = new FormControl<string>('TODAS');

  private route = inject(ActivatedRoute);
  private rosoffService = inject(RosoffService);
  private servicioTitulo = inject(Title);
  private servicioMeta = inject(Meta);
  private destroy$ = new Subject<void>();

  // Marca actual de la vista
  public marcaActual = signal<string>('');
  private productosOriginales = signal<any[]>([]);

  // Signals reactivos para los controles de filtro
  public busquedaSignal = toSignal(this.controlBusqueda.valueChanges.pipe(startWith(''), takeUntil(this.destroy$)));
  public categoriaSignal = toSignal(this.controlCategoria.valueChanges.pipe(startWith('TODAS'), takeUntil(this.destroy$)));

  // Categorías estáticas
  public categoriasDisponibles = signal<string[]>(['ELECTRICO', 'MOTOR', 'SUSPENSION', 'TRANSMISION', 'FRENOS']);

  // Signal computado para filtrar y buscar
  public productosFiltrados = computed(() => {
    const query = (this.busquedaSignal() || '').toLowerCase().trim();
    const categoriaSeleccionada = this.categoriaSignal() || 'TODAS';

    return this.productosOriginales().filter(p => {
      // Filtro de categoría
      if (categoriaSeleccionada !== 'TODAS' && p.categoriaInterna !== categoriaSeleccionada) {
        return false;
      }
      
      // Búsqueda de texto
      if (query) {
        const coincideRef = p.referencia.toLowerCase().includes(query);
        const coincideDesc = p.descripcion.toLowerCase().includes(query);
        return coincideRef || coincideDesc;
      }

      return true;
    });
  });

  constructor() {
    // Escuchar cambios en los datos de la ruta (para cuando cambia de /toyota a /nissan etc.)
    this.route.data.pipe(takeUntil(this.destroy$)).subscribe(data => {
      const brandName = data['brand'] || '';
      this.marcaActual.set(brandName);
      this.establecerMetaTags(brandName);
      this.cargarCatalogo(brandName);
      this.limpiarFiltros();
    });
  }

  private establecerMetaTags(brand: string): void {
    const brandCapitalized = brand.charAt(0) + brand.slice(1).toLowerCase();
    this.servicioTitulo.setTitle(`Repuestos ${brandCapitalized} - Elefant Cars & Trucks`);
    this.servicioMeta.updateTag({ 
      name: 'description', 
      content: `Catálogo premium de repuestos para vehículos ${brandCapitalized}. Filtra y busca repuestos de motor, suspensión, frenos, transmisión y eléctrico.` 
    });
  }

  private cargarCatalogo(brand: string): void {
    const productosConCategoria: any[] = [];

    this.categoriasDisponibles().forEach(cat => {
      const prodDeCategoria = this.rosoffService.getProductosBySubmarcaAndCategoria(brand, cat);
      prodDeCategoria.forEach(p => {
        productosConCategoria.push({
          ...p,
          categoriaInterna: cat
        });
      });
    });

    this.productosOriginales.set(productosConCategoria);
  }

  public limpiarFiltros(): void {
    this.controlBusqueda.setValue('');
    this.controlCategoria.setValue('TODAS');
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

}





// fin del componente o servicio
