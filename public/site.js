var C,$=function(i){return document.getElementById(i)};
var E=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var S=function(u){return String(u).replace(/['"()\s\\]/g,function(c){return '%'+c.charCodeAt(0).toString(16)})};
var B=function(u){return 'style="background-image:url(\''+E(S(u))+'\')"'};
var M=function(a,f){return(a||[]).map(f).join('')};
var T=function(i,h){var e=$(i);if(e)e.innerHTML=h};
var nm=function(id){var c=C.categories.filter(function(x){return x.id===id})[0];return c?c.name:''};
var sl=function(v,b){v=String(v||'').trim();return /^https?:/.test(v)?v:b+v.replace(/^@/,'')};
var lines=function(t){return String(t||'').split('\n').filter(Boolean)};
var tile=function(p){return '<div class="p-item" data-cat="'+E(p.cat)+'" data-url="'+E(p.url)+'" '+B(p.url)+'><div class="tag"><span class="cat">'+E(nm(p.cat))+'</span><span class="ti">'+E(p.title)+'</span></div></div>'};
fetch('/api/content').then(function(r){return r.json()}).then(function(c){C=c;paint()});
function paint(){
 var s=C.site,h=C.hero,sh=C.show||{},wa='https://wa.me/'+s.whatsapp,ph=C.photos,hp=ph.filter(function(p){return p.home});
 if(s.logo)T('brand','<img src="'+E(s.logo)+'" alt="'+E(s.name)+'" style="height:42px;display:block">');else $('brand').textContent=s.name.toUpperCase();
 document.title=s.name;
 document.querySelectorAll('nav.links a').forEach(function(a){a.classList.toggle('active',a.pathname===location.pathname)});
 [['sec-high','highlights'],['sec-moment','moments'],['sec-steps','steps'],['sec-tests','reviews']].forEach(function(p){var e=$(p[0]);if(e&&sh[p[1]]===false)e.style.display='none'});
 document.querySelectorAll('[data-wa]').forEach(function(a){a.href=wa});
 document.querySelectorAll('[data-phone]').forEach(function(a){a.textContent=s.phoneDisplay});
 var cn=[];if(s.instagram)cn.push(['Instagram',sl(s.instagram,'https://instagram.com/')]);if(s.tiktok)cn.push(['TikTok',sl(s.tiktok,'https://www.tiktok.com/@')]);if(s.facebook)cn.push(['Facebook',s.facebook]);cn.push(['WhatsApp',wa]);
 T('fConn',M(cn,function(c){return '<li><a href="'+E(c[1])+'" target="_blank" rel="noopener">'+c[0]+'</a></li>'}));
 T('fName',E(s.name));T('fTag',E(s.tagline));T('fCopy','© '+new Date().getFullYear()+' '+E(s.name)+'. All rights reserved.');
 if($('hTitle')){$('hLabel').textContent=s.name;$('hTitle').textContent=h.title;$('hCats').textContent=C.categories.map(function(c){return c.name}).join(' · ');document.querySelector('.hero').style.setProperty('--hero-img','url("'+S(h.image)+'")')}
 T('hgrid',M((hp.length?hp:ph).slice(0,8),tile));T('pgrid',M(ph,tile));
 T('filters','<button class="filter-btn active" data-cat="all">All</button>'+M(C.categories,function(c){return '<button class="filter-btn" data-cat="'+E(c.id)+'">'+E(c.name)+'</button>'}));
 T('svcT',M(C.services,function(v,i){return '<div class="service-row"><div class="s-num">'+('0'+(i+1)).slice(-2)+'</div><div><div class="s-title">'+E(nm(v.category))+'</div><div class="s-desc">'+E(v.summary)+'</div></div><div class="s-thumb" '+B(v.img)+'></div><a class="s-link" href="/services#'+E(v.category)+'">See packages →</a></div>'}));
 T('pkgs',M(C.services,function(v){return '<h3 class="serif" id="'+E(v.category)+'" style="font-size:1.7rem;margin:10px 0 6px">'+E(nm(v.category))+'</h3><p style="margin-bottom:18px">'+E(v.summary)+'</p><div class="pk-grid">'+M(v.packages,function(k){return '<div class="pk"><h3>'+E(k.name)+'</h3><div class="pr">'+E(k.price)+'</div><ul>'+(k.duration?'<li>'+E(k.duration)+'</li>':'')+M(k.items,function(x){return '<li>'+E(x)+'</li>'})+'</ul></div>'})+'</div><div class="terms"><b>Booking terms</b><ul>'+M(lines(v.terms),function(x){return '<li>'+E(x)+'</li>'})+'</ul></div><div style="height:48px"></div>'})+(s.bankName?'<div class="terms"><b>To book, pay to</b><ul><li>'+E(s.bankName+' · '+s.accountNumber+' · '+s.accountName)+'</li></ul></div>':''));
 T('trip',M(C.moments,function(u){return '<div '+B(u)+'></div>'}));
 T('tests',M(C.testimonials,function(t){return '<div class="test-card"><p>“'+E(t.quote)+'”</p><div class="test-who"><img src="'+E(t.img)+'" alt=""><span>'+E(t.name)+'</span></div></div>'}));
 if($('aImg')){var a=C.about;$('aImg').style.backgroundImage='url("'+S(a.image)+'")';$('aN').textContent=a.stat;$('aL').textContent=a.statLabel;$('aP1').textContent=a.p1;$('aP2').textContent=a.p2;T('steps',M(a.steps,function(x,i){return '<div><b>'+(i+1)+'</b><span>'+E(x)+'</span></div>'}))}
 if($('cinfo')){var ln=function(k,v){return '<div class="contact-line"><b>'+k+'</b>'+v+'</div>'};
  T('cinfo',ln('WhatsApp','<a href="'+wa+'" target="_blank">'+E(s.phoneDisplay)+'</a>')+ln('Location','<span>'+E(s.address)+'</span>')+ln('Hours','<span>'+E(s.hours)+'</span>')+(s.bankName?ln('Pay to','<span>'+E(s.bankName+' · '+s.accountNumber+' · '+s.accountName)+'</span>'):''));
  T('pillGroup',M(C.categories.concat([{name:'Other'}]),function(c,i){return '<button type="button" class="pill'+(i?'':' active')+'" data-val="'+E(c.name)+'">'+E(c.name)+'</button>'}))}
 if(location.hash&&$(location.hash.slice(1)))$(location.hash.slice(1)).scrollIntoView();
}
var lb=document.createElement('div'),lbL=[],lbI=0,lbX=0;lb.className='lb';lb.innerHTML='<button class="x" aria-label="Close">✕</button><button class="pv" aria-label="Previous">‹</button><img alt=""><button class="nx" aria-label="Next">›</button><div class="cap"></div>';document.body.appendChild(lb);
function lbShow(){var t=lbL[lbI],c=t.querySelector('.cat').textContent,i=t.querySelector('.ti').textContent;lb.querySelector('img').src=t.dataset.url;lb.querySelector('.cap').textContent=c+(i?' · '+i:'')}
function lbGo(d){lbI=(lbI+d+lbL.length)%lbL.length;lbShow()}
function lbClose(){lb.classList.remove('on');document.body.style.overflow=''}
lb.addEventListener('click',function(e){var c=e.target.className;if(e.target===lb||c==='x')lbClose();if(c==='pv')lbGo(-1);if(c==='nx')lbGo(1)});
lb.addEventListener('touchstart',function(e){lbX=e.touches[0].clientX});
lb.addEventListener('touchend',function(e){var d=e.changedTouches[0].clientX-lbX;if(Math.abs(d)>50)lbGo(d<0?1:-1)});
document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;if(e.key==='Escape')lbClose();if(e.key==='ArrowLeft')lbGo(-1);if(e.key==='ArrowRight')lbGo(1)});
document.addEventListener('click',function(e){var b=e.target.closest('.filter-btn'),p=e.target.closest('.pill');var t=e.target.closest('.p-item');
 if(t){lbL=[].slice.call(t.parentNode.querySelectorAll('.p-item:not(.hide)'));lbI=lbL.indexOf(t);lbShow();lb.classList.add('on');document.body.style.overflow='hidden'}
 if(b){document.querySelectorAll('.filter-btn').forEach(function(x){x.classList.remove('active')});b.classList.add('active');document.querySelectorAll('#pgrid .p-item').forEach(function(i){i.classList.toggle('hide',b.dataset.cat!=='all'&&i.dataset.cat!==b.dataset.cat)})}
 if(p){document.querySelectorAll('.pill').forEach(function(x){x.classList.remove('active')});p.classList.add('active')}});
var bf=$('bookForm');if(bf)bf.addEventListener('submit',function(e){e.preventDefault();var g=function(i){return $(i).value.trim()},t=document.querySelector('.pill.active'),
 m='Hello '+C.site.name+'! I would like to book a '+(t?t.dataset.val:'')+' session.\nName: '+g('name')+'\nPhone: '+g('phone')+(g('date')?'\nDate: '+g('date'):'')+(g('loc')?'\nLocation: '+g('loc'):'')+(g('msg')?'\nMessage: '+g('msg'):'');
 window.open('https://wa.me/'+C.site.whatsapp+'?text='+encodeURIComponent(m),'_blank')});
