import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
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
  private readonly router = inject(Router);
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
    const marcaCapitalizada = this.marca.charAt(0).toUpperCase() + this.marca.slice(1);
    const nombresModelos = this.modelos.map(m => m.nombre).slice(0, 3).join(', ');
    
    const titulo = `Modelos y Repuestos ${marcaCapitalizada}: ${nombresModelos} | ElefantApp`;
    const descripcion = `Catálogo de vehículos ${marcaCapitalizada}. Encuentra repuestos, ficha técnica y guías para ${nombresModelos} y más. Todo para tu ${marcaCapitalizada} en ElefantApp.`;
    const keywords = `${this.marca}, repuestos ${this.marca}, ${this.modelos.map(m => m.nombre).join(', ')}, ficha tecnica, mantenimiento, ElefantApp`;
    
    const urlCanoninca = `https://www.elefantapp.com${this.router.url}`;

    this.titleService.setTitle(titulo);
    this.metaService.updateTag({ name: 'description', content: descripcion });
    this.metaService.updateTag({ name: 'keywords', content: keywords });
    this.metaService.updateTag({ name: 'robots', content: 'index, follow' });
    this.metaService.updateTag({ name: 'author', content: 'ElefantApp' });

    this.metaService.updateTag({ property: 'og:title', content: titulo });
    this.metaService.updateTag({ property: 'og:description', content: descripcion });
    this.metaService.updateTag({ property: 'og:type', content: 'website' });
    this.metaService.updateTag({ property: 'og:url', content: urlCanoninca });
    this.metaService.updateTag({ property: 'og:image', content: `https://www.elefantapp.com/assets/marcas/${this.marca}.png` });

    this.metaService.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.metaService.updateTag({ name: 'twitter:title', content: titulo });
    this.metaService.updateTag({ name: 'twitter:description', content: descripcion });
    this.metaService.updateTag({ name: 'twitter:image', content: `https://www.elefantapp.com/assets/marcas/${this.marca}.png` });
  }





}

// fin del componente o servicio