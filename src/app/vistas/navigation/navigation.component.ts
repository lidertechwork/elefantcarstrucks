
import { Component, inject, signal } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { AsyncPipe, CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { RouterLink, RouterOutlet } from '@angular/router';

interface Marca {
  nombre: string;
  logo: string;
  ruta: string;
}

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.css',
  imports: [  MatToolbarModule,  MatButtonModule,  MatSidenavModule,  MatListModule,   MatIconModule,   AsyncPipe, RouterLink, RouterOutlet, CommonModule  ]
})
export class NavigationComponent {
  private breakpointObserver = inject(BreakpointObserver);

  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay()
    );

    marcas = signal<Marca[]>([
      { nombre: 'Chevrolet', logo: 'https://cdn.simpleicons.org/chevrolet', ruta: '/modelos/chevrolet' },
      { nombre: 'Renault', logo: 'https://cdn.simpleicons.org/renault', ruta: '/modelos/renault' },
      { nombre: 'Mazda', logo: 'https://cdn.simpleicons.org/mazda', ruta: '/modelos/mazda' },
      { nombre: 'Kia', logo: 'https://cdn.simpleicons.org/kia', ruta: '/modelos/kia' },
      { nombre: 'Toyota', logo: 'https://cdn.simpleicons.org/toyota', ruta: '/modelos/toyota' },
      { nombre: 'Nissan', logo: 'https://cdn.simpleicons.org/nissan', ruta: '/modelos/nissan' },
      { nombre: 'Mitsubishi', logo: 'https://cdn.simpleicons.org/mitsubishi', ruta: '/modelos/mitsubishi' },
      { nombre: 'Daihatsu', logo: 'https://cdn.simpleicons.org/daihatsu', ruta: '/modelos/daihatsu' },
      { nombre: 'Ford', logo: 'https://cdn.simpleicons.org/ford', ruta: '/modelos/ford' },
      { nombre: 'Volkswagen', logo: 'https://cdn.simpleicons.org/volkswagen', ruta: '/modelos/volkswagen' },
      { nombre: 'Hyundai', logo: 'https://cdn.simpleicons.org/hyundai', ruta: '/modelos/hyundai' },
      { nombre: 'Suzuki', logo: 'https://cdn.simpleicons.org/suzuki', ruta: '/modelos/suzuki' }
    ]);
}
