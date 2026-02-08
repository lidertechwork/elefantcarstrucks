import { ModeloVehiculo } from '../../interfaces/modelo-vehiculo-interface';

export const MODELOS_POR_MARCA: { [key: string]: ModeloVehiculo[] } = {
  chevrolet: [
    { nombre: 'Onix', foto: 'https://www.chevrolet.com.ec/content/dam/chevrolet/south-america/ecuador/espanol/index/cars/2023-onix-turbo/colorizer/01-onix-rs-blanco.jpg?imwidth=960', ruta: 'onix' },
    { nombre: 'Tracker', foto: 'https://www.chevrolet.com.ec/content/dam/chevrolet/south-america/ecuador/espanol/index/suvs-and-vans/2025-tracker-turbo/colorizer/azul-norte.png?imwidth=960', ruta: 'tracker' },
    { nombre: 'Captiva', foto: 'https://www.chevrolet.com.ec/content/dam/chevrolet/south-america/ecuador/espanol/index/suvs-and-vans/2024-captiva/colorizer/blanco-galaxia.png?imwidth=960', ruta: 'captiva' },
    { nombre: 'Spark', foto: 'https://www.chevrolet.com.co/content/dam/chevrolet/south-america/colombia/espanol/index/cars/spark-life/colorizer/01-spark-life-gris-plata.jpg?imwidth=960', ruta: 'spark' },
    { nombre: 'Beat', foto: 'https://www.chevrolet.com.co/content/dam/chevrolet/south-america/colombia/espanol/index/cars/beat/colorizer/rojo-tinto.jpg?imwidth=960', ruta: 'beat' },
    { nombre: 'Sail', foto: 'https://www.chevrolet.com.co/content/dam/chevrolet/south-america/colombia/espanol/index/cars/sail/colorizer/01-sail-gris-galapago.jpg?imwidth=960', ruta: 'sail' },
  ],
  renault: [
    { nombre: 'Kwid', foto: 'https://www.renault.com.co/content/dam/Renault/CO/personal-cars/kwid/renault-kwid-carnival-rojo-fogo.png', ruta: 'kwid' },
    { nombre: 'Sandero', foto: 'https://www.renault.com.co/content/dam/Renault/CO/personal-cars/sandero/sandero-gris-cassiopee.png', ruta: 'sandero' },
    { nombre: 'Logan', foto: 'https://www.renault.com.co/content/dam/Renault/CO/personal-cars/logan/renault-logan-intens-at-gris-cassiopee.png', ruta: 'logan' },
    { nombre: 'Duster', foto: 'https://www.renault.com.co/content/dam/Renault/CO/personal-cars/duster/renault-duster-intens-4x2-cvt-gris-cassiopee.png', ruta: 'duster' },
  ],
  kia: [
    { nombre: 'Picanto', foto: 'https://www.kia.com.co/content/dam/kwcms/co/es/images/models/picanto-ja/Picanto-Vibrant-AT_Blanco-arena.png', ruta: 'picanto' },
    { nombre: 'Rio', foto: 'https://www.kia.com.co/content/dam/kwcms/co/es/images/models/rio-sedan/Rio-Emotion-MT_Blanco-claro.png', ruta: 'rio' },
    { nombre: 'Sportage', foto: 'https://www.kia.com.co/content/dam/kwcms/co/es/images/models/sportage/Sportage-Vibrant-AT_Azul-profundo.png', ruta: 'sportage' },
  ],
  mazda: [
    { nombre: 'Mazda 2', foto: 'https://www.mazda.com.co/content/uploads/2023/09/mazda-2-sedan-carbon-edition-rojo-diamante.png', ruta: 'mazda-2' },
    { nombre: 'Mazda 3', foto: 'https://www.mazda.com.co/content/uploads/2023/09/mazda-3-sedan-carbon-edition-rojo-diamante.png', ruta: 'mazda-3' },
    { nombre: 'CX-5', foto: 'https://www.mazda.com.co/content/uploads/2023/09/mazda-cx-5-carbon-edition-rojo-diamante.png', ruta: 'cx-5' },
    { nombre: 'CX-30', foto: 'https://www.mazda.com.co/content/uploads/2023/09/mazda-cx-30-carbon-edition-rojo-diamante.png', ruta: 'cx-30' },
  ],
  nissan: [
    { nombre: 'Versa', foto: 'https://www.nissan.com.co/content/dam/Nissan/co/vehicles/versa/VERSA_ROJO_SCARLET.png', ruta: 'versa' },
    { nombre: 'March', foto: 'https://www.nissan.com.co/content/dam/Nissan/co/vehicles/march/MARCH_PLATA.png', ruta: 'march' },
    { nombre: 'Kicks', foto: 'https://www.nissan.com.co/content/dam/Nissan/co/vehicles/kicks/KICKS_2_TONE_BLANCO_PERLA.png', ruta: 'kicks' },
    { nombre: 'Frontier', foto: 'https://www.nissan.com.co/content/dam/Nissan/co/vehicles/frontier/2-tone-frontier-rojo-chile.png', ruta: 'frontier' },
  ]
};
