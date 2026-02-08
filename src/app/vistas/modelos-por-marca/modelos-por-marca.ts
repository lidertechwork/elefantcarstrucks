import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { CarsModelComponent } from '../../components/cars-model/cars-model';
import { ModeloVehiculo } from '../../interfaces/modelo-vehiculo-interface';
import { MODELOS_POR_MARCA } from '../../data/constants/modelos-por-marca';

@Component({
  selector: 'app-modelos-por-marca',
  template: '<app-cars-model [modelos]="modelos" [marca]="marca"></app-cars-model>',
  standalone: true,
  imports: [CarsModelComponent]
})
export class ModelosPorMarcaComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  
  modelos: ModeloVehiculo[] = [];
  marca: string = '';

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const marcaParam = params.get('marca');
      if (marcaParam) {
        this.marca = marcaParam;
        this.modelos = MODELOS_POR_MARCA[this.marca] || [];
      }
    });
  }







  // Fin del componente
}
