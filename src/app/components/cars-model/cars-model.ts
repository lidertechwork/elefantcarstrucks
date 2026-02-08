import { Component, Input, OnInit, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';

import { ModeloVehiculo } from '../../interfaces/modelo-vehiculo-interface';

@Component({
  selector: 'app-cars-model',
  templateUrl: './cars-model.html',
  styleUrls: ['./cars-model.css'],
  standalone: true,
  imports: [RouterModule]
})
export class CarsModelComponent implements OnInit {
  @Input() modelos: ModeloVehiculo[] = [];
  @Input() marca: string = '';

  private readonly meta    = inject(Meta);
  private readonly titulo  = inject(Title);

  ngOnInit(): void {
    this.establecerSeo();
  }

  private establecerSeo(): void {
    const textoMarca      = this.marca.charAt(0).toUpperCase() + this.marca.slice(1);
    const titulo          = `Modelos ${textoMarca} en ElefantApp - Repuestos y Accesorios`;
    const descripcion     = `Explora el catálogo completo de modelos ${textoMarca}. Encuentra repuestos, partes y accesorios de calidad para tu vehículo en ElefantApp.`;
    const palabrasClave   = `repuestos ${textoMarca}, accesorios para ${textoMarca}, modelos ${textoMarca}, partes de ${textoMarca}, ElefantApp`;

    this.titulo.setTitle(titulo);
    this.meta.updateTag({ name: 'description', content: descripcion });
    this.meta.updateTag({ name: 'keywords', content: palabrasClave });
    this.meta.updateTag({ property: 'og:title', content: titulo });
    this.meta.updateTag({ property: 'og:description', content: descripcion });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
  }







  // Fin del componente
}
