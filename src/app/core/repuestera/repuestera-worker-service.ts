import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PdfOriginalInterface } from '../../interfaces/repuestera/pdf-original-interface';

@Injectable({
  providedIn: 'root',
})
export class RepuesteraWorkerService {

  private workerUrl = 'https://repuestera-processor.lidettech.workers.dev';

  constructor(private http: HttpClient) {}

  subirArchivo(file: File): Observable<{
    fileId: string;
    productos: number;
    pdf: PdfOriginalInterface;
  }> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<any>(`${this.workerUrl}/upload`, formData);
  }
  
}
