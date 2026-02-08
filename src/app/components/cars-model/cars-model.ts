import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

import { ModeloVehiculo } from '../../interfaces/modelo-vehiculo-interface';
import { MODELOS_POR_MARCA } from '../../data/constants/modelos-por-marca';

@Component({
  selector: 'app-cars-model',
  templateUrl: './cars-model.html',
  styleUrls: ['./cars-model.css'],
  standalone: true,
  imports: [RouterLink]
})
export class CarsModelComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly titleService = inject(Title);
  private readonly metaService = inject(Meta);

  modelos: ModeloVehiculo[] = [];
  marca: string = '';

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const marcaParam = params.get('marca');
      if (marcaParam) {
        this.marca = marcaParam;
        this.modelos = MODELOS_POR_MARCA[this.marca] || [];
        this.actualizarSeo();
      }
    });
  }

  private actualizarSeo(): void {
    const titulo = `Modelos ${this.marca.charAt(0).toUpperCase() + this.marca.slice(1)} | ElefantApp`;
    this.titleService.setTitle(titulo);

    this.metaService.updateTag({ 
      name: 'description', 
      content: `Encuentra todos los modelos de ${this.marca} y sus repuestos. Fichas técnicas, mantenimientos y venta de vehículos en ElefantApp.` 
    });
  }




}

// fin del componente o servicio