import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MotorVenta } from '../../interfaces/productos/motor-venta';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-motor-venta',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, CurrencyPipe],
  templateUrl: './motor-venta.html',
  styleUrl: './motor-venta.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MotorVentaComponent {

  @Input({ required: true }) motor!: MotorVenta;

}

// fin del componente o servicio
