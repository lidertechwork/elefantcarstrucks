import { ChangeDetectionStrategy, Component, inject, input, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RepuestosComponent } from '../../repuestos/repuestos.component'; // Asegúrate que la ruta sea correcta
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-model-detail',
  templateUrl: './model-detail.html',
  styleUrls: ['./model-detail.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RepuestosComponent] // Importa RepuestosComponent para usarlo en la plantilla
})
export class ModelDetailComponent {
  private route = inject(ActivatedRoute);
  
  // Obtenemos el parámetro 'modelo' de la URL y lo convertimos en una señal.
  // Usamos el operador `map` de RxJS para extraer el parámetro del observable de la ruta.
  modelo = signal<string>('');

  constructor() {
    this.route.paramMap.pipe(
      map(params => params.get('modelo') || '')
    ).subscribe(modelo => this.modelo.set(modelo));
  }
}
