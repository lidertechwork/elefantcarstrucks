export interface MotorInterface {
  // ========== IDENTIFICACIÓN ==========
  id: string;
  codigo: string;
  nombre_comercial: string;
  fabricante: string;

  // ========== ESPECIFICACIONES TÉCNICAS ==========
  cilindrada_cc: number;
  valvulas: string;
  tecnologia_inyeccion: string;
  orden_encendido: string;
  relacion_compresion: string;
  tipo_distribucion: 'CORREA' | 'CADENA';
  es_interferencia: boolean;
  presion_psi: number;

  // ========== RENDIMIENTO (Opcionales) ==========
  peso_kg?: number;
  potencia_hp?: number;
  torque_max_nm?: number;
  rpm_potencia_max?: number;
  rpm_torque_max?: number;

  // ========== LUBRICACIÓN ==========
  aceite_capacidad_lts: number;
  aceite_viscosidad: string;

  // ========== FILTROS Y MANTENIMIENTO ==========
  filtro_aceite_oem: string;
  filtro_aire_oem: string;
  filtro_gasolina_oem: string;
  intervalo_servicio_km: number;
  vida_util_esperada_km: number;

  // ========== TORQUES Y AJUSTES ==========
  torque_culata_lbft: number;
  brecha_bujia_pulg: number;

  // ========== NOTAS DE TALLER ==========
  notas_taller: string[];

  // ========== FALLAS COMUNES (Opcionales) ==========
  fallas_comunes?: {
    sintoma: string;
    causa_probable: string;
    solucion: string;
    nivel_dificultad: 'FACIL' | 'MEDIO' | 'DIFICIL';
  }[];

  // ========== MANUALES TÉCNICOS (Opcionales) ==========
  manuales?: {
    tipo: 'TALLER' | 'USUARIO' | 'ELECTRICO' | 'DIAGNOSTICO';
    idioma: 'ESPAÑOL' | 'INGLÉS' | 'PORTUGUES' | 'FRANCES';
    url: string;
    descripcion: string;
  }[];

  // ========== CÓDIGOS DTC (Opcionales) ==========
  codigos_dtc_frecuentes?: {
    codigo: string;
    descripcion: string;
    diagnostico_rapido: string;
  }[];

  // ========== SISTEMAS DEL MOTOR ==========
  alimentacion: {
    sistema_nombre: 'SISTEMA DE ALIMENTACION';
    sistema_repuestos: 'INYECTOR' | 'BOMBA_GASOLINA' | 'FILTRO_GASOLINA' | 'REGULADOR' | 'CUERPO_ACEL' | 'IAC' | 'TPS' | 'RIEL' | 'OTRO';
    sistema_imagen: string;
    repuesto_tipo: string;
    repuesto_oem: string;
    repuesto_durabilidad: string;
    numero_parte: string;
    repuesto_imagen: string;
    en_existencia: boolean;
  }[];

  distribucion: {
    sistema_nombre: 'SISTEMA DE DISTRIBUCION';
    sistema_repuestos: 'CORREA_DENTADA' | 'CADENA_TIEMPO' | 'TENSOR' | 'POLEA_GUIA' | 'PINON_CIGUENAL' | 'PINON_LEVAS' | 'OTRO';
    sistema_imagen: string;
    repuesto_tipo: string;
    repuesto_oem: string;
    repuesto_durabilidad: string;
    numero_parte: string;
    repuesto_imagen: string;
    en_existencia: boolean;
  }[];

  encendido: {
    sistema_nombre: 'SISTEMA DE ENCENDIDO';
    sistema_repuestos: 'BUJIA' | 'CABLE_ALTA' | 'BOBINA' | 'MODULO_ENCENDIDO' | 'DISTRIBUIDOR' | 'OTRO';
    sistema_imagen: string;
    repuesto_tipo: string;
    repuesto_oem: string;
    repuesto_durabilidad: string;
    numero_parte: string;
    repuesto_imagen: string;
    en_existencia: boolean;
  }[];

  enfriamiento: {
    sistema_nombre: 'SISTEMA DE ENFRIAMIENTO';
    sistema_repuestos: 'BOMBA_AGUA' | 'TERMOSTATO' | 'RADIADOR' | 'MANGUERA' | 'MOTOVENTILADOR' | 'PERA_TEMPERATURA' | 'OTRO';
    sistema_imagen: string;
    repuesto_tipo: string;
    repuesto_oem: string;
    repuesto_durabilidad: string;
    numero_parte: string;
    repuesto_imagen: string;
    en_existencia: boolean;
  }[];

  lubricacion: {
    sistema_nombre: 'SISTEMA DE LUBRICACION';
    sistema_repuestos: 'BOMBA_ACEITE' | 'FILTRO_ACEITE' | 'PERA_ACEITE' | 'ENFRIADOR_ACEITE' | 'CARTER' | 'OTRO';
    sistema_imagen: string;
    repuesto_tipo: string;
    repuesto_oem: string;
    repuesto_durabilidad: string;
    numero_parte: string;
    repuesto_imagen: string;
    en_existencia: boolean;
  }[];
}
