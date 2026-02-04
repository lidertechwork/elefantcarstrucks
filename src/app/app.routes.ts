import { Routes } from '@angular/router';
import { NavigarionComponent } from './vistas/navigarion/navigarion.component';
import { InvestigadorProductos } from './vistas/investigador-productos/investigador-productos';
import { ChevroletModelsComponent } from './vistas/chevrolet-models/chevrolet-models';
import { ModelDetailComponent } from './vistas/vistas/model-detail/model-detail'; // <-- Importamos el nuevo componente
import { MotoresVentaComponent } from './vistas/motoresVenta/motoresVenta.component'; // <-- Importamos el nuevo componente

export const routes: Routes = [
    {
        path: '', component: NavigarionComponent,
        children: [
            {
                path: '', component: InvestigadorProductos
            },
            {
                path: 'investigador', component: InvestigadorProductos
            },
            {
                path: 'motores-venta', component: MotoresVentaComponent
            },
            // --- Rutas de Chevrolet anidadas ---
            {
                path: 'chevrolet',
                children: [
                    {
                        path: '', // La ruta /chevrolet mostrará la lista de modelos
                        component: ChevroletModelsComponent,
                        pathMatch: 'full' // Importante para que no colisione con la ruta hija
                    },
                    {
                        path: ':modelo', // La ruta /chevrolet/onix cargará ModelDetailComponent
                        component: ModelDetailComponent
                    }
                ]
            },
            { path: 'renault', component: InvestigadorProductos },
            { path: 'mazda', component: InvestigadorProductos },
            { path: 'kia', component: InvestigadorProductos },
            { path: 'toyota', component: InvestigadorProductos },
            { path: 'nissan', component: InvestigadorProductos },
            { path: 'ford', component: InvestigadorProductos },
            { path: 'volkswagen', component: InvestigadorProductos },
            { path: 'hyundai', component: InvestigadorProductos },
            { path: 'suzuki', component: InvestigadorProductos }
        ]
    }
];
