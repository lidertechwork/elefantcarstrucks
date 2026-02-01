import { inject, Injectable } from '@angular/core';
import { 
  collection, 
  doc,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  DocumentData
} from 'firebase/firestore';

import { InstanciaFirebase } from './instancia';

/**
 * @description
 * Servicio universal para todas las operaciones de escritura en Firestore (Crear, Actualizar, Eliminar).
 * Encapsula la lógica de Firestore para mantener los componentes limpios y centrados en la lógica de negocio.
 * Todos los métodos son asíncronos y devuelven Promesas.
 */
@Injectable({ providedIn: 'root' })
export class WriteService {

  private firestore = inject(InstanciaFirebase).firestore;


  public async crearDocumento<T extends DocumentData>(collectionName: string, data: T): Promise<string> {
    try {
      const colRef = collection(this.firestore, collectionName);
      const docRef = await addDoc(colRef, data);
      return docRef.id;
    } catch (error) {
      console.error(`Error al crear documento en ${collectionName}:`, error);
      throw error; 
    }
  }

  
  public async crearDocumentoConId(collectionName: string, documentId: string, data: DocumentData): Promise<void> {
    try {
      const docRef = doc(this.firestore, collectionName, documentId);
      await setDoc(docRef, data);
    } catch (error) {
      console.error(`Error en setDoc para el documento ${documentId} en ${collectionName}:`, error);
      throw error;
    }
  }

  
  public async actualizarDocumento(collectionName: string, documentId: string, data: DocumentData): Promise<void> {
    try {
      const docRef = doc(this.firestore, collectionName, documentId); 
      await updateDoc(docRef, data);
    } catch (error) {
      console.error(`Error al actualizar documento ${documentId} en ${collectionName}:`, error);
      throw error;
    }
  }

 
  public async eliminarDocumento(collectionName: string, documentId: string): Promise<void> {
    try {
      const docRef = doc(this.firestore, collectionName, documentId);
      await deleteDoc(docRef);
    } catch (error) {
      console.error(`Error al eliminar documento ${documentId} en ${collectionName}:`, error);
      throw error;
    }
  }
}





// Fin del servicio
