
import { BateriaInterface } from '../../interfaces/bateria-interface';

export const estado: BateriaInterface[] = [
  // --- GRUPO MAC (GOLD, SILVER, AGM) ---
  {
    id: 'mac-42-975-g', referencia: '42-975', marcaBateria: 'MAC', linea: 'GOLD', grupo: '42', amperaje: '65Ah', cca: 975, rc: 115, garantiaMeses: 18,
    precioCosto: 312000, precioVenta: 415000, stockActual: 10, rotacionMensual: 8, imagen: 'https://via.placeholder.com/300x200.png?text=MAC',
    aplicaciones: [{ marcaVehiculo: 'Chevrolet', modelos: ['Optra', 'Aveo'] }, { marcaVehiculo: 'Renault', modelos: ['Logan', 'Sandero'] }]
  },
  {
    id: 'mac-ns40-700-s', referencia: 'NS40-700', marcaBateria: 'MAC', linea: 'SILVER', grupo: 'NS40', amperaje: '45Ah', cca: 700, rc: 60, garantiaMeses: 15,
    precioCosto: 195000, precioVenta: 258000, stockActual: 15, rotacionMensual: 12, imagen: 'https://via.placeholder.com/300x200.png?text=MAC',
    aplicaciones: [{ marcaVehiculo: 'Hyundai', modelos: ['Atos', 'i10'] }, { marcaVehiculo: 'Kia', modelos: ['Picanto'] }]
  },
  {
    id: 'mac-34-1050-g', referencia: '34-1050', marcaBateria: 'MAC', linea: 'GOLD', grupo: '34', amperaje: '75Ah', cca: 1050, rc: 130, garantiaMeses: 18,
    precioCosto: 365000, precioVenta: 485000, stockActual: 5, rotacionMensual: 3, imagen: 'https://via.placeholder.com/300x200.png?text=MAC',
    aplicaciones: [{ marcaVehiculo: 'Jeep', modelos: ['Grand Cherokee'] }, { marcaVehiculo: 'Ford', modelos: ['Explorer'] }]
  },
  {
    id: 'mac-47-1025-g', referencia: '47-1025', marcaBateria: 'MAC', linea: 'GOLD (DIN60)', grupo: '47', amperaje: '60Ah', cca: 1025, rc: 105, garantiaMeses: 18,
    precioCosto: 340000, precioVenta: 445000, stockActual: 6, rotacionMensual: 4, imagen: 'https://via.placeholder.com/300x200.png?text=MAC',
    aplicaciones: [{ marcaVehiculo: 'Volkswagen', modelos: ['Gol', 'Jetta'] }, { marcaVehiculo: 'Ford', modelos: ['Fiesta Titanium'] }]
  },

  // --- GRUPO DUNCAN ---
  {
    id: 'dun-22-850-l', referencia: '22-850', marcaBateria: 'DUNCAN', linea: 'LIBERTY', grupo: '22', amperaje: '55Ah', cca: 850, rc: 90, garantiaMeses: 18,
    precioCosto: 245000, precioVenta: 342000, stockActual: 7, rotacionMensual: 5, imagen: 'https://via.placeholder.com/300x200.png?text=DUNCAN',
    aplicaciones: [{ marcaVehiculo: 'Mazda', modelos: ['Mazda 2', 'Allegro'] }, { marcaVehiculo: 'Toyota', modelos: ['Corolla'] }]
  },
  {
    id: 'dun-24-950-l', referencia: '24-950', marcaBateria: 'DUNCAN', linea: 'LIBERTY', grupo: '24', amperaje: '70Ah', cca: 950, rc: 110, garantiaMeses: 18,
    precioCosto: 280000, precioVenta: 385000, stockActual: 4, rotacionMensual: 2, imagen: 'https://via.placeholder.com/300x200.png?text=DUNCAN',
    aplicaciones: [{ marcaVehiculo: 'Toyota', modelos: ['Hilux (Gasolina)', 'Fortuner'] }]
  },

  // --- GRUPO COEXITO (EVOLUTION Y PROFESIONAL) ---
  {
    id: 'coe-42-650-e', referencia: '42I-650', marcaBateria: 'COEXITO', linea: 'EVOLUTION', grupo: '42', amperaje: '65Ah', cca: 650, rc: 100, garantiaMeses: 15,
    precioCosto: 215000, precioVenta: 295000, stockActual: 12, rotacionMensual: 9, imagen: 'https://via.placeholder.com/300x200.png?text=COEXITO',
    aplicaciones: [{ marcaVehiculo: 'Renault', modelos: ['Stepway', 'Duster'] }, { marcaVehiculo: 'Chevrolet', modelos: ['Sail'] }]
  },
  {
    id: 'coe-31t-1100-p', referencia: '31T-1100', marcaBateria: 'COEXITO', linea: 'PROFESIONAL', grupo: '31', amperaje: '100Ah', cca: 1100, rc: 190, garantiaMeses: 12,
    precioCosto: 450000, precioVenta: 595000, stockActual: 4, rotacionMensual: 2, imagen: 'https://via.placeholder.com/300x200.png?text=COEXITO',
    aplicaciones: [{ marcaVehiculo: 'Camiones', modelos: ['NKR', 'NHR', 'Turbo'] }, { marcaVehiculo: 'Tractores', modelos: ['Massey Ferguson'] }]
  },

  // --- GRUPO BOSCH (START-STOP AGM) ---
  {
    id: 'bos-ln3-800-agm', referencia: 'LN3-800', marcaBateria: 'BOSCH', linea: 'S5 AGM', grupo: 'LN3 (DIN70)', amperaje: '70Ah', cca: 800, rc: 120, garantiaMeses: 18,
    precioCosto: 710000, precioVenta: 895000, stockActual: 2, rotacionMensual: 1, imagen: 'https://via.placeholder.com/300x200.png?text=BOSCH',
    aplicaciones: [{ marcaVehiculo: 'Mercedes', modelos: ['Clase C'] }, { marcaVehiculo: 'BMW', modelos: ['Serie 3'] }, { marcaVehiculo: 'Audi', modelos: ['A4', 'Q5'] }]
  }
];
