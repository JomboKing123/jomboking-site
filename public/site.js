var C,$=function(i){return document.getElementById(i)};
var E=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var S=function(u){return String(u).replace(/['"()\s\\]/g,function(c){return '%'+c.charCodeAt(0).toString(16)})};
var M=function(a,f){return(a||[]).map(f).join('')};
var T=function(i,h){var e=$(i);if(e)e.innerHTML=h};
var nm=function(id){var c=C.categories.filter(function(x){return x.id===id})[0];return c?c.name:''};
var sl=function(v,b){v=String(v||'').trim();return /^https?:/.test(v)?v:b+v.replace(/^@/,'')};
var hdl=function(v){return '@'+String(v).replace(/^https?:\/\/[^\/]+\/+/,'').replace(/^@/,'').split(/[?\/]/)[0]};
var lines=function(t){return String(t||'').split('\n').filter(Boolean)};
var num=function(i){return('0'+(i+1)).slice(-2)};
var fig=function(p){return '<figure class="ph" data-cat="'+E(p.cat)+'"><img loading="lazy" decoding="async" src="'+E(p.url)+'" alt="'+E((nm(p.cat)+' '+(p.title||'')).trim())+'"><figcaption>'+E(p.title||nm(p.cat))+'</figcaption></figure>'};
var rw=function(h){return '<div class="rw"><button class="arr l" aria-label="Previous">‹</button><div class="row">'+h+'</div><button class="arr r" aria-label="Next">›</button></div>'};
fetch('/api/content').then(function(r){return r.json()}).then(function(c){C=c;paint()});
function paint(){
 var s=C.site,h=C.hero,a=C.about,sh=C.show||{},ph=C.photos,hp=ph.filter(function(p){return p.home}),wa='https://wa.me/'+s.whatsapp,path=location.pathname.replace(/\/$/,'');
 var br=s.logo?'<img src="'+E(s.logo)+'" alt="'+E(s.name)+'">':E(s.name);
 var lk=[['Gallery','/gallery'],['About','/about'],['Services','/services'],['Contact','/contact']].map(function(l){return '<a href="'+l[1]+'"'+(path===l[1]?' class="on"':'')+'>'+l[0]+'</a>'}).join('');
 var els=[['Instagram',s.instagram&&sl(s.instagram,'https://instagram.com/'),s.instagram&&hdl(s.instagram)],['TikTok',s.tiktok&&sl(s.tiktok,'https://www.tiktok.com/@'),s.tiktok&&hdl(s.tiktok)],['Facebook',s.facebook,'Facebook page'],['WhatsApp',wa,s.phoneDisplay],['Email',s.email&&'mailto:'+s.email,s.email]].filter(function(x){return x[1]});
 document.title=(path?path.charAt(1).toUpperCase()+path.slice(2)+' · ':'')+s.name;
 T('hd','<div class="nav"><a class="brand" href="/">'+br+'</a><nav class="links">'+lk+'</nav><button class="burger" aria-label="Menu"><i></i><i></i></button></div><div class="menu">'+lk+'</div>');
 T('ft','<div class="wrap"><div class="fg"><div><div class="brand">'+br+'</div><p>'+E(s.tagline)+'</p></div><div><span class="lab">Studio</span><p>'+E(s.address)+'</p><p>'+E(s.hours)+'</p></div><div><span class="lab">Elsewhere</span>'+M(els,function(x){return '<p><a href="'+E(x[1])+'" target="_blank" rel="noopener">'+E(x[0])+'</a></p>'})+'</div></div><p class="cp">© '+new Date().getFullYear()+' '+E(s.name)+'. All rights reserved.</p></div>');
 [['sec-high','highlights'],['sec-moment','moments'],['sec-tests','reviews'],['sec-steps','steps']].forEach(function(p){var e=$(p[0]);if(e&&sh[p[1]]===false)e.style.display='none'});
 if($('hTitle')){$('hLabel').textContent=s.name;$('hTitle').textContent=h.title;$('hSub').textContent=h.subtitle||'';$('hero').style.setProperty('--hero-img','url("'+S(h.image)+'")')}
 T('recent','<div class="mas">'+M((hp.length?hp:ph).slice(0,8),fig)+'</div>');
 T('svcT',M(C.services,function(v,i){return '<a class="svr" href="/services#'+E(v.category)+'"><span class="lab">'+num(i)+'</span><div><h3>'+E(nm(v.category))+'</h3><p>'+E(v.summary)+'</p></div><span class="go">→</span></a>'}));
 T('trip',M(C.moments,function(u){return '<img loading="lazy" src="'+E(u)+'" alt="">'}));
 T('tests',M(C.testimonials,function(t){return '<div class="q"><p>“'+E(t.quote)+'”</p><b>'+E(t.name)+'</b></div>'}));
 T('filters','<button class="fb on" data-cat="all">All</button>'+M(C.categories.filter(function(c){return ph.some(function(p){return p.cat===c.id})}),function(c){return '<button class="fb" data-cat="'+E(c.id)+'">'+E(c.name)+'</button>'}));
 T('gal',M(ph,fig));
 var terms=function(v){var l=lines(v.terms);return l.length?'<details class="svc-t"><summary>Booking terms</summary><ul>'+M(l,function(x){return '<li>'+E(x)+'</li>'})+'</ul></details>':''};
 var lean=function(){return M(C.services,function(v,i){return '<div class="svc" id="'+E(v.category)+'"><span class="lab">'+num(i)+'</span><div><h3>'+E(nm(v.category))+'</h3><p>'+E(v.summary)+'</p>'+terms(v)+'</div></div>'})+'<div class="enq"><span class="lab">Begin a conversation</span><h2>Pricing is shared on enquiry.</h2><a class="btn d" href="'+wa+'" target="_blank" rel="noopener">Enquire for pricing</a></div>'};
 var full=function(){return M(C.services,function(v){return '<div class="gc" id="'+E(v.category)+'"><div class="hd"><div><h2>'+E(nm(v.category))+'</h2></div></div><p class="mut">'+E(v.summary)+'</p><div class="pkg">'+M(v.packages,function(k){return '<div class="pk"><h3>'+E(k.name)+'</h3><div class="pr">'+E(k.price)+'</div><ul>'+(k.duration?'<li>'+E(k.duration)+'</li>':'')+M(k.items,function(x){return '<li>'+E(x)+'</li>'})+'</ul></div>'})+'</div>'+terms(v)+'</div>'})};
 T('pkgs',sh.prices===true?full():lean());
 if($('aN')){$('aImg').src=a.image;$('aN').textContent=a.stat;$('aL').textContent=a.statLabel;$('aP1').textContent=a.p1;$('aP2').textContent=a.p2;T('steps',M(a.steps,function(x,i){return '<div><b>'+num(i)+'</b><span>'+E(x)+'</span></div>'}))}
 if($('cinfo')){var ln=function(k,v){return '<div class="cl"><span class="lab">'+k+'</span>'+v+'</div>'};
  T('cinfo',M(els,function(x){return ln(x[0],'<a href="'+E(x[1])+'" target="_blank" rel="noopener">'+E(x[2])+' →</a>')})+ln('Address','<span>'+E(s.address)+'</span>')+ln('Hours','<span>'+E(s.hours)+'</span>')+(s.bankName?ln('To book','<span>'+E(s.bankName+' · '+s.accountNumber+' · '+s.accountName)+'</span>'):''));
  T('type',M(C.categories.concat([{name:'Other'}]),function(c){return '<option>'+E(c.name)+'</option>'}))}
 if(location.hash&&$(location.hash.slice(1)))$(location.hash.slice(1)).scrollIntoView();
}
var lb=document.createElement('div'),lbL=[],lbI=0,lbX=0;lb.className='lb';lb.innerHTML='<button class="x" aria-label="Close">✕</button><button class="pv" aria-label="Previous">‹</button><img alt=""><button class="nx" aria-label="Next">›</button><div class="cap"></div>';document.body.appendChild(lb);
function lbShow(){var f=lbL[lbI];lb.querySelector('img').src=f.querySelector('img').src;lb.querySelector('.cap').textContent=f.querySelector('figcaption').textContent}
function lbGo(d){lbI=(lbI+d+lbL.length)%lbL.length;lbShow()}
function lbClose(){lb.classList.remove('on');document.body.style.overflow=''}
lb.addEventListener('click',function(e){var c=e.target.className;if(e.target===lb||c==='x')lbClose();if(c==='pv')lbGo(-1);if(c==='nx')lbGo(1)});
lb.addEventListener('touchstart',function(e){lbX=e.touches[0].clientX});
lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-lbX;if(Math.abs(d)>50)lbGo(d<0?1:-1)});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')lbClose();if(e.key==='ArrowLeft')lbGo(-1);if(e.key==='ArrowRight')lbGo(1)});
document.addEventListener('click',function(e){var t=e.target,r=t.closest('.arr'),f=t.closest('.ph'),fb=t.closest('.fb');if(fb){[].forEach.call(document.querySelectorAll('.fb'),function(x){x.classList.remove('on')});fb.classList.add('on');[].forEach.call(document.querySelectorAll('#gal .ph'),function(i){i.style.display=(fb.dataset.cat==='all'||i.dataset.cat===fb.dataset.cat)?'':'none'})}
 if(t.closest('.burger'))document.querySelector('.menu').classList.toggle('on');
 if(r){var row=r.parentNode.querySelector('.row');row.scrollBy({left:(r.classList.contains('l')?-1:1)*row.clientWidth*.8,behavior:'smooth'})}
 if(f){lbL=[].slice.call(f.parentNode.querySelectorAll('.ph')).filter(function(x){return x.style.display!=='none'});lbI=lbL.indexOf(f);lbShow();lb.classList.add('on');document.body.style.overflow='hidden'}});
var bf=$('bookForm');if(bf)bf.addEventListener('submit',function(e){e.preventDefault();var g=function(i){return $(i).value.trim()},
 m='Hello '+C.site.name+'! I would like to book a '+g('type')+' session.\nName: '+g('name')+'\nPhone: '+g('phone')+(g('date')?'\nDate: '+g('date'):'')+(g('loc')?'\nLocation: '+g('loc'):'')+(g('msg')?'\nMessage: '+g('msg'):'');
 window.open('https://wa.me/'+C.site.whatsapp+'?text='+encodeURIComponent(m),'_blank')});
