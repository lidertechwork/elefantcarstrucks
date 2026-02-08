import { Component, OnInit, inject, signal, WritableSignal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

import { MODELOS_POR_MARCA } from '../../data/constants/modelos-por-marca';
import { ModeloVehiculo } from '../../interfaces/modelo-vehiculo-interface';

@Component({
  selector: 'app-carro-detail-vista',
  templateUrl: './carro-detail-vista.html',
  styleUrls: ['./carro-detail-vista.css'],
  standalone: true,
})
export class CarroDetailVistaComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly titulo = inject(Title);
  private readonly meta = inject(Meta);

  modelo: WritableSignal<ModeloVehiculo | undefined> = signal(undefined);

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const marca = params.get('marca');
      const modeloRuta = params.get('modelo');
      if (marca && modeloRuta) {
        const modelosMarca = MODELOS_POR_MARCA[marca];
        if (modelosMarca) {
          const modeloEncontrado = modelosMarca.find(m => m.ruta === modeloRuta);
          this.modelo.set(modeloEncontrado);
          this.establecerSeo();
        }
      }
    });
  }

  private establecerSeo(): void {
    const modeloActual = this.modelo();
    if (modeloActual) {
      const titulo = `Repuestos para ${modeloActual.nombre} - ElefantApp`;
      const descripcion = `Encuentra los mejores repuestos y accesorios para tu ${modeloActual.nombre}. Calidad garantizada en ElefantApp.`;
      const palabrasClave = `repuestos ${modeloActual.nombre}, accesorios ${modeloActual.nombre}, partes ${modeloActual.nombre}, ElefantApp`;

      this.titulo.setTitle(titulo);
      this.meta.updateTag({ name: 'description', content: descripcion });
      this.meta.updateTag({ name: 'keywords', content: palabrasClave });
      this.meta.updateTag({ property: 'og:title', content: titulo });
      this.meta.updateTag({ property: 'og:description', content: descripcion });
    }
  }







  // Fin del componente
}
