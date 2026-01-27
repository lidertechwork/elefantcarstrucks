import { Routes } from '@angular/router';
import { NavigarionComponent } from './vistas/navigarion/navigarion.component';
import { InvestigadorProductos } from './vistas/investigador-productos/investigador-productos';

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
        ]
    }
];
