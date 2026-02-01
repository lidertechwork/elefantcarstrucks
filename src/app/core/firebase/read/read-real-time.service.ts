import { inject, Injectable } from '@angular/core';
import {   collection,   doc,   onSnapshot,   query,   where,  QueryConstraint,   CollectionReference,   DocumentData,  WhereFilterOp} from 'firebase/firestore';
import { Observable } from 'rxjs';

import { InstanciaFirebase } from '../instancia';

export interface RealTimeFiltros {
  field: string;
  operator: WhereFilterOp;
  value: any;
}


@Injectable({ providedIn: 'root' })
export class ReadRealTimeService {

  private firestore = inject(InstanciaFirebase).firestore;


  public escucharDocumento<T extends DocumentData>(collectionName: string, documentId: string): Observable<T & { id: string }> {
    return new Observable(subscriber => {
      const docRef = doc(this.firestore, collectionName, documentId);

      // onSnapshot devuelve una función para desuscribirse.
      const unsubscribe = onSnapshot(docRef, 
        (snapshot) => {
          if (snapshot.exists()) {
            subscriber.next({ id: snapshot.id, ...snapshot.data() as T });
          } else {
            // Puedes manejar el caso de que el documento no exista o sea eliminado.
            subscriber.error(new Error(`El documento con ID ${documentId} no existe.`));
          }
        },
        // Manejo de errores de la suscripción.
        (error) => {
          subscriber.error(error);
        }
      );

      // Cuando el consumidor se desuscribe del Observable, se llama a esta función.
      return () => unsubscribe();
    });
  }

  
  public escucharColeccion<T extends DocumentData>(collectionName: string, filtros: RealTimeFiltros[] = []): Observable<(T & { id: string })[]> {
    return new Observable(subscriber => {
      const colRef = collection(this.firestore, collectionName) as CollectionReference<T>;
      const constraints: QueryConstraint[] = [];

      filtros.forEach(f => constraints.push(where(f.field, f.operator, f.value)));

      const q = query(colRef, ...constraints);

      const unsubscribe = onSnapshot(q, 
        (snapshot) => {
          const items = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          subscriber.next(items);
        },
        (error) => {
          subscriber.error(error);
        }
      );

      // Limpieza al desuscribirse.
      return () => unsubscribe();
    });
  }

}



// Fin del servicio
