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

  subirArchivo(archivo: File): Observable<any> {
    this.estado.set('CARGANDO');
    const formBuilder = new FormData();
    formBuilder.append('file', archivo);
    return this.http.post<any>(`${this.baseUrl}/upload`, formBuilder);
  }

  obtenerHistorial(): Observable<PdfOriginalInterface[]> {
    return this.http.get<PdfOriginalInterface[]>(`${this.baseUrl}/historial`);
  }

  eliminarProceso(rutaR2: string): Observable<any> {
    // Usamos query params para que coincida con la lógica del Worker
    return this.http.delete(`${this.baseUrl}/eliminar?key=${rutaR2}`);
  }
}





// fin del servicio