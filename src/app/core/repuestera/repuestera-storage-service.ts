import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PdfOriginalInterface } from '../../interfaces/repuestera/pdf-original-interface';

@Injectable({
  providedIn: 'root',
})
export class RepuesteraStorageService {

  private workerUrl = 'https://repuestera-processor.lidettech.workers.dev';

  constructor(private http: HttpClient) {}

  obtenerHistorial(): Observable<PdfOriginalInterface[]> {
    return this.http.get<PdfOriginalInterface[]>(`${this.workerUrl}/historial`);
  }

  obtenerUrlDescarga(fileId: string): Observable<{ url: string }> {
    return this.http.get<{ url: string }>(`${this.workerUrl}/descargar/${fileId}`);
  }

  eliminarDelHistorial(fileId: string): Observable<any> {
    return this.http.delete(`${this.workerUrl}/historial/${fileId}`);
  }
  
}
