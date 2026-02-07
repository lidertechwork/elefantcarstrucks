import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MotorInterface } from '../../interfaces/productos/motor-master-interface';
import { MOTORES_DATA } from '../../data/constants/motores';

@Component({
  selector: 'app-motores-taller',
  standalone: true,
  imports: [
    CommonModule,
    MatGridListModule,
    MatCardModule,
    MatButtonModule,
    MatTabsModule,
    MatListModule,
    MatIconModule
  ],
  templateUrl: './motores-taller.html',
  styleUrls: ['./motores-taller.css']
})
export class MotoresTallerComponent {
  motores = signal<MotorInterface[]>(MOTORES_DATA);
  motorSeleccionado = signal<MotorInterface | null>(null);

  verDetalle(motor: MotorInterface): void {
    this.motorSeleccionado.set(motor);
  }

  regresar(): void {
    this.motorSeleccionado.set(null);
  }
}
