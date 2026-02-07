
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

import { BateriaInterface } from '../../interfaces/productos/bateria-interface';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-card-bateria',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './cardBateria.html',
  styleUrls: ['./cardBateria.css']
})
export class CardBateriaComponent {
  @Input({ required: true }) bateria!: BateriaInterface;






  // fin del componente o servicio
}
