import { Routes } from '@angular/router';
import { NavigationComponent } from './vistas/navigation/navigation.component';
import { InvestigadorProductos } from './vistas/investigador-productos/investigador-productos';
import { CarroDetailVistaComponent } from './components/carro-detail-vista/carro-detail-vista';
import { MotoresVentaComponent } from './vistas/motoresVenta/motoresVenta.component';
import { BateriasVentaComponent } from './vistas/baterias-venta/baterias-venta';
import { MotoresTallerComponent } from './vistas/motores-taller/motores-taller';
import { CarsModelComponent } from './components/cars-model/cars-model'; // Importamos el componente correcto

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
                component: CarsModelComponent // Ruta actualizada
            },
            {
                path: 'modelos/:marca/:modelo',
                component: CarroDetailVistaComponent
            }
        ]
    }
];
