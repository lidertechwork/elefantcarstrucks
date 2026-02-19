import { inject, Injectable, signal } from '@angular/core';
import { HttpClient }               from '@angular/common/http';
import { Observable }               from 'rxjs';
import { PdfOriginalInterface }      from '../../interfaces/repuestera/pdf-original-interface';

@Injectable({
  providedIn: 'root',
})
export class RepuesteraWorkerService {
  private http      = inject(HttpClient);
  private baseUrl   = 'https://repuestera-listas-worker.lidertech-net.workers.dev';

  estado            = signal<'INICIAL' | 'CARGANDO' | 'EXITO' | 'ERROR'>('INICIAL');
  respuestaWorker   = signal<PdfOriginalInterface | null>(null);

  subirArchivo(archivo: File): Observable<{ success: boolean; pdf: PdfOriginalInterface }> {
    this.estado.set('CARGANDO');

    const formBuilder = new FormData();
    formBuilder.append('file', archivo);

    const peticion    = this.http.post<{ success: boolean; pdf: PdfOriginalInterface }>(`${this.baseUrl}/upload`, formBuilder);

    return peticion;
  }

  obtenerHistorial(): Observable<PdfOriginalInterface[]> {
    const peticion    = this.http.get<PdfOriginalInterface[]>(`${this.baseUrl}/historial`);
    
    return peticion;
  }

  eliminarProceso(idArchivo: string): Observable<any> {
    const peticion    = this.http.delete(`${this.baseUrl}/eliminar/${idArchivo}`);

    return peticion;
  }
}





// fin del servicio