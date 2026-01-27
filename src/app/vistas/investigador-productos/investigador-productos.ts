import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AnalizadorProductoService } from '../../services/analizador-producto';

@Component({
  selector: 'app-investigador-productos',
  imports: [ CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatCardModule, MatSelectModule, MatIconModule ],
  templateUrl: './investigador-productos.html',
  styleUrl: './investigador-productos.css',
})
export class InvestigadorProductos {

  // 🧪 Inyección de Dependencias
  private formBuilder = inject(FormBuilder);
  public  analizador  = inject(AnalizadorProductoService);

  // 🚩 Estado y Formulario
  public estado       = signal<'espera' | 'analizado'>('espera');
  public formGroup:     FormGroup;

  constructor() {
    this.formGroup    = this.formBuilder.group({
      lineaCruda:     ['', [Validators.required]],
      marcaSugerida:  ['HYUNDAI', [Validators.required]]
    });
  }

  public ejecutarInvestigacion(): void {
    try {
      const datos     = this.formGroup.value;
      
      if (this.formGroup.valid) {
        this.analizador.procesarLineaParaLiderCar(datos.lineaCruda, datos.marcaSugerida);
        this.estado.set('analizado');
      }
    } 
    catch (error) {
      console.error('Error en la investigación:', error);
    }
  }

  public reiniciarBusqueda(): void {
    this.formGroup.reset({ marcaSugerida: 'HYUNDAI' });
    this.estado.set('espera');
  }

}
