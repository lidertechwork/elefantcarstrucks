
import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select'; // Importación añadida
import { Title, Meta } from '@angular/platform-browser';
import { toSignal } from '@angular/core/rxjs-interop';
import { startWith } from 'rxjs/operators';

import { BateriaInterface } from '../../interfaces/bateria-interface';
import { estado as todasLasBaterias } from '../../data/constants/baterias';
import { CardBateriaComponent } from '../../components/cardBateria/cardBateria';

@Component({
  selector: 'app-baterias-venta',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatSelectModule, // Módulo añadido
    CardBateriaComponent,
  ],
  templateUrl: './baterias-venta.html',
  styleUrls: ['./baterias-venta.css']
})
export class BateriasVentaComponent {

  public terminoBusqueda      = new FormControl('');
  public criterioBusqueda     = new FormControl('referencia'); // Nuevo FormControl
  public criteriosDeBusqueda: (keyof BateriaInterface)[] = ['referencia', 'marcaBateria', 'linea', 'grupo']; // Lista de criterios

  private baterias            = signal<BateriaInterface[]>([]);
  private titleService        = inject(Title);
  private metaService         = inject(Meta);

  public bateriasFiltradas: any;

  constructor() {
    this.configurarMetaTags();
    this.cargarBaterias();

    const terminoSignal  = toSignal(this.terminoBusqueda.valueChanges.pipe(startWith('')), { initialValue: '' });
    const criterioSignal = toSignal(this.criterioBusqueda.valueChanges.pipe(startWith('referencia')), { initialValue: 'referencia' });

    this.bateriasFiltradas = computed(() => {
      const termino            = (terminoSignal() || '').toLowerCase();
      const criterio           = criterioSignal() as keyof BateriaInterface | null;
      const bateriasOriginales = this.baterias();

      if (!termino || !criterio) {
        return bateriasOriginales;
      }

      return bateriasOriginales.filter(bateria => {
        const valorPropiedad = bateria[criterio];
        if (typeof valorPropiedad === 'string') {
          return valorPropiedad.toLowerCase().includes(termino);
        }
        return String(valorPropiedad).toLowerCase().includes(termino);
      });
    });
  }

  private cargarBaterias(): void {
    this.baterias.set(todasLasBaterias);
  }

  private configurarMetaTags(): void {
    this.titleService.setTitle('Venta de Baterías para Carro en Medellín | MAC, Duncan, Coexito');
    this.metaService.addTags([
      { name: 'description', content: 'Encuentra la batería perfecta para tu vehículo. Ofrecemos las mejores marcas como MAC, Duncan, Coexito y Bosch, con garantía y servicio a domicilio en Medellín.' },
      { name: 'keywords', content: 'baterias para carro, baterias medellin, bateria mac, bateria duncan, bateria coexito, servicio a domicilio, baterias agm' }
    ]);
  }





  // fin del componente o servicio
}
