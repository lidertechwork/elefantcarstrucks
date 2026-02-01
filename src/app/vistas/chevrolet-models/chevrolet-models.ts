import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { RouterModule } from '@angular/router';

interface ChevroletModel {
  nombre: string;
  foto: string;
  ruta: string;
}

@Component({
  selector: 'app-chevrolet-models',
  templateUrl: './chevrolet-models.html',
  styleUrls: ['./chevrolet-models.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatCardModule, RouterModule]
})
export class ChevroletModelsComponent {
  modelos = signal<ChevroletModel[]>([
    { nombre: 'Onix Turbo', foto: 'https://www.chevrolet.com.co/content/dam/chevrolet/south-america/colombia/espanol/index/cars/2023-onix-turbo/colorizer/rojo-carmesi/01-onix-rojo-desktop.jpg', ruta: '/chevrolet/onix' },
    { nombre: 'Spark GT', foto: 'https://www.chevrolet.com.co/content/dam/chevrolet/south-america/colombia/espanol/index/cars/2023-spark-gt/colorizer/rojo-velvet/01-spark-rojo-desktop.jpg', ruta: '/chevrolet/spark' },
    { nombre: 'Nuevo Aveo', foto: 'https://www.chevrolet.com.co/content/dam/chevrolet/south-america/colombia/espanol/index/cars/2024-aveo-sedan/colorizer/blanco-artico/01-aveo-blanco-desktop.jpg', ruta: '/chevrolet/aveo' },
    { nombre: 'Sail', foto: 'https://media.gm.com/content/dam/Media/images/CO/Photo_Gallery/Chevrolet/SAIL/2018/1.jpg/_jcr_content/renditions/cq5dam.web.1280.1280.jpeg', ruta: '/chevrolet/sail' },
    { nombre: 'Tracker Turbo', foto: 'https://www.chevrolet.com.co/content/dam/chevrolet/south-america/colombia/espanol/index/suvs/2023-tracker-turbo/colorizer/azul-calipso/01-tracker-azul-desktop.jpg', ruta: '/chevrolet/tracker' },
    { nombre: 'Captiva Turbo', foto: 'https://www.chevrolet.com.co/content/dam/chevrolet/south-america/colombia/espanol/index/suvs/2024-captiva-turbo/colorizer/blanco-artico/01-captiva-blanco-desktop.jpg', ruta: '/chevrolet/captiva' },
    { nombre: 'D-Max', foto: 'https://www.chevrolet.com.co/content/dam/chevrolet/south-america/colombia/espanol/index/pick-ups/2025-dmax/colorizer/rojo-escarlata/01-dmax-rojo-desktop.jpg', ruta: '/chevrolet/d-max' },
    { nombre: 'Colorado', foto: 'https://www.chevrolet.com.co/content/dam/chevrolet/south-america/colombia/espanol/index/pick-ups/2024-colorado/colorizer/gris-shark/01-colorado-gris-desktop.jpg', ruta: '/chevrolet/colorado' },
    { nombre: 'Equinox RS', foto: 'https://www.chevrolet.com.co/content/dam/chevrolet/south-america/colombia/espanol/index/suvs/2023-equinox-rs/colorizer/negro/01-equinox-negro-desktop.jpg', ruta: '/chevrolet/equinox' }
  ]);
}
