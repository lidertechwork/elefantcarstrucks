import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule } from '@angular/forms';

// --- SDK Firestore y Funciones de Consulta ---
import { collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore';
import { from, of } from 'rxjs';
import { switchMap, map } from 'rxjs/operators';

// --- Servicios y Interfaces ---
import { InstanciaFirebase } from '../../core/firebase/instancia';
import { MasterProductInterface } from '../../interfaces/productos/master-product-interface';

// Agrupa los productos por la propiedad 'linea'
function agruparPorLinea(productos: MasterProductInterface[]): Record<string, MasterProductInterface[]> {
  return productos.reduce((acc, producto) => {
    const linea = producto.linea || 'General'; // Agrupa en 'General' si no tiene linea
    if (!acc[linea]) {
      acc[linea] = [];
    }
    acc[linea].push(producto);
    return acc;
  }, {} as Record<string, MasterProductInterface[]>);
}


@Component({
  selector: 'app-repuestos',
  templateUrl: './repuestos.component.html',
  styleUrls: ['./repuestos.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    FormsModule, // Necesario para ngModel
    MatCardModule,
    MatTabsModule,
    MatSelectModule,
    MatFormFieldModule,
    MatProgressSpinnerModule
  ]
})
export class RepuestosComponent {
  // --- Dependencias ---
  private fb = inject(InstanciaFirebase);

  // --- Inputs --- 
  modelo = input.required<string>(); // ej. 'onix'

  // --- State Signals ---
  status = signal<'loading' | 'success' | 'error' | 'initial'>('initial');
  repuestos = signal<MasterProductInterface[]>([]);
  selectedAnio = signal<number>(new Date().getFullYear()); // Inicia con el año actual
  
  // Genera una lista de años (ej. de 2015 al año actual)
  aniosDisponibles = computed(() => {
    const anioActual = new Date().getFullYear();
    const anios = [];
    for (let anio = anioActual; anio >= 2015; anio--) {
      anios.push(anio);
    }
    return anios;
  });

  // --- Computed Signals (Derivated State) ---
  sistemas = computed(() => {
    const productos = this.repuestos();
    return agruparPorLinea(productos);
  });
  
  nombreSistemas = computed(() => Object.keys(this.sistemas()));

  constructor() {
    // Effect que se ejecuta cuando el modelo o el año cambian
    effect(() => {
      const model = this.modelo();
      const anio = this.selectedAnio();

      if (model && anio) {
        this.status.set('loading');
        // Refactorizado para usar el SDK de Firestore directamente
        this.getRepuestos(model, anio).subscribe({
          next: (data: MasterProductInterface[]) => {
            this.repuestos.set(data);
            this.status.set('success');
          },
          error: (err: any) => {
            console.error('Error al cargar los repuestos:', err);
            this.status.set('error');
          }
        });
      }
    }, { allowSignalWrites: true }); // Se necesita para modificar señales dentro del efecto
  }

  // --- Lógica de Acceso a Datos ---
  getRepuestos(modelo: string, anio: number) {
    const vehiculosRef = collection(this.fb.firestore, 'vehiculos');
    const q = query(vehiculosRef, where('modelo', '==', modelo), where('anio', '==', anio));

    return from(getDocs(q)).pipe(
      switchMap(snapshot => {
        if (snapshot.empty) {
          return of([]);
        }
        const vehiculoDoc = snapshot.docs[0];
        const repuestosIds = vehiculoDoc.data()['repuestos'] as string[];
        if (!repuestosIds || repuestosIds.length === 0) {
          return of([]);
        }

        const repuestosPromises = repuestosIds.map(id => {
          const repuestoRef = doc(this.fb.firestore, 'master_product', id);
          return getDoc(repuestoRef).then(docSnap => {
            if (docSnap.exists()) {
                return docSnap.data() as MasterProductInterface;
            }
            return null; // Devuelve null si el repuesto no existe
          });
        });

        return from(Promise.all(repuestosPromises)).pipe(
            map(repuestos => repuestos.filter(r => r !== null) as MasterProductInterface[]) // Filtra los nulos
        );
      })
    );
  }
}
