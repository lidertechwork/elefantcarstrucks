// src/index.ts
import { AwsClient } from 'aws4fetch'; // ← Agrega esto al inicio del archivo
// ============================================
// INTERFACES
// ============================================




export interface PdfOriginalInterface {
    id: string;
    nombreDocumento: string;
    fechaSubida: Date;
    fechaPublicacion: string;
    tamaño: number;
    linea: string;
    total_productos: number;
    estado: 'procesado' | 'error';
    ruta_r2: string;
    usuario: string;
    url_descarga?: string;
    observaciones?: string;
    tiempo_procesamiento_ms?: number;
    errores?: string[];
  }
  
  export interface ProductoRepuesteraInterface {
    codigo: string;
    proveedor: 'REPUESTERA';
    formato: string;
    fuente: 'PDF';
    fecha_extraccion: Date;
    descripcion?: string;
    marca?: string;
    linea?: string;
    pagina?: number;
    tipo?: string;
    modelo?: string;
    precio?: number;
    precio_con_iva?: number;
    estado?: 'COMPLETO' | 'INCOMPLETO' | 'REVISION';
    observaciones?: string;
  }
  
  // ============================================
  // UTILS
  // ============================================
  function detectarFormatoPorNombre(fileName: string): string {
    const name = fileName.toLowerCase();
    if (name.includes('acdelco')) return 'ACDelco';
    if (name.includes('isuzu')) return 'Isuzu';
    if (name.includes('gm') || name.includes('chevrolet')) return 'GM';
    if (name.includes('mobis') || name.includes('hyundai')) return 'Mobis';
    if (name.includes('gabriel')) return 'Gabriel';
    if (name.includes('navcar')) return 'Navcar';
    if (name.includes('ker')) return 'Ker';
    if (name.includes('otras')) return 'OtrasMarcas';
    if (name.includes('valeo')) return 'Valeo';
    if (name.includes('total')) return 'Total';
    return 'Desconocido';
  }
  
  function extractFechaPublicacion(text: string): string {
    const now = new Date();
    const day = now.getDate().toString().padStart(2, '0');
    const month = now.toLocaleString('es', { month: 'short' }).replace('.', '');
    const year = now.getFullYear().toString().slice(-2);
    return `${day}-${month}-${year}`;
  }
  
  // ============================================
  // R2 SERVICE (corregido)
  // ============================================
  async function guardarPDF(
    bucket: R2Bucket,
    fileName: string,
    data: ArrayBuffer,
    contentType: string,
    metadata: Record<string, string>
  ): Promise<void> {
    await bucket.put(fileName, data, {
      httpMetadata: { contentType },
      customMetadata: metadata
    });
  }
  
  async function generarUrlDescarga(env: Env, fileName: string): Promise<string> {
    const client = new AwsClient({
      accessKeyId: env.R2_ACCESS_KEY_ID,
      secretAccessKey: env.R2_SECRET_ACCESS_KEY,
      service: 's3',
      region: 'auto',
    });
  
    const url = new URL(
      `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com/repuestera-historial/${fileName}`
    );
    url.searchParams.set('X-Amz-Expires', '3600');
  
    const signed = await client.sign(
      new Request(url, { method: 'GET' }),
      { aws: { signQuery: true } }
    );
  
    return signed.url;
  }
  
  // ============================================
  // ENV
  // ============================================
  export interface Env {
    // R2 Bucket binding
    PDF_BUCKET: R2Bucket;
    
    // Credenciales para URLs firmadas de R2
    R2_ACCESS_KEY_ID: string;
    R2_SECRET_ACCESS_KEY: string;
    R2_ACCOUNT_ID: string;
    
    // Firebase
    FIREBASE_PROJECT_ID: string;
    FIREBASE_PRIVATE_KEY: string;
    FIREBASE_CLIENT_EMAIL: string;
    FIREBASE_COLLECTION_PRODUCTOS: string;
    FIREBASE_COLLECTION_HISTORIAL: string;
  }
  
  // ============================================
  // CORS
  // ============================================
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
  
  // ============================================
  // HANDLERS
  // ============================================
  async function handleUpload(request: Request, env: Env): Promise<Response> {
    const formData = await request.formData();
    const file = formData.get('file') as File;
    
    if (!file) {
      return new Response(JSON.stringify({ error: 'No se envió archivo' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
  
    const startTime = Date.now();
  
    try {
      const formato = detectarFormatoPorNombre(file.name);
      const arrayBuffer = await file.arrayBuffer();
      const fechaPublicacion = '17-feb-26'; // Placeholder
      
      const fileId = crypto.randomUUID();
      const fileName = `${fileId}_${file.name}`;
      
      await guardarPDF(env.PDF_BUCKET, fileName, arrayBuffer, file.type, {
        fechaSubida: new Date().toISOString(),
        formato,
        nombreOriginal: file.name
      });
  
      const pdfInfo: PdfOriginalInterface = {
        id: fileId,
        nombreDocumento: file.name,
        fechaSubida: new Date(),
        fechaPublicacion,
        tamaño: file.size,
        linea: formato,
        total_productos: 0,
        estado: 'procesado',
        ruta_r2: fileName,
        usuario: 'system',
        tiempo_procesamiento_ms: Date.now() - startTime
      };
  
      return new Response(JSON.stringify({
        success: true,
        fileId,
        productos: 0,
        pdf: {
          ...pdfInfo,
          fechaSubida: pdfInfo.fechaSubida.toISOString()
        }
      }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
  
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
      return new Response(JSON.stringify({ error: errorMessage }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
  }
  
  async function handleGetHistorial(env: Env): Promise<Response> {
    return new Response(JSON.stringify([]), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
  
  async function handleGetDownloadUrl(fileId: string, env: Env): Promise<Response> {
    // TODO: Obtener fileName desde Firestore usando fileId
    return new Response(JSON.stringify({ url: '' }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
  
  async function handleDeleteFromHistorial(fileId: string, env: Env): Promise<Response> {
    // TODO: Implementar con Firestore
    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }
  
  // ============================================
  // MAIN
  // ============================================
  export default {
    async fetch(request: Request, env: Env): Promise<Response> {
      // Manejar CORS preflight
      if (request.method === 'OPTIONS') {
        return new Response(null, { headers: corsHeaders });
      }
  
      const url = new URL(request.url);
  
      try {
        // POST /upload
        if (request.method === 'POST' && url.pathname === '/upload') {
          return await handleUpload(request, env);
        }
        
        // GET /historial
        if (request.method === 'GET' && url.pathname === '/historial') {
          return await handleGetHistorial(env);
        }
        
        // GET /descargar/:fileId
        if (request.method === 'GET' && url.pathname.startsWith('/descargar/')) {
          const fileId = url.pathname.split('/')[2];
          return await handleGetDownloadUrl(fileId, env);
        }
        
        // DELETE /historial/:fileId
        if (request.method === 'DELETE' && url.pathname.startsWith('/historial/')) {
          const fileId = url.pathname.split('/')[2];
          return await handleDeleteFromHistorial(fileId, env);
        }
  
        return new Response('Not found', { status: 404, headers: corsHeaders });
  
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Error desconocido';
        return new Response(JSON.stringify({ error: errorMessage }), {
          status: 500,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' }
        });
      }
    },
  };