import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const root = process.cwd();
const mime = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.jsx':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.json':'application/json', '.glb':'model/gltf-binary', '.wasm':'application/wasm', '.svg':'image/svg+xml', '.png':'image/png' };

createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/api/voice') {
    let body=''; for await (const c of req) body+=c;
    const text = JSON.parse(body || '{}').text || '';
    if (!process.env.ELEVENLABS_API_KEY) { res.writeHead(503, {'content-type':'application/json'}); return res.end(JSON.stringify({error:'Voice service is not configured'})); }
    const voice = process.env.ELEVENLABS_VOICE_ID || 'XB0fDUnXU5powFXDhCwa';
    const upstream = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}/stream`, { method:'POST', headers:{'xi-api-key':process.env.ELEVENLABS_API_KEY,'content-type':'application/json','accept':'audio/mpeg'}, body:JSON.stringify({text,model_id:'eleven_turbo_v2_5',voice_settings:{stability:.55,similarity_boost:.72,style:.15,use_speaker_boost:true}}) });
    if (!upstream.ok) { res.writeHead(upstream.status, {'content-type':'application/json'}); return res.end(await upstream.text()); }
    res.writeHead(200, {'content-type':'audio/mpeg','cache-control':'no-store'}); res.end(Buffer.from(await upstream.arrayBuffer())); return;
  }
  const path = normalize(join(root, req.url === '/' ? 'index.html' : decodeURIComponent(req.url.split('?')[0])));
  if (!path.startsWith(root)) { res.writeHead(403); return res.end(); }
  try { const s=await stat(path), file=await readFile(s.isDirectory()?join(path,'index.html'):path); res.writeHead(200, {'content-type':mime[extname(path)]||'application/octet-stream'}); res.end(file); } catch { res.writeHead(404); res.end('Not found'); }
}).listen(4174, '0.0.0.0', () => console.log('Brain Explorer: http://localhost:4174'));
