import { MotorInterface } from "../../interfaces/productos/motor-master-interface";



export const MOTORES_TECNICOS_DATA_EXTENDIDO: MotorInterface[] = [
  {
    id: 'ENG-HYU-ALPHA-01',
    codigo: 'G4EK / G4EB',
    valvulas: 'SOHC 12 Válvulas',
    fabricante: 'Hyundai Motor Company',
    presion_psi: 160,
    nombre_comercial: 'Hyundai Alpha II 1.5L',
    cilindrada_cc: 1495,
    tecnologia_inyeccion: 'MPI (Inyección Multipunto)',
    orden_encendido: '1-3-4-2',
    relacion_compresion: '10.0:1',
    tipo_distribucion: 'CORREA',
    es_interferencia: true,
    aceite_capacidad_lts: 3.3,
    aceite_viscosidad: '10W-30',
    filtro_aceite_oem: '26300-35503',
    filtro_aire_oem: '28113-22600',
    filtro_gasolina_oem: '31112-25000',
    torque_culata_lbft: 55,
    brecha_bujia_pulg: 0.044,
    
    // DATOS EXTENDIDOS
    peso_kg: 98,
    potencia_hp: 103,
    torque_max_nm: 137,
    rpm_potencia_max: 5800,
    rpm_torque_max: 4500,
    intervalo_servicio_km: 10000,
    vida_util_esperada_km: 300000,
    
    notas_taller: [
      '⚠️ BOMBA AGUA: Verificar si la polea es lisa y tiene 4 agujeros. No confundir con la del motor 1.6 DOHC.',
      'CORREA: Se recomienda cambiar el retenedor del cigüeñal y de levas con cada cambio de correa (se tuestan).',
      'RELENTÍ: Si oscila, limpiar la válvula IAC; suele llenarse de hollín excesivo en taxis.',
      'TENSADO CORREA: Usar método de deflexión. 10mm de hundimiento con 10kg de presión a la mitad del tramo más largo.',
      'SINCRONIZACIÓN: Marca en polea cigüeñal debe alinearse con marca 0° en tapa delantera.'
    ],
    
    fallas_comunes: [
      {
        sintoma: 'Motor se apaga en desaceleración o en ralentí inestable',
        causa_probable: 'Válvula IAC obstruida con carbón',
        solucion: 'Limpiar válvula IAC con limpiador de carburador. Si persiste, reemplazar.',
        nivel_dificultad: 'FACIL'
      },
      {
        sintoma: 'Pérdida de aceite por parte delantera',
        causa_probable: 'Retén de cigüeñal cristalizado por calor de correa',
        solucion: 'Cambiar retén delantero de cigüeñal. Aprovechar cambio de correa de distribución.',
        nivel_dificultad: 'MEDIO'
      },
      {
        sintoma: 'Consumo excesivo de aceite (más de 1L/1000km)',
        causa_probable: 'Anillos pegados o guías de válvula gastadas',
        solucion: 'Verificar compresión. Si está baja, requiere rectificación de motor.',
        nivel_dificultad: 'DIFICIL'
      },
      {
        sintoma: 'Ruido de cascabeleo al acelerar',
        causa_probable: 'Sensor de detonación defectuoso o combustible de bajo octanaje',
        solucion: 'Verificar sensor knock. Usar gasolina extra (87+ octanos). Limpiar cámara de combustión.',
        nivel_dificultad: 'MEDIO'
      }
    ],
    
    codigos_dtc_frecuentes: [
      {
        codigo: 'P0171',
        descripcion: 'Sistema muy pobre (Banco 1)',
        diagnostico_rapido: 'Verificar: 1) Entrada de aire falsa en múltiple admisión, 2) Sensor MAF sucio, 3) Bomba gasolina débil, 4) Inyectores obstruidos'
      },
      {
        codigo: 'P0300',
        descripcion: 'Falla de encendido aleatoria múltiples cilindros',
        diagnostico_rapido: 'Revisar: 1) Cables de bujía agrietados, 2) Bobina de encendido, 3) Bujías quemadas, 4) Compresión baja'
      },
      {
        codigo: 'P0505',
        descripcion: 'Control de ralentí fuera de rango',
        diagnostico_rapido: 'Limpiar o reemplazar válvula IAC. Verificar fugas de vacío en mangueras de admisión.'
      }
    ],
    
    manuales: [
      {
        tipo: 'TALLER',
        idioma: 'ESPAÑOL',
        url: 'https://automotix.net/manuales/hyundai-accent-service-manual.pdf',
        descripcion: 'Manual de Taller Hyundai Accent/Getz 1.5L (2000-2011) - Incluye procedimientos de reparación motor G4EK'
      },
      {
        tipo: 'USUARIO',
        idioma: 'ESPAÑOL',
        url: 'https://www.hyundai.com/content/dam/hyundai/co/es/data/owner-manual/accent-2010-manual.pdf',
        descripcion: 'Manual del Propietario Hyundai Accent 2010 - Especificaciones y mantenimiento básico'
      },
      {
        tipo: 'ELECTRICO',
        idioma: 'INGLÉS',
        url: 'https://workshop-manuals.com/hyundai/accent/g4ek-engine-wiring-diagram.pdf',
        descripcion: 'Diagramas eléctricos motor G4EK - Sistema de inyección y encendido'
      }
    ],
    
    alimentacion: [
      {
        sistema_nombre: 'SISTEMA DE ALIMENTACION',
        sistema_repuestos: 'INYECTOR',
        sistema_imagen: 'assets/img/systems/fuel_system_alpha.png',
        repuesto_tipo: 'Inyector de Combustible (Verde/Negro)',
        repuesto_oem: '35310-22600',
        repuesto_durabilidad: '100,000 km',
        numero_parte: 'INY-HYU-001',
        repuesto_imagen: 'assets/img/parts/inyector_g4ek.png',
        en_existencia: true
      },
      {
        sistema_nombre: 'SISTEMA DE ALIMENTACION',
        sistema_repuestos: 'BOMBA_GASOLINA',
        sistema_imagen: 'assets/img/systems/fuel_system_alpha.png',
        repuesto_tipo: 'Pila Bomba Gasolina (Universal Hyundai)',
        repuesto_oem: '31111-25000',
        repuesto_durabilidad: '80,000 km',
        numero_parte: 'BOM-GAS-HYU-001',
        repuesto_imagen: 'assets/img/parts/pila_gasolina_hyundai.png',
        en_existencia: true
      },
      {
        sistema_nombre: 'SISTEMA DE ALIMENTACION',
        sistema_repuestos: 'IAC',
        sistema_imagen: 'assets/img/systems/fuel_system_alpha.png',
        repuesto_tipo: 'Válvula IAC (Control Marcha Mínima)',
        repuesto_oem: '35150-22600',
        repuesto_durabilidad: '60,000 km',
        numero_parte: 'IAC-HYU-001',
        repuesto_imagen: 'assets/img/parts/iac_g4ek.png',
        en_existencia: true
      }
    ],
    
    distribucion: [
      {
        sistema_nombre: 'SISTEMA DE DISTRIBUCION',
        sistema_repuestos: 'CORREA_DENTADA',
        sistema_imagen: 'assets/img/systems/timing_system_alpha.png',
        repuesto_tipo: 'Correa de Tiempo (92 Dientes)',
        repuesto_oem: '24312-22613',
        repuesto_durabilidad: '60,000 km',
        numero_parte: 'COR-TIE-HYU-001',
        repuesto_imagen: 'assets/img/parts/correa_92d.png',
        en_existencia: true
      },
      {
        sistema_nombre: 'SISTEMA DE DISTRIBUCION',
        sistema_repuestos: 'TENSOR',
        sistema_imagen: 'assets/img/systems/timing_system_alpha.png',
        repuesto_tipo: 'Tensor Correa de Tiempo',
        repuesto_oem: '24410-26000',
        repuesto_durabilidad: '60,000 km',
        numero_parte: 'TEN-COR-HYU-001',
        repuesto_imagen: 'assets/img/parts/tensor_alpha.png',
        en_existencia: true
      }
    ],
    
    encendido: [
      {
        sistema_nombre: 'SISTEMA DE ENCENDIDO',
        sistema_repuestos: 'BUJIA',
        sistema_imagen: 'assets/img/systems/ignition_system_alpha.png',
        repuesto_tipo: 'Bujía Resistiva (NGK BKR5ES-11)',
        repuesto_oem: '18814-11051',
        repuesto_durabilidad: '30,000 km',
        numero_parte: 'BUJ-HYU-001',
        repuesto_imagen: 'assets/img/parts/bujia_ngk.png',
        en_existencia: true
      },
      {
        sistema_nombre: 'SISTEMA DE ENCENDIDO',
        sistema_repuestos: 'CABLE_ALTA',
        sistema_imagen: 'assets/img/systems/ignition_system_alpha.png',
        repuesto_tipo: 'Juego Cables de Alta (Silicón 7mm)',
        repuesto_oem: '27501-22B00',
        repuesto_durabilidad: '50,000 km',
        numero_parte: 'CAB-ALT-HYU-001',
        repuesto_imagen: 'assets/img/parts/cables_alta_accent.png',
        en_existencia: true
      },
      {
        sistema_nombre: 'SISTEMA DE ENCENDIDO',
        sistema_repuestos: 'BOBINA',
        sistema_imagen: 'assets/img/systems/ignition_system_alpha.png',
        repuesto_tipo: 'Bobina de Encendido (Paquete)',
        repuesto_oem: '27301-22600',
        repuesto_durabilidad: '100,000 km',
        numero_parte: 'BOB-ENC-HYU-001',
        repuesto_imagen: 'assets/img/parts/bobina_g4ek.png',
        en_existencia: false
      }
    ],
    
    enfriamiento: [
      {
        sistema_nombre: 'SISTEMA DE ENFRIAMIENTO',
        sistema_repuestos: 'BOMBA_AGUA',
        sistema_imagen: 'assets/img/systems/cooling_system_alpha.png',
        repuesto_tipo: 'Bomba de Agua (4 Huecos - Polea Lisa)',
        repuesto_oem: '25100-22650',
        repuesto_durabilidad: '80,000 km',
        numero_parte: 'BOM-AGU-HYU-001',
        repuesto_imagen: 'assets/img/parts/bomba_agua_alpha.png',
        en_existencia: true
      },
      {
        sistema_nombre: 'SISTEMA DE ENFRIAMIENTO',
        sistema_repuestos: 'TERMOSTATO',
        sistema_imagen: 'assets/img/systems/cooling_system_alpha.png',
        repuesto_tipo: 'Termostato 82°C',
        repuesto_oem: '25500-23001',
        repuesto_durabilidad: '50,000 km',
        numero_parte: 'TER-HYU-001',
        repuesto_imagen: 'assets/img/parts/termostato_82.png',
        en_existencia: true
      }
    ],
    
    lubricacion: [
      {
        sistema_nombre: 'SISTEMA DE LUBRICACION',
        sistema_repuestos: 'FILTRO_ACEITE',
        sistema_imagen: 'assets/img/systems/lube_system_alpha.png',
        repuesto_tipo: 'Filtro de Aceite (Rosca M20x1.5)',
        repuesto_oem: '26300-35503',
        repuesto_durabilidad: '5,000 km',
        numero_parte: 'FIL-ACE-HYU-001',
        repuesto_imagen: 'assets/img/parts/filtro_aceite_azul.png',
        en_existencia: true
      },
      {
        sistema_nombre: 'SISTEMA DE LUBRICACION',
        sistema_repuestos: 'PERA_ACEITE',
        sistema_imagen: 'assets/img/systems/lube_system_alpha.png',
        repuesto_tipo: 'Sensor Presión de Aceite (Pera)',
        repuesto_oem: '94750-21030',
        repuesto_durabilidad: '100,000 km',
        numero_parte: 'SEN-PRE-HYU-001',
        repuesto_imagen: 'assets/img/parts/pera_aceite.png',
        en_existencia: true
      }
    ]
  },

  // Motor Toyota 2ZR-FXE (Híbrido) - EJEMPLO EXTENDIDO
  {
    id: 'ENG-TOY-2ZR-FXE-01',
    codigo: '2ZR-FXE',
    valvulas: 'DOHC 16 Válvulas VVT-i',
    fabricante: 'Toyota Motor Corporation',
    presion_psi: 125,
    nombre_comercial: 'Hybrid Synergy Drive 1.8L',
    cilindrada_cc: 1798,
    tecnologia_inyeccion: 'SFI (Inyección Secuencial Multipunto)',
    orden_encendido: '1-3-4-2',
    relacion_compresion: '13.0:1 (Ciclo Atkinson)',
    tipo_distribucion: 'CADENA',
    es_interferencia: true,
    aceite_capacidad_lts: 4.2,
    aceite_viscosidad: '0W-16 / 0W-20 (Crítico para Híbridos)',
    filtro_aceite_oem: '90915-YZZN1',
    filtro_aire_oem: '17801-21060',
    filtro_gasolina_oem: '77024-12050 (Filtro Tanque)',
    torque_culata_lbft: 22,
    brecha_bujia_pulg: 0.044,
    
    // DATOS EXTENDIDOS
    peso_kg: 101,
    potencia_hp: 98, // Solo motor combustión
    torque_max_nm: 142,
    rpm_potencia_max: 5200,
    rpm_torque_max: 4000,
    intervalo_servicio_km: 16000,
    vida_util_esperada_km: 400000,
    
    notas_taller: [
      '⚠️ BOMBA AGUA: Es 100% ELÉCTRICA. No intentar instalar una mecánica ni girarla manualmente.',
      'REFRIGERANTE: Tiene dos depósitos (Motor e Inversor). Usar refrigerante Toyota Super Long Life (Rosado).',
      'ACEITE: Usar 0W-16 o 0W-20. Aceites más viscosos activan el Check Engine por el sistema VVT-i.',
      '⚡ ALTA TENSIÓN: Esperar 10 minutos después de apagar antes de trabajar. Cable naranja = 201.6V DC',
      'BATERÍA HÍBRIDA: Nunca intentar abrir o reparar. Solo reemplazo por personal certificado.',
      'MODO DE SERVICIO: Activar modo mantenimiento antes de elevar el vehículo (mantener botón POWER 2 seg + PARK).'
    ],
    
    fallas_comunes: [
      {
        sintoma: 'Check Engine con código P0A93 - Inversor refrigerante bajo',
        causa_probable: 'Fuga en sistema de refrigeración del inversor o nivel bajo',
        solucion: 'Verificar nivel en depósito del inversor (rosado). Buscar fugas en mangueras. Rellenar con refrigerante Toyota Super Long Life.',
        nivel_dificultad: 'MEDIO'
      },
      {
        sintoma: 'Triángulo rojo con señal de admiración - Falla híbrida',
        causa_probable: 'Celda de batería híbrida débil o módulo BMU defectuoso',
        solucion: 'Diagnosticar con Techstream. Si es celda débil, considerar reacondicionamiento de pack o reemplazo.',
        nivel_dificultad: 'DIFICIL'
      },
      {
        sintoma: 'Bomba agua eléctrica no arranca o hace ruido',
        causa_probable: 'Impulsor atascado o motor eléctrico quemado',
        solucion: 'Verificar alimentación eléctrica (12V). Si hay voltaje pero no gira, reemplazar bomba completa.',
        nivel_dificultad: 'MEDIO'
      },
      {
        sintoma: 'Alto consumo de aceite (500ml cada 5000km)',
        causa_probable: 'Anillos de pistón débiles o válvula PCV obstruida',
        solucion: 'Normal según Toyota hasta 1L/1600km. Verificar PCV. Si excede, considerar tratamiento de anillos o rectificación.',
        nivel_dificultad: 'DIFICIL'
      }
    ],
    
    codigos_dtc_frecuentes: [
      {
        codigo: 'P0A93',
        descripcion: 'Inversor refrigerante temperatura alta',
        diagnostico_rapido: 'Verificar nivel refrigerante inversor (depósito pequeño rosado). Revisar bomba eléctrica inversor funciona.'
      },
      {
        codigo: 'P3000',
        descripcion: 'Batería híbrida deteriorada',
        diagnostico_rapido: 'Escanear con Techstream para ver voltaje individual de celdas. Diferencia >1V entre celdas indica necesidad de reacondicionamiento.'
      },
      {
        codigo: 'P0A0F',
        descripcion: 'Sistema de arranque de motor - falla híbrida',
        diagnostico_rapido: 'Verificar batería 12V (debe estar >12.4V). Revisar conexiones alta tensión. Problema común en batería auxiliar débil.'
      },
      {
        codigo: 'P0420',
        descripcion: 'Catalizador eficiencia bajo umbral',
        diagnostico_rapido: 'Común en híbridos por operación fría. Verificar sensores O2. Si persiste después de 3 ciclos de conducción, catalizador puede estar contaminado.'
      }
    ],
    
    manuales: [
      {
        tipo: 'TALLER',
        idioma: 'ESPAÑOL',
        url: 'https://workshop-manuals.com/toyota/prius/2016-2018-service-repair-manual.pdf',
        descripcion: 'Manual de Taller Toyota Prius 2016-2018 - Motor 2ZR-FXE - Incluye procedimientos sistema híbrido'
      },
      {
        tipo: 'TALLER',
        idioma: 'INGLÉS',
        url: 'https://techinfo.toyota.com/techInfoPortal/staticcontent/en/techinfo/html/prelogin/docs/2zrfxe_rm.pdf',
        descripcion: 'Toyota 2ZR-FXE Engine Repair Manual - Documentación técnica oficial'
      },
      {
        tipo: 'ELECTRICO',
        idioma: 'INGLÉS',
        url: 'https://techinfo.toyota.com/techInfoPortal/staticcontent/en/techinfo/html/prelogin/docs/hybrid_system_wiring.pdf',
        descripcion: 'Diagramas eléctricos sistema híbrido Toyota - HSD (Hybrid Synergy Drive)'
      },
      {
        tipo: 'USUARIO',
        idioma: 'ESPAÑOL',
        url: 'https://www.toyota.com/t3Portal/document/om-s/OM47A68S/pdf/OM47A68S_SP.pdf',
        descripcion: 'Manual del Propietario Toyota Prius 2016 - Mantenimiento y especificaciones'
      },
      {
        tipo: 'DIAGNOSTICO',
        idioma: 'INGLÉS',
        url: 'https://www.toyota-tech.eu/Downloads/Hybrid_DTC_Guide.pdf',
        descripcion: 'Guía de códigos DTC específicos para vehículos híbridos Toyota'
      }
    ],
    
    alimentacion: [
      {
        sistema_nombre: 'SISTEMA DE ALIMENTACION',
        sistema_repuestos: 'INYECTOR',
        sistema_imagen: 'assets/img/systems/fuel_system_2zrfxe.png',
        repuesto_tipo: 'Inyector Denso (12 Orificios)',
        repuesto_oem: '23250-37050',
        repuesto_durabilidad: '200,000 km',
        numero_parte: 'INY-TOY-HYB-001',
        repuesto_imagen: 'assets/img/parts/inyector_hybrid.png',
        en_existencia: true
      },
      {
        sistema_nombre: 'SISTEMA DE ALIMENTACION',
        sistema_repuestos: 'BOMBA_GASOLINA',
        sistema_imagen: 'assets/img/systems/fuel_system_2zrfxe.png',
        repuesto_tipo: 'Pila Bomba Gasolina (Baja Presión)',
        repuesto_oem: '23220-37050',
        repuesto_durabilidad: '150,000 km',
        numero_parte: 'BOM-GAS-TOY-001',
        repuesto_imagen: 'assets/img/parts/pila_gasolina_toyota.png',
        en_existencia: true
      },
      {
        sistema_nombre: 'SISTEMA DE ALIMENTACION',
        sistema_repuestos: 'CUERPO_ACEL',
        sistema_imagen: 'assets/img/systems/fuel_system_2zrfxe.png',
        repuesto_tipo: 'Cuerpo Aceleración Electrónico (ETCS-i)',
        repuesto_oem: '22030-37050',
        repuesto_durabilidad: '250,000 km',
        numero_parte: 'CUE-ACE-TOY-001',
        repuesto_imagen: 'assets/img/parts/cuerpo_acel_hybrid.png',
        en_existencia: true
      }
    ],
    
    distribucion: [
      {
        sistema_nombre: 'SISTEMA DE DISTRIBUCION',
        sistema_repuestos: 'CADENA_TIEMPO',
        sistema_imagen: 'assets/img/systems/timing_system_2zrfxe.png',
        repuesto_tipo: 'Cadena de Distribución',
        repuesto_oem: '13506-37010',
        repuesto_durabilidad: '300,000 km',
        numero_parte: 'CAD-TIE-TOY-001',
        repuesto_imagen: 'assets/img/parts/cadena_2zr.png',
        en_existencia: true
      },
      {
        sistema_nombre: 'SISTEMA DE DISTRIBUCION',
        sistema_repuestos: 'TENSOR',
        sistema_imagen: 'assets/img/systems/timing_system_2zrfxe.png',
        repuesto_tipo: 'Tensor Hidráulico de Cadena',
        repuesto_oem: '13540-37010',
        repuesto_durabilidad: '200,000 km',
        numero_parte: 'TEN-CAD-TOY-001',
        repuesto_imagen: 'assets/img/parts/tensor_2zr.png',
        en_existencia: true
      }
    ],
    
    encendido: [
      {
        sistema_nombre: 'SISTEMA DE ENCENDIDO',
        sistema_repuestos: 'BUJIA',
        sistema_imagen: 'assets/img/systems/ignition_system_2zrfxe.png',
        repuesto_tipo: 'Bujía Denso Iridium SC20HR11',
        repuesto_oem: '90919-01253',
        repuesto_durabilidad: '100,000 km',
        numero_parte: 'BUJ-TOY-HYB-001',
        repuesto_imagen: 'assets/img/parts/bujia_denso_iridium.png',
        en_existencia: true
      },
      {
        sistema_nombre: 'SISTEMA DE ENCENDIDO',
        sistema_repuestos: 'BOBINA',
        sistema_imagen: 'assets/img/systems/ignition_system_2zrfxe.png',
        repuesto_tipo: 'Bobina Encendido (Diamond/Denso)',
        repuesto_oem: '90919-02258',
        repuesto_durabilidad: '150,000 km',
        numero_parte: 'BOB-ENC-TOY-001',
        repuesto_imagen: 'assets/img/parts/bobina_toyota_corolla.png',
        en_existencia: true
      }
    ],
    
    enfriamiento: [
      {
        sistema_nombre: 'SISTEMA DE ENFRIAMIENTO',
        sistema_repuestos: 'BOMBA_AGUA',
        sistema_imagen: 'assets/img/systems/cooling_system_2zrfxe.png',
        repuesto_tipo: 'Bomba Agua Motor ELÉCTRICA (Inverter)',
        repuesto_oem: '161A0-29015',
        repuesto_durabilidad: '120,000 km',
        numero_parte: 'BOM-AGU-TOY-ELEC',
        repuesto_imagen: 'assets/img/parts/bomba_agua_electrica_aisin.png',
        en_existencia: true
      },
      {
        sistema_nombre: 'SISTEMA DE ENFRIAMIENTO',
        sistema_repuestos: 'TERMOSTATO',
        sistema_imagen: 'assets/img/systems/cooling_system_2zrfxe.png',
        repuesto_tipo: 'Termostato 82°C con Carcasa',
        repuesto_oem: '16031-37010',
        repuesto_durabilidad: '100,000 km',
        numero_parte: 'TER-TOY-HYB-001',
        repuesto_imagen: 'assets/img/parts/termostato_2zrfxe.png',
        en_existencia: true
      }
    ],
    
    lubricacion: [
      {
        sistema_nombre: 'SISTEMA DE LUBRICACION',
        sistema_repuestos: 'FILTRO_ACEITE',
        sistema_imagen: 'assets/img/systems/lube_system_2zrfxe.png',
        repuesto_tipo: 'Filtro Aceite Blindado (Spin-on)',
        repuesto_oem: '90915-YZZN1',
        repuesto_durabilidad: '10,000 km',
        numero_parte: 'FIL-ACE-TOY-N1',
        repuesto_imagen: 'assets/img/parts/filtro_aceite_toyota.png',
        en_existencia: true
      }
    ]
  }

  // ... (continuar con el resto de motores siguiendo el mismo patrón)
];
