/**
 * CONFIGURACIÓN DE SEGURIDAD Y COMUNICACIÓN (CORS)
 * Permite que Angular interactúe con el Worker sin restricciones de origen.
 */
const corsHeaders = {
  'Access-Control-Allow-Origin':  '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

/**
 * LÓGICA DE EXTRACCIÓN Y CONVERSIÓN JSON (PARSING)
 * Transforma el buffer binario en datos estructurados listos para el componente.
 */
async function extraerDatosJsonL10(buffer, nombreArchivo) {
  const decoder      = new TextDecoder('utf-8');
  const texto        = decoder.decode(buffer); // Leemos el contenido completo para el JSON
  const lineas       = texto.split('\n');
  const productos    = [];

  // 1. Identificación de Marca y Metadatos
  const nombreMayus  = nombreArchivo.toUpperCase();
  const marca        = nombreMayus.includes('ISUZU')   ? 'ISUZU'   :
                       nombreMayus.includes('GM')      ? 'GM'      :
                       nombreMayus.includes('VALEO')   ? 'VALEO'   :
                       nombreMayus.includes('MOBIS')   ? 'MOBIS'   : 'OTRAS';

  // 2. Extracción de Productos (Lógica de conversión PDF a JSON)
  // Buscamos líneas que contengan estructura de precio ($)
  for (const linea of lineas) {
    if (linea.includes('$') && linea.length > 15) {
      // Limpieza básica de caracteres no deseados en la extracción
      const partes   = linea.trim().split(/\s{2,}/); // Separa por espacios múltiples
      if (partes.length >= 2) {
        productos.push({
          codigo:      partes[0].replace(/[^a-zA-Z0-9-]/g, ''),
          descripcion: partes[1],
          precio:      partes[partes.length - 1]
        });
      }
    }
  }

  return { marca, productos, total: productos.length };
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

    try {
      const tiempoInicio = Date.now();
      const url          = new URL(request.url);
      const ruta         = url.pathname;
      const metodo       = request.method;

      // --- MÉTODO POST: CARGA, EXTRACCIÓN Y GUARDADO ---
      if (metodo === 'POST' && ruta === '/upload') {
        const formData   = await request.formData();
        const archivo    = formData.get('file');

        if (!archivo) return new Response('Error: Sin archivo', { status: 400, headers: corsHeaders });

        const buffer     = await archivo.arrayBuffer();
        const data       = await extraerDatosJsonL10(buffer, archivo.name);
        
        const idUnico    = crypto.randomUUID();
        const nombreEnR2 = `repuestera/${data.marca}/${idUnico}_${archivo.name}`;

        // Persistencia en R2 (Búnker L10)
        await env.PDF_BUCKET.put(nombreEnR2, buffer, {
          httpMetadata:   { contentType: 'application/pdf' },
          customMetadata: { marca: data.marca, total: data.total.toString() }
        });

        // Respuesta enriquecida con el JSON real para la pantalla de Angular
        return new Response(JSON.stringify({
          success:         true,
          productos:       data.productos, // Estos datos van directo a la pantalla
          metadatos: {
            id:            idUnico,
            linea:         data.marca,
            total:         data.total,
            ruta_r2:       nombreEnR2,
            latencia_ms:   Date.now() - tiempoInicio
          }
        }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      }

      // --- MÉTODO GET: HISTORIAL DESDE R2 ---
      if (metodo === 'GET' && ruta === '/historial') {
        const listaR2    = await env.PDF_BUCKET.list();
        const historial  = listaR2.objects.map(obj => ({
          id:              obj.key.split('_')[0],
          nombreDocumento: obj.key.split('/').pop(),
          fecha:           obj.uploaded,
          tamaño:          obj.size,
          linea:           obj.customMetadata?.marca || 'Desconocido',
          registros:       obj.customMetadata?.total || '0'
        }));

        return new Response(JSON.stringify(historial), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
      }

      // --- MÉTODO DELETE: ELIMINACIÓN FÍSICA EN R2 ---
      if (metodo === 'DELETE' && ruta.startsWith('/eliminar/')) {
        const key        = url.searchParams.get('key'); // Recibe la ruta completa de R2
        if (!key) return new Response('Error: Key requerida', { status: 400, headers: corsHeaders });

        await env.PDF_BUCKET.delete(key);
        return new Response(JSON.stringify({ success: true }), { headers: corsHeaders });
      }

      return new Response('Ruta no encontrada', { status: 404, headers: corsHeaders });

    } catch (error) {
      return new Response(JSON.stringify({ error: error.message }), { status: 500, headers: corsHeaders });
    }
  }
};
// Fin del componente o servicio