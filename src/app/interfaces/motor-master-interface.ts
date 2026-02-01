export interface MotorInterface {
  id:                   string;
  codigo:               string;
  valvulas:             string;
  fabricante:           string;
  presion_psi:          number;
  nombre_comercial:     string;
  cilindrada_cc:        number;
  tecnologia_inyeccion: string;
  orden_encendido:      string;
  relacion_compresion:  string;
  tipo_distribucion:    'CORREA' | 'CADENA';
  es_interferencia:     boolean;
  aceite_capacidad_lts: number;
  aceite_viscosidad:    string;
  filtro_aceite_oem:    string;
  filtro_aire_oem:      string;
  filtro_gasolina_oem:  string;
  torque_culata_lbft:   number;
  brecha_bujia_pulg:    number;

  alimentacion: {
    sistema_nombre:     'SISTEMA DE ALIMENTACION';
    sistema_repuestos:  'INYECTOR | BOMBA_GASOLINA | FILTRO_GASOLINA | REGULADOR | CUERPO_ACEL | IAC | TPS | RIEL | OTRO';
    sistema_imagen:     string;
    repuesto_tipo:      string;
    repuesto_oem:       string;
    repuesto_durabilidad: string;
    numero_parte:       string;
    repuesto_imagen:    string;
    en_existencia:      boolean;
  }[];

  distribucion: {
    sistema_nombre:     'SISTEMA DE DISTRIBUCION';
    sistema_repuestos:  'CORREA_DENTADA | CADENA_TIEMPO | TENSOR | POLEA_GUIA | PINON_CIGUENAL | PINON_LEVAS | OTRO';
    sistema_imagen:     string;
    repuesto_tipo:      string;
    repuesto_oem:       string;
    repuesto_durabilidad: string;
    numero_parte:       string;
    repuesto_imagen:    string;
    en_existencia:      boolean;
  }[];

  encendido: {
    sistema_nombre:     'SISTEMA DE ENCENDIDO';
    sistema_repuestos:  'BUJIA | CABLE_ALTA | BOBINA | MODULO_ENCENDIDO | DISTRIBUIDOR | OTRO';
    sistema_imagen:     string;
    repuesto_tipo:      string;
    repuesto_oem:       string;
    repuesto_durabilidad: string;
    numero_parte:       string;
    repuesto_imagen:    string;
    en_existencia:      boolean;
  }[];

  enfriamiento: {
    sistema_nombre:     'SISTEMA DE ENFRIAMIENTO';
    sistema_repuestos:  'BOMBA_AGUA | TERMOSTATO | RADIADOR | MANGUERA | MOTOVENTILADOR | PERA_TEMPERATURA | OTRO';
    sistema_imagen:     string;
    repuesto_tipo:      string;
    repuesto_oem:       string;
    repuesto_durabilidad: string;
    numero_parte:       string;
    repuesto_imagen:    string;
    en_existencia:      boolean;
  }[];

  lubricacion: {
    sistema_nombre:     'SISTEMA DE LUBRICACION';
    sistema_repuestos:  'BOMBA_ACEITE | FILTRO_ACEITE | PERA_ACEITE | ENFRIADOR_ACEITE | CARTER | OTRO';
    sistema_imagen:     string;
    repuesto_tipo:      string;
    repuesto_oem:       string;
    repuesto_durabilidad: string;
    numero_parte:       string;
    repuesto_imagen:    string;
    en_existencia:      boolean;
  }[];
}


// Fin del componente o servicio