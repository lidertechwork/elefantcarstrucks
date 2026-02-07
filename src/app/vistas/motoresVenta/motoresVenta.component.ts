
import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { Title, Meta } from '@angular/platform-browser';
import { toSignal } from '@angular/core/rxjs-interop';
import { startWith } from 'rxjs/operators';

import { MotorVenta } from '../../interfaces/productos/motor-venta';
import { MotorVentaComponent } from '../../components/motor-venta/motor-venta';
// 1. Importar el JSON desde la ruta correcta
import * as motoresVentaJson from '../../data/doctor-autos-motores/motores-venta.json';

@Component({
  selector: 'app-motores-venta',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MotorVentaComponent
  ],
  templateUrl: './motoresVenta.component.html',
  styleUrls: ['./motoresVenta.component.css']
})
export class MotoresVentaComponent {

  public terminoBusqueda = new FormControl('');
  private motores        = signal<MotorVenta[]>([]);

  private titleService   = inject(Title);
  private metaService    = inject(Meta);

  public motoresFiltrados: any;

  constructor() {
    this.configurarMetaTags();
    this.cargarYTransformarMotores();

    const termino$ = this.terminoBusqueda.valueChanges.pipe(startWith(''));
    const terminoSignal = toSignal(termino$, { initialValue: '' });

    this.motoresFiltrados = computed(() => {
      const termino = (terminoSignal() || '').toLowerCase();
      const motoresOriginales = this.motores();

      if (!termino) {
        return motoresOriginales;
      }

      return motoresOriginales.filter(motor =>
        motor.referencia.toLowerCase().includes(termino) ||
        motor.categoria.toLowerCase().includes(termino) ||
        motor.descripcion.toLowerCase().includes(termino)
      );
    });
  }

  private cargarYTransformarMotores(): void {
    // 2. Acceder a los datos del JSON (que es un array en la propiedad 'default')
    const motoresRaw = (motoresVentaJson as any).default as any[];

    // 3. Transformar cada objeto para que coincida con la interfaz MotorVenta
    const todosLosMotores: MotorVenta[] = motoresRaw.map(motor => {
      return {
        ...motor,
        // Convierte la propiedad 'imagen: string' en 'imagenes: string[]'
        imagenes: motor.imagen ? [motor.imagen] : []
      };
    });

    this.motores.set(todosLosMotores);
  }

  private configurarMetaTags(): void {
    this.titleService.setTitle('Venta de Motores Completos en Medellín | Todas las Marcas');
    this.metaService.addTags([
      { name: 'description', content: 'Encuentra motores completos para todas las marcas y modelos en Medellín. Amplio inventario de motores importados, con garantía y listos para instalar.' },
      { name: 'keywords', content: 'venta de motores, motores en medellin, motores completos, motores importados, repuestos medellin, motores kia, motores hyundai, motores chevrolet' }
    ]);
  }





  // fin del componente o servicio
}
