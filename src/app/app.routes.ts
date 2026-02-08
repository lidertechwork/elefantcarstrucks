import { Routes } from '@angular/router';
import { NavigationComponent } from './vistas/navigation/navigation.component';
import { InvestigadorProductos } from './vistas/investigador-productos/investigador-productos';
import { ModelosPorMarcaComponent } from './vistas/modelos-por-marca/modelos-por-marca';
import { CarroDetailVistaComponent } from './components/carro-detail-vista/carro-detail-vista';
import { MotoresVentaComponent } from './vistas/motoresVenta/motoresVenta.component';
import { BateriasVentaComponent } from './vistas/baterias-venta/baterias-venta';
import { MotoresTallerComponent } from './vistas/motores-taller/motores-taller';

export const routes: Routes = [
    {
        path: '', 
        component: NavigationComponent,
        children: [
            {
                path: '', 
                component: InvestigadorProductos
            },
            {
                path: 'investigador', 
                component: InvestigadorProductos
            },
            {
                path: 'motores-venta', 
                component: MotoresVentaComponent
            },
            {
                path: 'baterias-venta', 
                component: BateriasVentaComponent
            },
            {
                path: 'motores-taller', 
                component: MotoresTallerComponent
            },
            {
                path: 'modelos/:marca',
                component: ModelosPorMarcaComponent
            },
            {
                path: 'modelos/:marca/:modelo',
                component: CarroDetailVistaComponent
            }
        ]
    }
];
