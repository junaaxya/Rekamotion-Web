// Cloudflare melayani file statis tanpa potongan (Range), padahal Safari memerlukannya untuk
// memutar video. Skrip ini hanya berjalan untuk /video/*; halaman lain tetap file statis biasa.
export default {
  async fetch(request, env) {
    const range = request.headers.get('range');
    const plain = new Request(request.url, { method: request.method });
    const asset = await env.ASSETS.fetch(plain);
    if (asset.status !== 200 || !(asset.headers.get('content-type') ?? '').startsWith('video/')) return asset;

    const headers = new Headers(asset.headers);
    headers.set('accept-ranges', 'bytes');
    headers.set('cache-control', 'public, max-age=86400');
    if (request.method !== 'GET' || !range) return new Response(asset.body, { status: 200, headers });

    const body = await asset.arrayBuffer();
    const size = body.byteLength;
    const [, first, last] = /^bytes=(\d*)-(\d*)$/.exec(range.trim()) ?? [];
    // Beberapa potongan sekaligus, atau bentuk lain: file utuh, sesuai aturan HTTP.
    if (first === undefined || (first === '' && last === '')) return new Response(body, { status: 200, headers });

    const start = first === '' ? Math.max(0, size - Number(last)) : Number(first);
    const end = first === '' || last === '' ? size - 1 : Math.min(Number(last), size - 1);
    if (start >= size || start > end) {
      return new Response(null, { status: 416, headers: { 'content-range': `bytes */${size}` } });
    }
    headers.set('content-range', `bytes ${start}-${end}/${size}`);
    headers.set('content-length', String(end - start + 1));
    return new Response(body.slice(start, end + 1), { status: 206, headers });
  },
};
