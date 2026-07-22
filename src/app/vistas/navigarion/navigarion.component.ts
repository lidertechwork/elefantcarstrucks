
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
  selector: 'app-navigarion',
  templateUrl: './navigarion.component.html',
  styleUrl: './navigarion.component.css',
  imports: [  MatToolbarModule,  MatButtonModule,  MatSidenavModule,  MatListModule,   MatIconModule,   AsyncPipe, RouterLink, RouterOutlet, CommonModule  ]
})
export class NavigarionComponent {
  private breakpointObserver = inject(BreakpointObserver);

  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay()
    );

    marcas = signal<Marca[]>([
      { nombre: 'Chevrolet', logo: 'https://cdn.simpleicons.org/chevrolet', ruta: '/chevrolet' },
      { nombre: 'Renault', logo: 'https://cdn.simpleicons.org/renault', ruta: '/renault' },
      { nombre: 'Mazda', logo: 'https://cdn.simpleicons.org/mazda', ruta: '/mazda' },
      { nombre: 'Kia', logo: 'https://cdn.simpleicons.org/kia', ruta: '/kia' },
      { nombre: 'Toyota', logo: 'https://cdn.simpleicons.org/toyota', ruta: '/toyota' },
      { nombre: 'Nissan', logo: 'https://cdn.simpleicons.org/nissan', ruta: '/nissan' },
      { nombre: 'Mitsubishi', logo: 'https://cdn.simpleicons.org/mitsubishi', ruta: '/mitsubishi' },
      { nombre: 'Daihatsu', logo: 'https://cdn.simpleicons.org/daihatsu', ruta: '/daihatsu' },
      { nombre: 'Ford', logo: 'https://cdn.simpleicons.org/ford', ruta: '/ford' },
      { nombre: 'Volkswagen', logo: 'https://cdn.simpleicons.org/volkswagen', ruta: '/volkswagen' },
      { nombre: 'Hyundai', logo: 'https://cdn.simpleicons.org/hyundai', ruta: '/hyundai' },
      { nombre: 'Suzuki', logo: 'https://cdn.simpleicons.org/suzuki', ruta: '/suzuki' }
    ]);
}
