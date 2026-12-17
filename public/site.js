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
function drawP(i){drawP0(i);var cd=$('cards');if(cd)cd.innerHTML=(cd.innerHTML||'')+'<a class="lnk" href="/frames">Looking for frames and enlargements? See the rates →</a>'}
function drawP0(i){var v=C.services[i],s=C.site,pr=(C.show||{}).prices!==false,wa='https://wa.me/'+s.whatsapp,tm=lines(v.terms),ad=lines(v.addons);
 T('tabs',M(C.services,function(x,j){return '<button class="tab'+(j===i?' on':'')+'" data-i="'+j+'">'+E(nm(x.category))+' <span>('+x.packages.length+')</span></button>'}));
 T('cards',(v.category==='family'?'<a class="lnk" href="/art-of-family">Looking for a bespoke family experience? Explore The Art of Family →</a>':v.category==='portrait'?'<a class="lnk" href="/classic-men">Classic Men portraits: a dedicated page for men →</a>':'')+'<div class="chd"><h2>'+E(nm(v.category))+'</h2><span class="cnt">'+v.packages.length+' PACKAGES</span></div><p class="mut2">'+E(v.summary)+'</p><div class="cg">'+M(v.packages,function(k){
  var msg='Hi '+s.name+'! I would like to book the '+k.name+' package ('+nm(v.category)+'). Could you share availability and next steps? Thank you!';
  return '<div class="rc'+(k.popular?' pop':'')+'">'+(k.popular?'<span class="badge">★ MOST POPULAR</span>':'')+'<h3>'+E(k.name)+'</h3>'+(pr?'<div class="pr">'+E(k.price)+'</div>':'')+(k.note?'<p class="nt">'+E(k.note)+'</p>':'')+'<ul>'+(k.duration?'<li>'+E(k.duration)+'</li>':'')+M(k.items,function(x){return '<li>'+E(x)+'</li>'})+'</ul><a class="bk" href="'+wa+'?text='+encodeURIComponent(msg)+'" target="_blank" rel="noopener">'+(pr?'Book via WhatsApp':'Enquire via WhatsApp')+'</a></div>'})+'</div>'
  +(tm.length?'<details class="bt"><summary>Booking terms</summary><ul>'+M(tm,function(x){return '<li>'+E(x)+'</li>'})+'</ul>'+(v.category==='wedding'?'<p><a href="/terms">Read the full agreement →</a></p>':'')+'</details>':'')+(pr&&ad.length?'<details class="bt"><summary>Add-on menu</summary>'+M(ad,function(x){var q=x.split(' | ');return q[1]&&q[1].charAt(0)==='/'?'<a class="ar" href="'+E(q[1])+'"><span>'+E(q[0])+'</span><b>See rates →</b></a>':'<div class="ar"><span>'+E(q[0])+'</span><b>'+E(q[1]||'')+'</b></div>'})+'</details>':''))}
function paint(){
 var s=C.site,h=C.hero,a=C.about,sh=C.show||{},ph=C.photos,hp=ph.filter(function(p){return p.home}),wa='https://wa.me/'+s.whatsapp,path=location.pathname.replace(/\/$/,'');
 var br=s.logo?'<img src="'+E(s.logo)+'" alt="'+E(s.name)+'">':E(s.name);
 var A=function(h,t){return '<a href="'+h+'"'+(path===h?' class="on"':'')+'>'+t+'</a>'};
 var colls=A('/art-of-family','The Art of Family')+A('/classic-men','Classic Men')+A('/frames','Frames &amp; Enlargements');
 var lkD=A('/gallery','Gallery')+'<div class="dd"><a href="#" class="ddt'+(path==='/art-of-family'||path==='/classic-men'||path==='/frames'?' on':'')+'">Explore ▾</a><div class="ddm">'+colls+'</div></div>'+A('/about','About')+A('/pricing','Pricing')+A('/contact','Contact');
 var lkM=A('/gallery','Gallery')+colls+A('/about','About')+A('/pricing','Pricing')+A('/contact','Contact');
 var els=[['Instagram',s.instagram&&sl(s.instagram,'https://instagram.com/'),s.instagram&&hdl(s.instagram)],['TikTok',s.tiktok&&sl(s.tiktok,'https://www.tiktok.com/@'),s.tiktok&&hdl(s.tiktok)],['Facebook',s.facebook,'Facebook page'],['WhatsApp',wa,s.phoneDisplay],['Call',s.callNumber&&'tel:'+String(s.callNumber).replace(/\s/g,''),s.callNumber],['Email',s.email&&'mailto:'+s.email,s.email]].filter(function(x){return x[1]});
 if(s.favicon)[].forEach.call(document.querySelectorAll('link[rel=icon],link[rel=apple-touch-icon]'),function(l){l.href=s.favicon});
 T('hd','<div class="nav"><a class="brand" href="/">'+br+'</a><nav class="links">'+lkD+'</nav><button class="burger" aria-label="Menu"><i></i><i></i><i></i></button></div><div class="menu">'+lkM+'</div>');
 var nz=C.newsletter||{},nl=nz.on===false?'':'<div class="nl"><h4>'+E(nz.heading)+'</h4><p>'+E(nz.text)+'</p><form id="nlForm"><input type="email" name="email" placeholder="Your email address" required aria-label="Email address"><input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true"><button class="btn g" type="submit">'+E(nz.button||'Subscribe')+'</button></form><p class="nlm" id="nlm"></p><small>'+E(nz.consent)+'</small></div>';
 T('ft','<div class="wrap"><div class="fg"><div><div class="brand">'+br+'</div><p>'+E(s.tagline)+'</p></div><div><h4>Quick links</h4><p><a href="/gallery">Gallery</a></p><p><a href="/about">About</a></p><p><a href="/pricing">Pricing</a></p><p><a href="/art-of-family">The Art of Family</a></p><p><a href="/classic-men">Classic Men</a></p><p><a href="/frames">Frames &amp; Enlargements</a></p><p><a href="/contact">Contact</a></p><p><a href="/terms">Terms &amp; Agreement</a></p></div><div><h4>Contact</h4>'+M(els,function(x){return '<p><a href="'+E(x[1])+'" target="_blank" rel="noopener">'+E(x[2])+'</a></p>'})+'<p>'+E(s.address)+'</p><p>'+E(s.hours)+'</p></div></div>'+nl+'<p class="cp">© '+new Date().getFullYear()+' '+E(s.name)+'. All rights reserved.</p></div><button class="top" aria-label="Back to top">↑</button>');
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
pages2(s,wa,sh,ph);
}
function cfScale(){var c=$('cf');if(!c)return;var m=c.getBoundingClientRect(),mid=m.left+m.width/2;[].forEach.call(c.children,function(f){var r=f.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-mid)/m.width;f.style.transform='scale('+Math.max(.74,1-d*.5)+')';f.style.opacity=Math.max(.45,1-d*.9)})}
function pages2(s,wa,sh,ph){
 if($('frT')){var fr=C.frames||{},pr0=sh.prices!==false;$('frL').textContent=fr.label||'';$('frT').textContent=fr.title||'';$('frI').textContent=fr.intro||'';
  var fp=fr.photos||[],e3=$('sec-frph');if(e3&&!fp.length)e3.style.display='none';T('frPh',M(fp,function(p){return '<figure class="ph"><img loading="lazy" src="'+E(p.url)+'" alt="Framed portrait"><figcaption>'+E(p.caption)+'</figcaption></figure>'}));
  T('frRows',M(fr.rows,function(r){var msg='Hi '+s.name+'! I would like to order a '+r.size+' portrait frame'+(pr0?' ('+r.price+')':'')+'. Could you share the details and next steps? Thank you!';return '<div class="fr"><span class="sz">'+E(r.size)+'</span>'+(pr0?'<b>'+E(r.price)+'</b>':'<b></b>')+'<a class="btn g sm" href="'+wa+'?text='+encodeURIComponent(msg)+'" target="_blank" rel="noopener">'+(pr0?'Order':'Enquire')+'</a></div>'}));
  T('frN',E(fr.note));T('frC',fr.closing?'<p class="clo">'+E(fr.closing)+'</p>':'')}
 var cp=C.campaign||{},fm=C.family||{},cm=C.classic||{},on=sh.campaign!==false,pr=sh.prices!==false,dis=0;
 var wm=function(t){return wa+'?text='+encodeURIComponent('Hi '+s.name+'! '+t+' Could you share availability and next steps? Thank you!')};
 try{dis=sessionStorage.getItem('cb')}catch(e){}
 if(on&&cp.barText&&!dis){var bar=document.createElement('div');bar.className='cbar';bar.innerHTML='<a href="/art-of-family">📢 '+E(cp.barText)+' →</a><button aria-label="Close">✕</button>';var h0=$('hd');h0.insertBefore(bar,h0.firstChild)}
 var e0=$('sec-camp');if(e0&&!on)e0.style.display='none';
 T('campB','<a class="camp" href="/art-of-family"><img loading="lazy" src="'+E(cp.image)+'" alt=""><div><span class="badge pulse">'+E(fm.badge||'')+'</span><h2>'+E(cp.bannerTitle)+'</h2><p>'+E(cp.bannerText)+'</p><span class="btn g">Explore the collection</span></div></a>');
 T('collS','<div class="cg2"><a class="cc" href="/art-of-family"><img loading="lazy" src="'+E(fm.image)+'" alt=""><div><span class="lab">Collection</span><h3>'+E(fm.title)+'</h3><p>'+E(fm.tagline)+'</p></div></a><a class="cc" href="/classic-men"><img loading="lazy" src="'+E(cm.image)+'" alt=""><div><span class="lab">Collection</span><h3>'+E(cm.title)+'</h3><p>'+E(cm.tagline)+'</p></div></a></div>');
 var card=function(k,ctx){return '<div class="fc">'+(k.popular?'<span class="badge">★ MOST POPULAR</span>':'')+'<h3>'+E(k.name)+'</h3>'+(pr?'<div class="pr">'+E(k.price)+'</div>':'')+(k.note?'<p class="nt">'+E(k.note)+'</p>':'')+'<ul>'+M(k.items,function(x){return '<li>'+E(x)+'</li>'})+'</ul><a class="btn g" href="'+wm('I would like to book the '+k.name+' ('+ctx+').')+'" target="_blank" rel="noopener">'+(pr?'Book via WhatsApp':'Enquire via WhatsApp')+'</a></div>'};
 if($('fTitle')){$('fHero').style.setProperty('--hero-img','url("'+S(fm.image)+'")');$('fBadge').textContent=fm.badge||'';$('fTitle').textContent=fm.title;$('fTag').textContent=fm.tagline;$('fBook').href=wm('I would like to book a family session (The Art of Family).');
  T('fWelcome',M(lines(fm.welcome),function(x){return '<p>'+E(x)+'</p>'}));
  var qi=fm.quoteImage;T('fQuote',qi?'<img src="'+E(qi)+'" alt="The Art of Family">':'');var eq=$('sec-quote');if(eq&&!qi)eq.style.display='none';
  var cf=$('cf');T('cf',M(fm.photos,function(p){return '<figure class="ph"><img loading="lazy" src="'+E(p.url)+'" alt="Family portrait"><figcaption>'+E(p.caption)+'</figcaption></figure>'}));
  var cc=0;cf.addEventListener('load',function(){cfScale();if(!cc&&cf.children[0]){cc=1;var f=cf.children[0];cf.scrollLeft=f.offsetLeft+f.offsetWidth/2-cf.clientWidth/2;cfScale()}},true);cf.addEventListener('scroll',function(){requestAnimationFrame(cfScale);if(cf.scrollLeft>20){var w=$('swh');if(w)w.remove()}},{passive:true});cfScale();
  T('fCols',M(fm.collections,function(k){return card(k,'The Art of Family')}));

  T('fClose','<span class="lab">The Art of Family</span><h2>'+E(fm.closing)+'</h2><a class="btn g" href="'+wm('I would like to book a family session (The Art of Family).')+'" target="_blank" rel="noopener">Book your family session</a>'+(s.instagram?'<p class="mut" style="margin-top:22px">Instagram <a href="'+E(sl(s.instagram,'https://instagram.com/'))+'" target="_blank" rel="noopener" style="color:var(--gold)">'+E(hdl(s.instagram))+'</a></p>':''));
  var ps=fm.posters||[];
  T('fPosters','<div class="pstrip">'+M(ps,function(p){return '<figure class="ph"><img loading="lazy" src="'+E(p.url)+'" alt="Campaign poster"><figcaption>'+E(p.caption)+'</figcaption></figure>'})+(ps.length?'<span class="tapH" aria-hidden="true">👆</span>':'')+'</div>');
  if($('pTitle'))$('pTitle').textContent=fm.joinTitle||'Join the Legacy Project';var pt=$('pTap');if(pt&&!ps.length)pt.style.display='none';
  T('fJoin','<a class="btn g" href="'+wm('I would like to join The Family Legacy Project.')+'" target="_blank" rel="noopener">'+E(fm.joinButton||'Join the Legacy Project')+'</a>');
  var th=document.querySelector('.tapH');if(th)setTimeout(function(){th.remove()},9000);
  if(fm.music){var mb=document.createElement('button'),au=null;mb.className='mus';mb.setAttribute('aria-label','Play music');mb.textContent='♪';document.body.appendChild(mb);
   mb.onclick=function(){if(!au){au=new Audio(fm.music);au.loop=true}if(au.paused){au.play().then(function(){mb.classList.add('on');mb.textContent='❚❚'}).catch(function(){})}else{au.pause();mb.classList.remove('on');mb.textContent='♪'}}}}
 if($('mTitle')){$('cHero').style.setProperty('--hero-img','url("'+S(cm.image)+'")');$('mTitle').textContent=cm.title;$('mTag').textContent=cm.tagline;$('mIntro').textContent=cm.intro;
  var mp=ph.filter(function(p){return p.cat==='men'});T('mEd',M(mp,fig));var e1=$('sec-ed');if(e1&&!mp.length)e1.style.display='none';
  T('mRates',M(cm.packages,function(k){return card(k,'Classic Men')}));
  var pt=C.services.filter(function(v){return v.category==='portrait'})[0],tl=pt?lines(pt.terms):[];T('mTerms',tl.length?'<details class="bt"><summary>Booking terms</summary><ul>'+M(tl,function(x){return '<li>'+E(x)+'</li>'})+'</ul></details>':'');
  T('mClose','<span class="lab">'+E(cm.title)+'</span><h2>'+E(cm.closing)+'</h2><a class="btn g" href="'+wm('I would like to book a Classic Men session.')+'" target="_blank" rel="noopener">Book via WhatsApp</a>')}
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
 var ar=t.closest('.arr');if(ar){var cr=ar.parentNode.querySelector('.cf');cr.scrollBy({left:(ar.classList.contains('l')?-1:1)*cr.clientWidth*.6,behavior:'smooth'})}
 var dt=t.closest('.ddt');if(dt){e.preventDefault();dt.parentNode.classList.toggle('open')}else{[].forEach.call(document.querySelectorAll('.dd.open'),function(x){x.classList.remove('open')})}
 if(t.closest('.pstrip')){var th2=document.querySelector('.tapH');if(th2)th2.remove()}
 var cx=t.closest('.cbar button');if(cx){cx.parentNode.remove();try{sessionStorage.setItem('cb','1')}catch(er){}}
 if(tb){drawP(+tb.dataset.i);history.replaceState(null,'','#'+C.services[+tb.dataset.i].category)}
 if(fb){[].forEach.call(document.querySelectorAll('.fb'),function(x){x.classList.remove('on')});fb.classList.add('on');[].forEach.call(document.querySelectorAll('#gal .ph'),function(i){i.style.display=(fb.dataset.cat==='all'||i.dataset.cat===fb.dataset.cat)?'':'none'})}
 if(f){lbL=[].slice.call(f.parentNode.querySelectorAll('.ph')).filter(function(x){return x.style.display!=='none'});lbI=lbL.indexOf(f);lbShow();lb.classList.add('on');document.body.style.overflow='hidden'}});
var bf=$('bookForm');if(bf)bf.addEventListener('submit',function(e){e.preventDefault();var g=function(i){return $(i).value.trim()},
 m='Hello '+C.site.name+'! I would like to book a '+g('type')+' session.\nName: '+g('name')+'\nPhone: '+g('phone')+(g('date')?'\nDate: '+g('date'):'')+(g('loc')?'\nLocation: '+g('loc'):'')+(g('msg')?'\nMessage: '+g('msg'):'');
 window.open('https://wa.me/'+C.site.whatsapp+'?text='+encodeURIComponent(m),'_blank')});

var lyy=0,setHH=function(){var h=$('hd');if(h)document.documentElement.style.setProperty('--hh',h.offsetHeight+'px')};
var acc=0;
window.addEventListener('scroll',function(){var y=Math.max(0,window.scrollY),dy=y-lyy,b=document.querySelector('.cbar');lyy=y;if(b){if(y<10){b.classList.remove('hide');acc=0}else{if((dy>0)!==(acc>0))acc=0;acc+=dy;if(acc<-14)b.classList.remove('hide');else if(acc>14&&y>80)b.classList.add('hide')}}setHH()},{passive:true});
document.addEventListener('transitionend',setHH);window.addEventListener('resize',setHH);setTimeout(setHH,400);

document.addEventListener('submit',function(e){var f=e.target;if(!f||f.id!=='nlForm')return;e.preventDefault();var m=$('nlm'),nz=(C&&C.newsletter)||{};
 fetch('/api/subscribe',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({email:f.email.value,website:f.website.value})}).then(function(r){return r.json().then(function(j){return[r.ok,j]})}).then(function(x){if(x[0]){m.textContent=nz.success||'Thank you for subscribing.';f.reset()}else m.textContent=x[1].error||'Something went wrong. Please try again.'}).catch(function(){m.textContent='Something went wrong. Please try again.'})});
