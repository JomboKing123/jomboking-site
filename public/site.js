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
fetch('/api/content').then(function(r){return r.json()}).then(function(c){C=c;paint()});
function drawP(i){var v=C.services[i],s=C.site,pr=(C.show||{}).prices!==false,wa='https://wa.me/'+s.whatsapp,tm=lines(v.terms),ad=lines(v.addons);
 T('tabs',M(C.services,function(x,j){return '<button class="tab'+(j===i?' on':'')+'" data-i="'+j+'">'+E(nm(x.category))+' <span>('+x.packages.length+')</span></button>'}));
 T('cards','<div class="chd"><h2>'+E(nm(v.category))+'</h2><span class="cnt">'+v.packages.length+' PACKAGES</span></div><p class="mut2">'+E(v.summary)+'</p><div class="cg">'+M(v.packages,function(k){
  var msg='Hi '+s.name+'! I would like to book the '+k.name+' package ('+nm(v.category)+'). Could you share availability and next steps? Thank you!';
  return '<div class="rc'+(k.popular?' pop':'')+'">'+(k.popular?'<span class="badge">★ MOST POPULAR</span>':'')+'<h3>'+E(k.name)+'</h3>'+(pr?'<div class="pr">'+E(k.price)+'</div>':'')+(k.note?'<p class="nt">'+E(k.note)+'</p>':'')+'<ul>'+(k.duration?'<li>'+E(k.duration)+'</li>':'')+M(k.items,function(x){return '<li>'+E(x)+'</li>'})+'</ul><a class="bk" href="'+wa+'?text='+encodeURIComponent(msg)+'" target="_blank" rel="noopener">'+(pr?'Book via WhatsApp':'Enquire via WhatsApp')+'</a></div>'})+'</div>'
  +(tm.length?'<details class="bt"><summary>Booking terms</summary><ul>'+M(tm,function(x){return '<li>'+E(x)+'</li>'})+'</ul>'+(v.category==='wedding'?'<p><a href="/terms">Read the full agreement →</a></p>':'')+'</details>':'')+(pr&&ad.length?'<details class="bt"><summary>Add-on menu</summary>'+M(ad,function(x){var q=x.split(' | ');return '<div class="ar"><span>'+E(q[0])+'</span><b>'+E(q[1]||'')+'</b></div>'})+'</details>':''))}
function paint(){
 var s=C.site,h=C.hero,a=C.about,sh=C.show||{},ph=C.photos,hp=ph.filter(function(p){return p.home}),wa='https://wa.me/'+s.whatsapp,path=location.pathname.replace(/\/$/,'');
 var br=s.logo?'<img src="'+E(s.logo)+'" alt="'+E(s.name)+'">':E(s.name);
 var lk=[['Gallery','/gallery'],['About','/about'],['Pricing','/pricing'],['Contact','/contact']].map(function(l){return '<a href="'+l[1]+'"'+(path===l[1]?' class="on"':'')+'>'+l[0]+'</a>'}).join('');
 var els=[['Instagram',s.instagram&&sl(s.instagram,'https://instagram.com/'),s.instagram&&hdl(s.instagram)],['TikTok',s.tiktok&&sl(s.tiktok,'https://www.tiktok.com/@'),s.tiktok&&hdl(s.tiktok)],['Facebook',s.facebook,'Facebook page'],['WhatsApp',wa,s.phoneDisplay],['Email',s.email&&'mailto:'+s.email,s.email]].filter(function(x){return x[1]});
 document.title=(path?path.charAt(1).toUpperCase()+path.slice(2)+' · ':'')+s.name;
 T('hd','<div class="nav"><a class="brand" href="/">'+br+'</a><nav class="links">'+lk+'</nav><button class="burger" aria-label="Menu"><i></i><i></i><i></i></button></div><div class="menu">'+lk+'</div>');
 T('ft','<div class="wrap"><div class="fg"><div><div class="brand">'+br+'</div><p>'+E(s.tagline)+'</p></div><div><h4>Quick links</h4><p><a href="/gallery">Gallery</a></p><p><a href="/about">About</a></p><p><a href="/pricing">Pricing</a></p><p><a href="/contact">Contact</a></p><p><a href="/terms">Terms &amp; Agreement</a></p></div><div><h4>Contact</h4>'+M(els,function(x){return '<p><a href="'+E(x[1])+'" target="_blank" rel="noopener">'+E(x[2])+'</a></p>'})+'<p>'+E(s.address)+'</p><p>'+E(s.hours)+'</p></div></div><p class="cp">© '+new Date().getFullYear()+' '+E(s.name)+'. All rights reserved.</p></div><button class="top" aria-label="Back to top">↑</button>');
 [['sec-high','highlights'],['sec-moment','moments'],['sec-tests','reviews']].forEach(function(p){var e=$(p[0]);if(e&&sh[p[1]]===false)e.style.display='none'});
 if($('hTitle')){$('hLabel').textContent=s.name;$('hTitle').textContent=h.title;$('hSub').textContent=h.subtitle||'';$('hero').style.setProperty('--hero-img','url("'+S(h.image)+'")')}
 T('recent','<div class="mas">'+M((hp.length?hp:ph).slice(0,8),fig)+'</div>');
 T('svcT',M(C.services,function(v,i){return '<a class="svr" href="/pricing#'+E(v.category)+'"><span class="lab">'+num(i)+'</span><div><h3>'+E(nm(v.category))+'</h3><p>'+E(v.summary)+'</p></div><span class="go">→</span></a>'}));
 T('trip',M(C.moments,function(u){return '<img loading="lazy" src="'+E(u)+'" alt="">'}));
 T('tests',M(C.testimonials,function(t){return '<div class="q"><p>“'+E(t.quote)+'”</p><b>'+E(t.name)+'</b></div>'}));
 T('filters','<button class="fb on" data-cat="all">All</button>'+M(C.categories.filter(function(c){return ph.some(function(p){return p.cat===c.id})}),function(c){return '<button class="fb" data-cat="'+E(c.id)+'">'+E(c.name)+'</button>'}));
 T('gal',M(ph,fig));
 if($('tabs')){var w=location.hash.slice(1),k=0;C.services.forEach(function(v,i){if(v.category===w)k=i});drawP(k)}
 if($('agr')){var g=C.agreement||{};T('agr','<p class="lead">'+E(g.intro)+'</p>'+M(g.sections,function(x){var out='',tb=[],fl=function(){if(tb.length){out+='<table>'+tb.map(function(r,i){var t=i?'td':'th';return '<tr>'+r.map(function(c){return '<'+t+'>'+E(c)+'</'+t+'>'}).join('')+'</tr>'}).join('')+'</table>';tb=[]}};
  lines(x.text).forEach(function(l){if(l.indexOf(' | ')>0){tb.push(l.split(' | '));return}fl();out+=(l.charAt(0)==='•'?'<p class="bl">':'<p>')+E(l)+'</p>'});fl();return '<h3>'+E(x.heading)+'</h3>'+out}))}
 if($('aN')){$('aN').textContent=a.stat;$('aL').textContent=a.statLabel;$('aP1').textContent=a.p1;$('aP2').textContent=a.p2;T('steps',M(a.steps,function(x,i){return '<a target="_blank" rel="noopener" href="'+wa+'?text='+encodeURIComponent('Hi '+s.name+'! I would like to get started with my booking. ('+x+')')+'"><b>'+num(i)+'</b><span>'+E(x)+'</span><i>Message us →</i></a>'}))}
 if($('cH')){var ct=C.contact||{};$('cL').textContent=ct.label||'';$('cH').textContent=ct.heading||'';$('cT').textContent=ct.intro||''}
 if($('cinfo')){var ln=function(k,v){return '<div class="cl"><span class="lab">'+k+'</span>'+v+'</div>'};
  T('cinfo',M(els,function(x){return ln(x[0],'<a href="'+E(x[1])+'" target="_blank" rel="noopener">'+E(x[2])+' →</a>')})+ln('Address','<span>'+E(s.address)+'</span>')+ln('Hours','<span>'+E(s.hours)+'</span>')+(s.bankName?ln('To book','<span>'+E(s.bankName+' · '+s.accountNumber+' · '+s.accountName)+'</span>'):''));
  T('type',M(C.categories.concat([{name:'Other'}]),function(c){return '<option>'+E(c.name)+'</option>'}))}
}
var lb=document.createElement('div'),lbL=[],lbI=0,lbX=0;lb.className='lb';lb.innerHTML='<button class="x" aria-label="Close">✕</button><button class="pv" aria-label="Previous">‹</button><img alt=""><button class="nx" aria-label="Next">›</button><div class="cap"></div>';document.body.appendChild(lb);
function lbShow(){var f=lbL[lbI];lb.querySelector('img').src=f.querySelector('img').src;lb.querySelector('.cap').textContent=f.querySelector('figcaption').textContent}
function lbGo(d){lbI=(lbI+d+lbL.length)%lbL.length;lbShow()}
function lbClose(){lb.classList.remove('on');document.body.style.overflow=''}
lb.addEventListener('click',function(e){var c=e.target.className;if(e.target===lb||c==='x')lbClose();if(c==='pv')lbGo(-1);if(c==='nx')lbGo(1)});
lb.addEventListener('touchstart',function(e){lbX=e.touches[0].clientX});
lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-lbX;if(Math.abs(d)>50)lbGo(d<0?1:-1)});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')lbClose();if(e.key==='ArrowLeft')lbGo(-1);if(e.key==='ArrowRight')lbGo(1)});
window.addEventListener('scroll',function(){var b=document.querySelector('.top');if(b)b.classList.toggle('on',window.scrollY>500)});
document.addEventListener('click',function(e){var t=e.target,f=t.closest('.ph'),fb=t.closest('.fb'),tb=t.closest('.tab');
 if(t.closest('.burger'))document.querySelector('.menu').classList.toggle('on');
 if(t.closest('.top'))window.scrollTo({top:0,behavior:'smooth'});
 if(tb){drawP(+tb.dataset.i);history.replaceState(null,'','#'+C.services[+tb.dataset.i].category)}
 if(fb){[].forEach.call(document.querySelectorAll('.fb'),function(x){x.classList.remove('on')});fb.classList.add('on');[].forEach.call(document.querySelectorAll('#gal .ph'),function(i){i.style.display=(fb.dataset.cat==='all'||i.dataset.cat===fb.dataset.cat)?'':'none'})}
 if(f){lbL=[].slice.call(f.parentNode.querySelectorAll('.ph')).filter(function(x){return x.style.display!=='none'});lbI=lbL.indexOf(f);lbShow();lb.classList.add('on');document.body.style.overflow='hidden'}});
var bf=$('bookForm');if(bf)bf.addEventListener('submit',function(e){e.preventDefault();var g=function(i){return $(i).value.trim()},
 m='Hello '+C.site.name+'! I would like to book a '+g('type')+' session.\nName: '+g('name')+'\nPhone: '+g('phone')+(g('date')?'\nDate: '+g('date'):'')+(g('loc')?'\nLocation: '+g('loc'):'')+(g('msg')?'\nMessage: '+g('msg'):'');
 window.open('https://wa.me/'+C.site.whatsapp+'?text='+encodeURIComponent(m),'_blank')});
