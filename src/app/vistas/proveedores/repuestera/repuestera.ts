import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule }                     from '@angular/common';
import { MatCardModule }                     from '@angular/material/card';
import { MatButtonModule }                   from '@angular/material/button';
import { MatProgressBarModule }              from '@angular/material/progress-bar';
import { MatIconModule }                     from '@angular/material/icon';
import { MatTableModule }                    from '@angular/material/table';
import { MatSnackBar }                       from '@angular/material/snack-bar';
import { PdfOriginalInterface }              from '../../../interfaces/repuestera/pdf-original-interface';
import { RepuesteraWorkerService }           from '../../../core/repuestera/repuestera-worker-service';

@Component({
  selector:    'app-repuestera',
  standalone:  true,
  imports:     [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatProgressBarModule,
    MatIconModule,
    MatTableModule
  ],
  templateUrl: './repuestera.html',
  styleUrl:    './repuestera.css',
})
export class Repuestera implements OnInit {
  private workerService      = inject(RepuesteraWorkerService);
  private snackBar           = inject(MatSnackBar);

  archivoSeleccionado        = signal<File | null>(null);
  subiendo                   = signal<boolean>(false);
  error                      = signal<string | null>(null);
  resultado                  = signal<any>(null);
  
  // Signals de Datos L10
  productosExtraidos         = signal<any[]>([]); 
  historial                  = signal<PdfOriginalInterface[]>([]);
  
  columnasHistorial          = ['nombreDocumento', 'fechaSubida', 'linea', 'total_productos', 'acciones'];
  columnasProductos          = ['codigo', 'descripcion', 'precio'];

  ngOnInit(): void {
    this.cargarHistorialDesdeWorker();
  }

  onFileSelected(evento: Event): void {
    const elemento           = evento.target as HTMLInputElement;
    const archivo            = elemento.files?.[0];

    if (!archivo) return;
    if (!archivo.type.includes('pdf')) {
      this.mostrarMensaje('❌ Solo se permiten archivos PDF');
      return;
    }

    this.archivoSeleccionado.set(archivo);
    this.error.set(null);
  }

  subirArchivo(): void {
    const documento      = this.archivoSeleccionado();
    if (!documento) return;

    this.subiendo.set(true);
    this.error.set(null);

    this.workerService.subirArchivo(documento).subscribe({
      next: (res) => {
        this.subiendo.set(false);
        this.archivoSeleccionado.set(null);
        
        // CORRECCIÓN: Acceso seguro a las propiedades del Worker
        if (res && res.pdf) {
          this.resultado.set(res.pdf);
          this.productosExtraidos.set(res.productos || []);
          this.mostrarMensaje(`✅ Inyectados ${res.pdf.total_productos} productos`);
        }
        
        this.cargarHistorialDesdeWorker();
      },
      error: (fallo) => {
        this.subiendo.set(false);
        this.error.set('Error en la extracción L10');
        this.mostrarMensaje(`❌ Error: ${fallo.message}`);
      }
    });
  }

  cargarHistorialDesdeWorker(): void {
    this.workerService.obtenerHistorial().subscribe({
      next: (datos)        => this.historial.set(datos),
      error: (fallo)       => console.error('Error L10 al recuperar historial:', fallo)
    });
  }

  eliminarRegistro(rutaR2: string): void {
    this.workerService.eliminarProceso(rutaR2).subscribe({
      next: ()             => {
        this.historial.update(lista => lista.filter(item => item.ruta_r2 !== rutaR2));
        this.mostrarMensaje('✅ Registro eliminado del búnker');
      },
      error: (fallo)       => this.mostrarMensaje(`❌ Error al eliminar: ${fallo.message}`)
    });
  }

  private mostrarMensaje(mensaje: string): void {
    this.snackBar.open(mensaje, 'Cerrar', { duration: 5000 });
  }

  cancelarSeleccion(): void {
    this.archivoSeleccionado.set(null);
    this.error.set(null);
  }
}





// fin del componente