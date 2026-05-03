export default {
  async fetch(request) {
    const url = new URL(request.url);
    const uuid = "f47ac10b-58cc-4372-a567-0e02b2c3d479";
    if (url.pathname === '/vless') {
      return new Response(`vless://${uuid}@${url.hostname}:443?encryption=none&security=tls&sni=${url.hostname}&type=ws&host=${url.hostname}&path=%2F#MySafeConfig`);
    }
    return new Response('OK');
  }
};
