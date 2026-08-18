import { Routes } from '@angular/router';
import { NavigationComponent } from './vistas/navigation/navigation.component';
import { InvestigadorProductos } from './vistas/investigador-productos/investigador-productos';
import { CarroDetailVistaComponent } from './components/carro-detail-vista/carro-detail-vista';
import { MotoresVentaComponent } from './vistas/motoresVenta/motoresVenta.component';
import { BateriasVentaComponent } from './vistas/baterias-venta/baterias-venta';
import { MotoresTallerComponent } from './vistas/motores-taller/motores-taller';
import { CarsModelComponent } from './components/cars-model/cars-model';
import { RepuestosComponent } from './vistas/repuestos/repuestos.component';
import { Repuestera } from './vistas/proveedores/repuestera/repuestera';
import { RepuestosMarcaComponent } from './vistas/repuestos-marca/repuestos-marca.component';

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
                component: CarsModelComponent
            },
            {
                path: 'modelos/:marca/:modelo',
                component: CarroDetailVistaComponent
            },
            {
                path: 'repuestos',
                component: RepuestosComponent
            },
            {
                path: 'repuestos/:id',
                component: RepuestosComponent
            },
            {
                path: 'repuestera',
                component: Repuestera
            },
            { path: 'renault', component: InvestigadorProductos },
            { path: 'mazda', component: InvestigadorProductos },
            { path: 'kia', component: InvestigadorProductos },
            { path: 'toyota', component: RepuestosMarcaComponent, data: { brand: 'TOYOTA' } },
            { path: 'nissan', component: RepuestosMarcaComponent, data: { brand: 'NISSAN' } },
            { path: 'mitsubishi', component: RepuestosMarcaComponent, data: { brand: 'MITSUBISHI' } },
            { path: 'daihatsu', component: RepuestosMarcaComponent, data: { brand: 'DAIHATSU' } },
            { path: 'ford', component: InvestigadorProductos },
            { path: 'volkswagen', component: InvestigadorProductos },
            { path: 'hyundai', component: InvestigadorProductos },
            { path: 'suzuki', component: InvestigadorProductos }
        ]
    }
];
