import type { APIRoute } from 'astro';
import { supabase } from '../../utils/supabase.ts';

const headers = {
  'Content-Type': 'application/json; charset=utf-8',
};

export const prerender = false;

export const GET: APIRoute = () => {
  return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const form = await request.formData();
    // 'file' is the field name from FormData (type: File)
    const file = form.get('file');

    if (!file || !(file instanceof File)) {
      console.error('[upload] No file in formData');
      return new Response(JSON.stringify({ error: 'No file uploaded' }), { status: 400, headers });
    }

    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      console.error('[upload] File too large:', file.size);
      return new Response(JSON.stringify({ error: 'File too large (max 5MB)' }), { status: 400, headers });
    }

    const filename = file.name || `upload-${Date.now()}`;
    const safeName = filename.replace(/[^a-zA-Z0-9.\-_]/g, '_');
    const storagePath = `${Date.now()}-${safeName}`;

    // Upload to Supabase Storage Bucket named 'uploads'
    const { data, error } = await supabase.storage
      .from('uploads')
      .upload(storagePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (error) {
      console.error('[upload] Failed to upload file to Supabase:', error);
      return new Response(JSON.stringify({ error: `Upload failed: ${error.message}` }), { status: 500, headers });
    }

    // Get public URL
    const { data: publicUrlData } = supabase.storage
      .from('uploads')
      .getPublicUrl(storagePath);

    const publicPath = publicUrlData.publicUrl;
    console.log('[upload] Saved to Supabase:', publicPath);
    
    return new Response(JSON.stringify({ path: publicPath }), { status: 200, headers });
  } catch (err: any) {
    console.error('[upload] Unexpected error:', err);
    return new Response(JSON.stringify({ error: err.message || String(err) }), { status: 500, headers });
  }
};
