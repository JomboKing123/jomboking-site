import D from './default.js';
const J=(o,s=200,h={})=>new Response(JSON.stringify(o),{status:s,headers:{'content-type':'application/json',...h}});
async function sig(env){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(env.ADMIN_PASSWORD),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  const s=await crypto.subtle.sign('HMAC',k,new TextEncoder().encode('jomboking-admin'));return [...new Uint8Array(s)].map(b=>b.toString(16).padStart(2,'0')).join('')}
const authed=async(req,env)=>!!env.ADMIN_PASSWORD&&(req.headers.get('cookie')||'').includes('adm='+await sig(env));
const SITE='https://jombokingpictures.com';
const MK='CREATE TABLE IF NOT EXISTS subs (email TEXT PRIMARY KEY, at TEXT)';
const PG={'/':'home','/gallery':'gallery','/pricing':'pricing','/about':'about','/contact':'contact','/terms':'terms','/art-of-family':'family','/frames':'frames','/classic-men':'men'};
const RD={'/portfolio':'/gallery','/services':'/pricing','/index':'/','/index.html':'/'};
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const sl=(v,b)=>/^https?:/.test(String(v))?String(v):b+String(v).replace(/^@/,'');
async function content(env){let c=D;
  try{const r=await env.DB.prepare('SELECT v FROM kv WHERE k=?').bind('content').first();if(r){const s=JSON.parse(r.v);c={...D,...s};for(const k in D)if(D[k]&&typeof D[k]==='object'&&!Array.isArray(D[k]))c[k]={...D[k],...s[k]};for(const dc of D.categories)if(!(c.categories||[]).some(x=>x.id===dc.id))c.categories=[...(c.categories||[]),dc]}}catch(e){}
  return c}
async function seoPage(res,env,path){
  const c=await content(env),s=c.site,seo=c.seo||{},k=PG[path],pg=seo[k]||{},b=seo.business||{};
  const title=pg.title||s.name,desc=pg.description||s.tagline,url=SITE+(path==='/'?'/':path),img=SITE+(k==='family'?'/share-art-of-family.jpg':'/share-home.jpg');
  let ld='';
  if(k==='home'||k==='contact'){const o={'@context':'https://schema.org','@type':b.type||'Photographer',name:s.name,url:SITE+'/',image:SITE+'/share-home.jpg',description:(seo.home||{}).description||s.tagline,address:{'@type':'PostalAddress',streetAddress:s.address,addressLocality:b.locality,addressRegion:b.region,addressCountry:b.country}};
    if(s.whatsapp)o.telephone='+'+s.whatsapp;const sa=[s.instagram&&sl(s.instagram,'https://instagram.com/'),s.tiktok&&sl(s.tiktok,'https://www.tiktok.com/@'),s.facebook].filter(Boolean);if(sa.length)o.sameAs=sa;
    ld='<script type="application/ld+json">'+JSON.stringify(o).replace(/</g,'\\u003c')+'</script>'}
  const block=`<meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:site_name" content="${esc(s.name)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${img}"><meta name="twitter:card" content="summary_large_image">`+ld;
  let r=new HTMLRewriter().on('title',{element(e){e.setInnerContent(title)}}).on('meta[name="description"],meta[property^="og:"],meta[name="twitter:card"]',{element(e){e.remove()}}).on('head',{element(e){e.append(block,{html:true})}});
  const T=(sel,txt)=>{r=r.on(sel,{element(e){e.setInnerContent(String(txt==null?'':txt))}})};
  if(k==='home'){T('#hLabel',s.name);T('#hTitle',(c.hero||{}).title);T('#hSub',(c.hero||{}).subtitle)}
  if(k==='family'){const f=c.family||{};T('#fTitle',f.title);T('#fTag',f.tagline);T('#fBadge',f.badge);r=r.on('#fWelcome',{element(e){e.setInnerContent(String(f.welcome||'').split('\n').filter(Boolean).map(x=>'<p>'+esc(x)+'</p>').join(''),{html:true})}})}
  if(k==='men'){const m=c.classic||{};T('#mTitle',m.title);T('#mTag',m.tagline);T('#mIntro',m.intro)}
  if(k==='frames'){const fr=c.frames||{};T('#frL',fr.label);T('#frT',fr.title);T('#frI',fr.intro)}
  if(k==='about'){const a=c.about||{};T('#aP1',a.p1);T('#aP2',a.p2)}
  if(k==='contact'){const t=c.contact||{};T('#cH',t.heading);T('#cT',t.intro)}
  return r.transform(res)}
async function handle(req,env){
  const u=new URL(req.url),p=u.pathname.length>1?u.pathname.replace(/\/$/,''):u.pathname,m=req.method;
  if(RD[p])return Response.redirect(u.origin+RD[p],301);
  if(p==='/api/content'&&m==='GET')return J(await content(env),200,{'cache-control':'no-store'});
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
  if(p==='/api/subscribe'&&m==='POST'){const b=await req.json().catch(()=>({}));const e=String(b.email||'').trim().toLowerCase();
    if(b.website)return J({ok:1});
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)||e.length>120||/^[=+\-@]/.test(e))return J({error:'Please enter a valid email address.'},400);
    await env.DB.prepare(MK).run();
    const n=await env.DB.prepare('SELECT COUNT(*) c FROM subs WHERE at>?').bind(new Date(Date.now()-3600000).toISOString()).first();
    if(n&&n.c>200)return J({error:'Too many sign-ups right now. Please try again later.'},429);
    await env.DB.prepare('INSERT OR IGNORE INTO subs(email,at) VALUES(?,?)').bind(e,new Date().toISOString()).run();return J({ok:1})}
  if(p==='/api/subscribers'){if(!await authed(req,env))return J({error:'Not logged in'},401);
    await env.DB.prepare(MK).run();
    if(m==='DELETE'){await env.DB.prepare('DELETE FROM subs WHERE email=?').bind(u.searchParams.get('email')||'').run();return J({ok:1})}
    const r=await env.DB.prepare('SELECT email,at FROM subs ORDER BY at DESC').all();return J(r.results||[])}
  const res=await env.ASSETS.fetch(req);
  if(m==='GET'&&PG[p]&&(res.headers.get('content-type')||'').includes('text/html'))return seoPage(res,env,p);
  return res}
export default{async fetch(req,env){const r=await handle(req,env),u=new URL(req.url);
  if(u.hostname.endsWith('workers.dev')||u.pathname==='/admin'||u.pathname.startsWith('/api/')){const n=new Response(r.body,r);n.headers.set('x-robots-tag','noindex, nofollow');return n}
  return r}};
