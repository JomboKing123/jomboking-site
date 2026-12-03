import D from './default.js';
const J=(o,s=200,h={})=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json',...h}});
async function sig(env){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(env.ADMIN_PASSWORD),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  const s=await crypto.subtle.sign('HMAC',k,new TextEncoder().encode('jomboking-admin'));return [...new Uint8Array(s)].map(b=>b.toString(16).padStart(2,'0')).join('')}
const authed=async(req,env)=>!!env.ADMIN_PASSWORD&&(req.headers.get('cookie')||'').includes('adm='+await sig(env));
export default{async fetch(req,env){
  const p=new URL(req.url).pathname,m=req.method;
  if(p==='/api/content'&&m==='GET'){let c=D;
    try{const r=await env.DB.prepare('SELECT v FROM kv WHERE k=?').bind('content').first();if(r){const s=JSON.parse(r.v);c={...D,...s};for(const k in D)if(D[k]&&typeof D[k]==='object'&&!Array.isArray(D[k]))c[k]={...D[k],...s[k]};for(const dc of D.categories)if(!(c.categories||[]).some(x=>x.id===dc.id))c.categories=[...(c.categories||[]),dc]}}catch(e){}
    return J(c,200,{'cache-control':'no-store'})}
  if(p==='/api/defaults')return J(D);
  if(p==='/api/config')return J({cloud:env.CLOUDINARY_CLOUD,preset:env.CLOUDINARY_PRESET});
  if(p==='/api/login'&&m==='POST'){const b=await req.json().catch(()=>({}));
    if(!env.ADMIN_PASSWORD||b.password!==env.ADMIN_PASSWORD)return J({error:'Wrong password'},401);
    return J({ok:1},200,{'set-cookie':`adm=${await sig(env)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=604800`})}
  if(p==='/api/check'){const ok=await authed(req,env);return J({ok},ok?200:401)}
  if(p==='/api/content'&&m==='PUT'){
    if(!await authed(req,env))return J({error:'Not logged in'},401);
    const t=await req.text();if(t.length>300000)return J({error:'Too large'},413);
    try{JSON.parse(t)}catch(e){return J({error:'Bad data'},400)}
    await env.DB.prepare('INSERT INTO kv(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').bind('content',t).run();
    return J({ok:1})}
  return env.ASSETS.fetch(req)}};
