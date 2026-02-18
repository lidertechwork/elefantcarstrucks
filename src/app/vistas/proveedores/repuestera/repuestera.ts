import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatTableModule } from '@angular/material/table';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PdfOriginalInterface } from '../../../interfaces/repuestera/pdf-original-interface';
import { RepuesteraWorkerService } from '../../../core/repuestera/repuestera-worker-service';
import { RepuesteraStorageService } from '../../../core/repuestera/repuestera-storage-service';

@Component({
  selector: 'app-repuestera',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatProgressBarModule,
    MatIconModule,
    MatListModule,
    MatTableModule
  ],
  templateUrl: './repuestera.html',
  styleUrl: './repuestera.css',
})
export class Repuestera {
  // Servicios
  private workerService = inject(RepuesteraWorkerService);
  private storageService = inject(RepuesteraStorageService);
  private snackBar = inject(MatSnackBar);

  // Signals
  archivoSeleccionado = signal<File | null>(null);
  subiendo = signal<boolean>(false);
  error = signal<string | null>(null);
  resultado = signal<any>(null);
  historial = signal<PdfOriginalInterface[]>([]);
  columnasHistorial = ['nombreDocumento', 'fechaSubida', 'linea', 'total_productos', 'acciones'];

  constructor() {
    this.cargarHistorial();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;

    const file = input.files[0];
    
    // Validaciones
    if (!file.type.includes('pdf')) {
      this.snackBar.open('❌ Solo se permiten archivos PDF', 'Cerrar', { duration: 5000 });
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      this.snackBar.open('❌ El archivo excede 50MB', 'Cerrar', { duration: 5000 });
      return;
    }

    this.archivoSeleccionado.set(file);
    this.error.set(null);
  }

  subirArchivo(): void {
    const file = this.archivoSeleccionado();
    if (!file) return;

    this.subiendo.set(true);
    this.error.set(null);

    this.workerService.subirArchivo(file).subscribe({
      next: (resultado) => {
        this.resultado.set(resultado);
        this.subiendo.set(false);
        this.archivoSeleccionado.set(null);
        this.snackBar.open(
          `✅ ${resultado.productos} productos extraídos de ${resultado.pdf.linea}`,
          'Cerrar',
          { duration: 5000 }
        );
        this.cargarHistorial();
      },
      error: (err) => {
        this.error.set(err.message);
        this.subiendo.set(false);
        this.snackBar.open(`❌ Error: ${err.message}`, 'Cerrar', { duration: 8000 });
      }
    });
  }

  cargarHistorial(): void {
    this.storageService.obtenerHistorial().subscribe({
      next: (data) => this.historial.set(data),
      error: (err) => console.error('Error cargando historial:', err)
    });
  }

  async descargarPdf(fileId: string, fileName: string): Promise<void> {
    const url = await this.storageService.obtenerUrlDescarga(fileId).toPromise();
    if (url?.url) {
      window.open(url.url, '_blank');
    }
  }

  eliminarDelHistorial(fileId: string): void {
    this.storageService.eliminarDelHistorial(fileId).subscribe({
      next: () => {
        this.historial.update(lista => lista.filter(item => item.id !== fileId));
        this.snackBar.open('✅ Archivo eliminado del historial', 'Cerrar', { duration: 3000 });
      },
      error: (err) => {
        this.snackBar.open(`❌ Error al eliminar: ${err.message}`, 'Cerrar', { duration: 5000 });
      }
    });
  }

  cancelarSeleccion(): void {
    this.archivoSeleccionado.set(null);
    this.error.set(null);
  }
}