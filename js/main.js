window.T=function(s){var e=window.__EN;return(document.documentElement.lang==='en'&&e&&e[s])||s};
(function(d){
  // stagger siblings that reveal together
  [].forEach.call(d.querySelectorAll('.rv'),function(el){
    var p=el.parentNode,sib=[].filter.call(p.children,function(c){return c.classList&&c.classList.contains('rv')});
    var i=sib.indexOf(el);if(sib.length>1&&i>0)el.style.setProperty('--d',Math.min(i,4)*80+'ms');
  });
  [].forEach.call(d.querySelectorAll('.decl .ln'),function(l,i){l.style.setProperty('--i',i)});
})(document);
(function(){
  var d=document;
  var rv=[].slice.call(d.querySelectorAll('.rv'));
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)e.target.classList.add('in')})},{rootMargin:'0px 0px -6% 0px',threshold:.05});
    // reset once far outside the screen, so the motion plays again on the way back
    var out=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting&&!d.documentElement.classList.contains('printing'))e.target.classList.remove('in')})},{rootMargin:'30% 0px 30% 0px',threshold:0});
    rv.forEach(function(el){io.observe(el);out.observe(el)});
  }else rv.forEach(function(el){el.classList.add('in')});
  var links=[].slice.call(d.querySelectorAll('.bar nav a'));
  var targets=links.map(function(a){return d.querySelector(a.getAttribute('href'))});
  function spy(){
    var y=window.scrollY+window.innerHeight*.4,cur=-1;
    targets.forEach(function(t,i){if(t&&t.offsetTop<=y)cur=i});
    links.forEach(function(a,i){a.classList.toggle('on',i===cur)});
  }
  window.addEventListener('scroll',spy,{passive:true});spy();

  // scroll progress bar (colour follows current project)
  var pb=d.querySelector('.prog i');
  function prog(){
    var h=d.documentElement,max=h.scrollHeight-window.innerHeight;
    if(pb)pb.style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+'%';
    var y=window.scrollY+window.innerHeight*.4,cur=-1;
    targets.forEach(function(t,i){if(t&&t.offsetTop<=y)cur=i});
    if(pb&&cur>=0)pb.style.setProperty('--pc',getComputedStyle(links[cur]).getPropertyValue('--c')||'#1a1a1a');
  }
  window.addEventListener('scroll',prog,{passive:true});prog();
  // cover title: letters pop in
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    [].forEach.call(d.querySelectorAll('.cover h1'),function(h1){
      var t=h1.textContent;h1.setAttribute('aria-label',t);h1.textContent='';
      t.split('').forEach(function(c,i){var s=d.createElement('span');s.className='ch';s.setAttribute('aria-hidden','true');s.style.setProperty('--i',i);s.textContent=c===' '?'\u00a0':c;h1.appendChild(s)});
    });
  }
  var lb=d.getElementById('lb'),li=lb.querySelector('img');
  function close(){lb.classList.remove('on');li.removeAttribute('src')}
  d.addEventListener('click',function(e){
    var im=e.target.closest&&e.target.closest('figure:not(.flat) img');
    if(im){li.src=im.currentSrc||im.src;li.alt=im.alt;lb.classList.add('on');return}
    if(lb.classList.contains('on'))close();
  });
  d.addEventListener('keydown',function(e){if(e.key==='Escape')close()});
})();

// Pawzzly: personality combination
(function(){
  var d=document,root=d.getElementById('combo');if(!root)return;
  var T={
    P:{n:'Pet pink',c:'#FF6A9E',t:'#fff',f:'Rubik Bubbles · 학교안심 둥근미소',k:['애교스러움','방방']},
    A:{n:'Admire pink',c:'#F4A9BE',t:'#1E1E1E',f:'Lavishly Yours · 210칸타빌레',k:['우아한','고상한']},
    W:{n:'Watch yellow',c:'#FFCB11',t:'#1E1E1E',f:'Monoton · 학교안심 출석부',k:['재주많은','관심유발']},
    L:{n:'Leave yellow',c:'#F9DF77',t:'#1E1E1E',f:'36Dope · Dx핫플레이스',k:['날카로운','날서있는']},
    Y:{n:'Yay! green',c:'#00C972',t:'#fff',f:'Pretty On The Inside · 배달의민족 꾸불림',k:['왔다리갔다리','우당탕']},
    Z:{n:'ZZZ green',c:'#8ED588',t:'#1E1E1E',f:'Solvent · Dain 위글위글',k:['흐물흐물한','늘어진']},
    E:{n:'Extra blue',c:'#01A4EF',t:'#fff',f:'Sudestada · 르네상스 비밀',k:['낙서','자유분방한']},
    B:{n:'Basic blue',c:'#85C3E0',t:'#1E1E1E',f:'FT activica · 12px마루픽셀',k:['틀이 있는','네모-딱딱']}
  };
  var axes=[['P','A'],['W','L'],['Y','Z'],['E','B']],sel=['P','W','Y','E'];
  var word=root.querySelector('.cb-word'),ax=root.querySelector('.cb-axes'),info=root.querySelector('.cb-info');
    var COL={"PWZB": "#FF6A9E", "PWYE": "#FFCB11", "PWYB": "#00C972", "PLYE": "#01A4EF", "PLZB": "#FF6A9E", "PWZE": "#FFCB11", "PLYB": "#00C972", "PLZE": "#01A4EF", "AWYE": "#F4A9BE", "ALYE": "#F9DF77", "AWZB": "#8ED588", "AWYB": "#85C3E0", "AWZE": "#F4A9BE", "ALZE": "#F9DF77", "ALZB": "#8ED588", "ALYB": "#85C3E0"};
  function src(k,g){return 'img/pz-'+g+'-'+k+'.webp'}
  function csrc(){return 'img/pz-combo-'+sel.join('')+'.webp'}
  Object.keys(T).forEach(function(k){(new Image).src=src(k,'g')});
  var st=info.querySelector('.cb-sticker'),kw=info.querySelector('.cb-kw');
  var slots=axes.map(function(p,i){
    var b=d.createElement('button');b.type='button';var im=d.createElement('img');b.appendChild(im);
    b.addEventListener('click',function(){set(i,p[0]===sel[i]?p[1]:p[0])});word.appendChild(b);
    var g=d.createElement('div');g.className='cb-ax';
    p.forEach(function(k){var x=d.createElement('button');x.type='button';x.dataset.k=k;x.innerHTML='<img src="'+src(k,'g')+'" alt="">'+T[k].n;
      x.addEventListener('click',function(){set(i,k)});g.appendChild(x)});
    ax.appendChild(g);return {b:b,im:im,g:g};
  });
  function show(anim){var key=sel.join('');info.style.setProperty('--c',COL[key]);
    st.src=csrc();st.alt='조합 로고 '+sel.map(function(k){return T[k].n}).join(', ');
    kw.innerHTML=sel.map(function(k){return '<li style="--c:'+T[k].c+';--t:'+T[k].t+'">'+T[k].n+'</li>'}).join('');
    if(anim){st.classList.remove('pop');void st.offsetWidth;st.classList.add('pop')}}
  function draw(i,anim){var k=sel[i],s=slots[i];s.im.src=src(k,'g');s.im.alt=T[k].n;s.b.setAttribute('aria-label',T[k].n+', 눌러서 바꾸기');
    [].forEach.call(s.g.children,function(x){x.setAttribute('aria-pressed',x.dataset.k===k)});
    if(anim){s.im.classList.remove('pop');void s.im.offsetWidth;s.im.classList.add('pop')}}
  function set(i,k){if(sel[i]===k)return;sel[i]=k;draw(i,true);show(true)}
  Object.keys(COL).forEach(function(k){(new Image).src='img/pz-combo-'+k+'.webp'});
  sel.forEach(function(_,i){draw(i,false)});show(false);
})();

// RIRA: characters ↔ figures
(function(){
  var g=document.getElementById('chgrid'),b=document.getElementById('chbtn');if(!g)return;
  function tog(){var on=g.classList.toggle('fig');g.setAttribute('aria-pressed',on);if(b)b.textContent=T(on?'Character 보기':'Figure 보기')}
  g.addEventListener('click',tog);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();tog()}});
  if(b)b.addEventListener('click',tog);
})();

// POPOGELA: tap characters to wobble
[].forEach.call(document.querySelectorAll('.cpb'),function(b){
  b.addEventListener('click',function(){b.classList.remove('go');void b.offsetWidth;b.classList.add('go')});
  b.addEventListener('animationend',function(){b.classList.remove('go')});
});

// Motion: YouTube on click, with segment chips
(function(){
  function embed(id,s,e){var q='autoplay=1&rel=0&modestbranding=1'+(s?'&start='+s:'')+(e?'&end='+e:'');return 'https://www.youtube-nocookie.com/embed/'+id+'?'+q}
  function mk(id,s,e,t){var f=document.createElement('iframe');f.src=embed(id,s,e);f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title=t;return f}
  [].forEach.call(document.querySelectorAll('.vid'),function(v){
    var b=v.querySelector('.yt'),id=v.dataset.id,segs=v.querySelectorAll('.seg button');
    function play(s,e){var cur=v.querySelector('iframe,.yt');var f=mk(id,s,e,b.getAttribute('aria-label'));cur.replaceWith(f)}
    b.addEventListener('click',function(){play(b.dataset.start,b.dataset.end)});
    [].forEach.call(segs,function(x){x.addEventListener('click',function(){
      [].forEach.call(segs,function(y){y.setAttribute('aria-pressed',y===x)});play(x.dataset.start,x.dataset.end)})});
  });
})();
// RIRA: my page switcher
(function(){
  var w=document.getElementById('mysw');if(!w)return;
  var bs=w.querySelectorAll('.mys-btns button'),ps=w.querySelectorAll('.phone .ph'),card=w.querySelector('.mys-card');
  var n=w.querySelector('.mys-n'),q=w.querySelector('.mys-q'),lv=w.querySelector('.mys-lv b'),bar=w.querySelector('.mys-lv s');
  var cur=0,timer=null,user=false;
  function go(i){cur=i;var b=bs[i],d=b.dataset;
    w.style.setProperty('--c',d.c);w.style.setProperty('--d',d.d);
    [].forEach.call(bs,function(x){x.setAttribute('aria-pressed',x===b)});
    [].forEach.call(ps,function(p){p.classList.toggle('on',p.dataset.a===d.a)});
    n.textContent=T(d.n);q.textContent='“'+T(d.q)+'”';lv.textContent=d.lv;bar.style.width=Math.min(100,d.lv*2)+'%';
    card.classList.remove('pop');void card.offsetWidth;card.classList.add('pop');}
  [].forEach.call(bs,function(b,i){b.addEventListener('click',function(){user=true;clearInterval(timer);go(i)})});
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce&&'IntersectionObserver' in window){
    new IntersectionObserver(function(es){es.forEach(function(e){
      clearInterval(timer);if(e.isIntersecting&&!user)timer=setInterval(function(){go((cur+1)%bs.length)},3200);
    })},{threshold:.4}).observe(w);
  }
})();

/* RIRA app carousel */
(function(d){
  d.querySelectorAll('.fan').forEach(function(f){
    var it=[].slice.call(f.querySelectorAll('.fs')),n=it.length,half=Math.floor(n/2),cur=0,prev=[],ts=null;
    it.forEach(function(e,i){if(e.classList.contains('hero'))cur=i});
    var ctl=d.createElement('div');ctl.className='fan-ctl';
    var bp=d.createElement('button'),bn=d.createElement('button'),dots=d.createElement('div');
    bp.type=bn.type='button';bp.setAttribute('aria-label','이전 화면');bn.setAttribute('aria-label','다음 화면');bp.textContent='‹';bn.textContent='›';
    dots.className='fan-dots';
    var dt=it.map(function(e,i){var b=d.createElement('button');b.type='button';b.setAttribute('aria-label',(i+1)+'번째 화면');b.addEventListener('click',function(){go(i)});dots.appendChild(b);return b});
    ctl.appendChild(bp);ctl.appendChild(dots);ctl.appendChild(bn);f.parentNode.insertBefore(ctl,f.nextSibling);
    function off(i){var o=((i-cur)%n+n)%n;if(o>half)o-=n;return o}
    function render(){
      it.forEach(function(el,i){
        var o=off(i),old=prev[i];
        if(old!==undefined&&Math.abs(o-old)>half){
          el.style.transition='none';el.style.opacity='0';el.setAttribute('data-o',o);void el.offsetWidth;
          requestAnimationFrame(function(){el.style.transition='';el.style.opacity=''});
        }else el.setAttribute('data-o',o);
        prev[i]=o;
      });
      dt.forEach(function(b,i){b.setAttribute('aria-current',i===cur?'true':'false')});
    }
    function go(i){cur=((i%n)+n)%n;render()}
    bp.addEventListener('click',function(){go(cur-1)});
    bn.addEventListener('click',function(){go(cur+1)});
    f.addEventListener('click',function(e){
      var fs=e.target.closest&&e.target.closest('.fs');if(!fs)return;
      var i=it.indexOf(fs);if(i!==cur){e.stopPropagation();go(i)}
    });
    f.addEventListener('touchstart',function(e){ts=e.touches[0].clientX},{passive:true});
    f.addEventListener('touchend',function(e){if(ts===null)return;var dx=e.changedTouches[0].clientX-ts;ts=null;if(Math.abs(dx)>40)go(cur+(dx<0?1:-1))},{passive:true});
    f.setAttribute('tabindex','0');
    f.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(cur+1);else if(e.key==='ArrowLeft')go(cur-1)});
    it.forEach(function(el,i){prev[i]=off(i)});render();
  });
})(document);

/* section dots inside each project */
(function(d){
  var arts=[].slice.call(d.querySelectorAll('article.pj'));if(!arts.length)return;
  var nav=d.createElement('nav');nav.className='sn';nav.setAttribute('aria-label','프로젝트 섹션');d.body.appendChild(nav);
  var names=['Cover','Overview','Process','Applications','Outcome'],curArt=null,secs=[],as=[];
  function lum(c){var m=c.match(/\d+/g);if(!m)return 0;return (.299*m[0]+.587*m[1]+.114*m[2])/255}
  function build(a){
    curArt=a;secs=[].slice.call(a.querySelectorAll(':scope > section.pg'));nav.innerHTML='';as=[];
    secs.forEach(function(s,i){
      var l=d.createElement('a');l.href='#';l.setAttribute('aria-label',names[i]||('Section '+(i+1)));
      l.innerHTML='<i></i><span>'+(names[i]||'')+'</span>';
      l.addEventListener('click',function(e){e.preventDefault();if(window.__pg)window.__pg.toSection(s);else s.scrollIntoView({behavior:'smooth',block:'start'})});
      nav.appendChild(l);as.push(l);
    });
  }
  function upd(){
    var y=window.innerHeight*.5,art=null;
    arts.forEach(function(a){var r=a.getBoundingClientRect();if(r.top<=y&&r.bottom>y)art=a});
    if(!art){nav.classList.remove('on');return}
    if(art!==curArt)build(art);
    var idx=0;secs.forEach(function(s,i){if(s.getBoundingClientRect().top<=y)idx=i});
    as.forEach(function(l,i){l.classList.toggle('on',i===idx)});
    var bg=getComputedStyle(secs[idx]).backgroundColor,dark=lum(bg)<.5;
    nav.style.setProperty('--snc',dark?'#fff':'#1a1a1a');nav.style.setProperty('--snf',dark?'#1a1a1a':'#fff');
    nav.classList.add('on');
  }
  window.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();
})(document);

/* email: copy on desktop (mailto often does nothing there), normal mailto on touch */
(function(d){
  var t=d.createElement('div');t.className='toast';t.setAttribute('role','status');d.body.appendChild(t);var tm;
  function say(m){t.textContent=m;t.classList.add('on');clearTimeout(tm);tm=setTimeout(function(){t.classList.remove('on')},2400)}
  function copy(s){
    if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(s);
    return new Promise(function(ok,no){try{var a=d.createElement('textarea');a.value=s;a.style.position='fixed';a.style.opacity='0';d.body.appendChild(a);a.select();var r=d.execCommand('copy');d.body.removeChild(a);r?ok():no()}catch(e){no()}});
  }
  d.querySelectorAll('a[href^="mailto:"]').forEach(function(a){
    a.addEventListener('click',function(e){
      if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
      e.preventDefault();var m=a.getAttribute('href').replace('mailto:','').split('?')[0];
      copy(m).then(function(){say(T('이메일 주소를 복사했어요')+'  '+m)},function(){say(m)});
    });
  });
})(document);

/* poster slider: scroll, drag, arrows; flip front/back */
(function(d){
  var tr=d.querySelector('.pst-track');if(!tr)return;
  var items=[].slice.call(tr.querySelectorAll('.pst'));
  var ctl=d.createElement('div');ctl.className='pst-ctl';
  var bp=d.createElement('button'),bn=d.createElement('button');
  bp.type=bn.type='button';bp.textContent='‹';bn.textContent='›';bp.setAttribute('aria-label','이전 포스터');bn.setAttribute('aria-label','다음 포스터');
  ctl.appendChild(bp);ctl.appendChild(bn);tr.parentNode.appendChild(ctl);
  function step(){var a=items[0],b=items[1];return b?b.offsetLeft-a.offsetLeft:a.offsetWidth}
  function upd(){bp.disabled=tr.scrollLeft<4;bn.disabled=tr.scrollLeft>tr.scrollWidth-tr.clientWidth-4}
  bp.addEventListener('click',function(){tr.scrollBy({left:-step(),behavior:'smooth'})});
  bn.addEventListener('click',function(){tr.scrollBy({left:step(),behavior:'smooth'})});
  tr.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();
  // mouse drag
  var down=false,sx=0,sl=0,moved=false;
  tr.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.target.closest('.zm'))return;down=true;moved=false;sx=e.clientX;sl=tr.scrollLeft});
  window.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(Math.abs(dx)>6){moved=true;tr.classList.add('drag')}if(moved)tr.scrollLeft=sl-dx});
  window.addEventListener('pointerup',function(){if(!down)return;down=false;tr.classList.remove('drag')});
  // flip on click / Enter
  items.forEach(function(it){
    it.addEventListener('click',function(e){if(e.target.closest('.zm'))return;if(moved){moved=false;return}it.classList.toggle('flip')});
    it.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();it.classList.toggle('flip')}});
    it.querySelector('.zm').addEventListener('click',function(e){
      e.stopPropagation();
      var lb=d.getElementById('lb'),li=lb&&lb.querySelector('img');if(!li)return;
      var back=it.classList.contains('flip');
      var im=it.querySelector(back?'img.b':'img.f');li.src=im.currentSrc||im.src;li.alt=im.alt;lb.classList.add('on');
    });
  });
})(document);

/* motion thumbnail hover preview (desktop only) */
(function(d){
  if(!window.matchMedia||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  [].forEach.call(d.querySelectorAll('.yt'),function(b){
    var id=b.dataset.id,t=null,f=null;
    b.addEventListener('mouseenter',function(){
      t=setTimeout(function(){
        var s=parseInt(b.dataset.start||'12',10);
        f=d.createElement('iframe');f.className='pv';f.tabIndex=-1;f.setAttribute('aria-hidden','true');
        f.allow='autoplay; encrypted-media';
        f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&mute=1&controls=0&disablekb=1&modestbranding=1&rel=0&playsinline=1&loop=1&playlist='+id+'&start='+s+'&end='+(s+10);
        f.addEventListener('load',function(){setTimeout(function(){f&&f.classList.add('on')},600)});
        b.insertBefore(f,b.firstChild);
      },450);
    });
    b.addEventListener('mouseleave',function(){clearTimeout(t);if(f){f.remove();f=null}});
    b.addEventListener('click',function(){clearTimeout(t);if(f){f.remove();f=null}});
  });
})(document);

/* numbers count up once */
(function(d){
  var w=d.querySelector('.dw');if(!w)return;
  var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bs=[].slice.call(w.querySelectorAll('b[data-n]'));
  function fmt(v,dec){return dec?v.toFixed(dec):Math.round(v).toLocaleString('en-US')}
  var tk=0,frozen=false;
  window.__cntFreeze=function(on){frozen=on;tk++;bs.forEach(function(b){b.textContent=on?fmt(parseFloat(b.dataset.n),+(b.dataset.d||0)):fmt(0,+(b.dataset.d||0))})};
  function run(){if(frozen)return;var my=++tk;bs.forEach(function(b,k){
    var n=parseFloat(b.dataset.n),dec=+(b.dataset.d||0),t0=null,dur=1400+k*90;
    function f(t){if(my!==tk)return;if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,4);b.textContent=fmt(n*e,dec);if(p<1)requestAnimationFrame(f)}
    requestAnimationFrame(f);
  })}
  function zero(){if(frozen)return;tk++;bs.forEach(function(b){b.textContent=fmt(0,+(b.dataset.d||0))})}
  if(rm||!('IntersectionObserver' in window))return;
  zero();
  var o=new IntersectionObserver(function(es){var e=es[es.length-1];if(e.isIntersecting)run();else zero()},{threshold:[0,.35]});o.observe(w);
})(document);
/* PDF — slide capture: records the tab (screen-share prompt), steps through every presentation stop, and writes a PDF of JPEG pages */
(function(d,w){var fsByPdf=false,busy=false;
  w.addEventListener('afterprint',function(){if(fsByPdf&&d.fullscreenElement&&d.exitFullscreen)d.exitFullscreen();fsByPdf=false});
  function wait(ms){return new Promise(function(r){setTimeout(r,ms)})}
  function mkpdf(jpgs,W,H){
    var enc=new TextEncoder(),parts=[],off=0,xref=[],n=jpgs.length;
    function push(u){parts.push(u);off+=u.length}function str(t){push(enc.encode(t))}
    function obj(num,head,stream){xref[num]=off;str(num+' 0 obj\n'+head);if(stream){str('\nstream\n');push(stream);str('\nendstream')}str('\nendobj\n')}
    str('%PDF-1.4\n');
    obj(1,'<< /Type /Catalog /Pages 2 0 R >>');
    var kids=[];for(var i=0;i<n;i++)kids.push((5+3*i)+' 0 R');
    obj(2,'<< /Type /Pages /Count '+n+' /Kids ['+kids.join(' ')+'] >>');
    for(var j=0;j<n;j++){
      var im=3+3*j,ct=4+3*j,pg=5+3*j,jp=jpgs[j];
      obj(im,'<< /Type /XObject /Subtype /Image /Width '+jp.w+' /Height '+jp.h+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+jp.data.length+' >>',jp.data);
      var c=enc.encode('q '+W+' 0 0 '+H+' 0 0 cm /Im0 Do Q');
      obj(ct,'<< /Length '+c.length+' >>',c);
      obj(pg,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+W+' '+H+'] /Resources << /XObject << /Im0 '+im+' 0 R >> >> /Contents '+ct+' 0 R >>');
    }
    var xo=off,total=3+3*n;str('xref\n0 '+total+'\n0000000000 65535 f \n');
    for(var k=1;k<total;k++)str(('0000000000'+xref[k]).slice(-10)+' 00000 n \n');
    str('trailer\n<< /Size '+total+' /Root 1 0 R >>\nstartxref\n'+xo+'\n%%EOF');
    return new Blob(parts,{type:'application/pdf'});
  }
  function printFallback(){
    d.documentElement.classList.add('printing');[].forEach.call(d.querySelectorAll('.rv'),function(e){e.classList.add('in')});
    var el=d.documentElement,ready=w.__pgReady&&w.__pgReady();
    if(!ready&&!d.fullscreenElement&&el.requestFullscreen&&screen.height>=700&&screen.width>=822){
      fsByPdf=true;
      el.requestFullscreen().then(function(){setTimeout(function(){w.print()},1100)},function(){fsByPdf=false;w.print()});
    }else w.print();
  }
  async function capture(){
    var title0=d.title,st=null,stream=null,frames=[];
    try{
      stream=await navigator.mediaDevices.getDisplayMedia({video:{frameRate:15},audio:false,preferCurrentTab:true,selfBrowserSurface:'include',surfaceSwitching:'exclude'});
      var vid=d.createElement('video');vid.muted=true;vid.playsInline=true;vid.srcObject=stream;await vid.play();
      await wait(600);
      st=d.createElement('style');st.textContent='.bar,.sn,.prog,.sc,.cur,.toast,.kh,.ovb,.lang,.ix,.vz,.tip{display:none!important}html{cursor:none!important}';d.head.appendChild(st);
      [].forEach.call(d.querySelectorAll('.rv'),function(e){e.classList.add('in')});
      if(w.__cntFreeze)w.__cntFreeze(true);
      w.scrollTo({top:0,behavior:'instant'});await wait(1500);
      var cv=d.createElement('canvas'),last=-1,guard=0;
      while(guard++<80){
        var y=Math.round(w.scrollY);
        var el=d.elementFromPoint(w.innerWidth/2,w.innerHeight/2);
        var skip=!!(el&&el.closest&&el.closest('.proto,.motion'));
        if(y!==last&&!skip){
          cv.width=vid.videoWidth;cv.height=vid.videoHeight;cv.getContext('2d').drawImage(vid,0,0);
          var blob=await new Promise(function(r){cv.toBlob(r,'image/jpeg',0.9)});
          frames.push({w:cv.width,h:cv.height,data:new Uint8Array(await blob.arrayBuffer())});
          d.title='PDF '+frames.length+'…';
        }
        last=y;
        d.dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true,cancelable:true}));
        await wait(1500);
        if(Math.round(w.scrollY)===y){await wait(600);if(Math.round(w.scrollY)===y)break}
      }
    }finally{
      if(stream)stream.getTracks().forEach(function(t){t.stop()});
      if(st)st.remove();
      if(w.__cntFreeze)w.__cntFreeze(false);
      d.title=title0;
    }
    if(!frames.length)throw new Error('no frames');
    var blob2=mkpdf(frames,w.innerWidth,w.innerHeight),a=d.createElement('a');
    a.href=URL.createObjectURL(blob2);a.download='Seohyun_Portfolio.pdf';d.body.appendChild(a);a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},4000);
  }
  [].forEach.call(d.querySelectorAll('.pdfb'),function(b){b.addEventListener('click',function(){
    if(busy)return;
    var can=!!(w.__pgReady&&w.__pgReady()&&w.isSecureContext&&navigator.mediaDevices&&navigator.mediaDevices.getDisplayMedia&&/Chrome\//.test(navigator.userAgent)&&!/Edg\/|OPR\//.test('')); 
    if(!can){printFallback();return}
    busy=true;
    capture().catch(function(err){if(!(err&&err.name==='NotAllowedError'))printFallback()}).then(function(){busy=false});
  })});
})(document,window);
/* in-page links: scroll, then re-aim while the page settles (lazy images, fonts) */
(function(d,w){
  var bar=function(){return parseFloat(getComputedStyle(d.documentElement).getPropertyValue('--bar'))||0};
  var rm=w.matchMedia&&w.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var watch=null;
  function stop(){if(watch){clearInterval(watch);watch=null}}
  ['wheel','touchstart','keydown'].forEach(function(ev){w.addEventListener(ev,stop,{passive:true})});
  function go(el,smooth){
    stop();
    function y(){var p=w.__pg&&w.__pg.yFor&&w.__pg.yFor(el);if(el.id==='top')p=0;return (p!==null&&p!==undefined)?p:el.getBoundingClientRect().top+w.pageYOffset-bar()+1}
    w.scrollTo({top:y(),behavior:smooth&&!rm?'smooth':'auto'});
    var last=-1,t=0;
    watch=setInterval(function(){
      t+=150;var cur=w.pageYOffset;
      if(Math.abs(cur-last)<1){var diff=y()-cur;if(Math.abs(diff)>3)w.scrollTo({top:y(),behavior:'auto'});else if(t>900)stop()}
      last=cur;if(t>4000)stop();
    },150);
  }
  d.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a)return;
    var id=a.getAttribute('href').slice(1);if(!id)return;
    var el=d.getElementById(id);if(!el)return;
    e.preventDefault();go(el,true);
    if(history.pushState)history.pushState(null,'','#'+id);
  });
  w.addEventListener('popstate',function(){var el=location.hash&&d.getElementById(location.hash.slice(1));if(el)go(el,false)});
  if(location.hash){var el=d.getElementById(location.hash.slice(1));if(el)w.addEventListener('load',function(){go(el,false)})}
})(document,window);
/* logo grid: tap to toggle on touch; annotation legend <-> pin highlight */
(function(d){
  [].forEach.call(d.querySelectorAll('.lg'),function(f){
    f.addEventListener('click',function(){if(!matchMedia('(hover:hover)').matches)f.classList.toggle('on')});
    // desktop: grid turns on only when the cursor is near the centre of the logo
    var st=f.querySelector('.lg-s');
    if(st&&matchMedia('(hover:hover)').matches){
      st.addEventListener('mousemove',function(e){var r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
        f.classList.toggle('on',(x*x)/(.26*.26)+(y*y)/(.3*.3)<=1)});
      st.addEventListener('mouseleave',function(){f.classList.remove('on')});
    }
    f.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();f.classList.toggle('on')}});
  });
  [].forEach.call(d.querySelectorAll('figure.an'),function(f){
    var ps=f.querySelectorAll('.pins li'),ls=f.querySelectorAll('.an-l li');if(!ls.length&&f.parentNode)ls=f.parentNode.querySelectorAll('.an-l li');
    function hi(i,on){if(ps[i])ps[i].classList.toggle('hi',on);if(ls[i])ls[i].classList.toggle('hi',on)}
    [].forEach.call(ls,function(l,i){l.addEventListener('mouseenter',function(){hi(i,true)});l.addEventListener('mouseleave',function(){hi(i,false)})});
  });
})(document);

/* presentation-style paging: arrow keys jump to set positions */
(function(d,w){
  var rm=w.matchMedia&&w.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function barH(){return parseFloat(getComputedStyle(d.documentElement).getPropertyValue('--bar'))||0}
  function top(el){return el.getBoundingClientRect().top+w.scrollY}
  var GAP=20,PADV=36;
  var html=d.documentElement,plan=[],spacers=[],touched=[],planBar=0;
  function desk(){return w.matchMedia('(min-width:821px) and (min-height:700px)').matches}
  function units(){
    return [].map.call(d.querySelectorAll('section.pg'),function(s){
      var t=top(s),b=t+s.offsetHeight,pv=s.previousElementSibling;
      if(!pv&&s.parentNode.classList.contains('pj'))pv=s.parentNode.previousElementSibling;
      if(pv&&pv.classList.contains('bridge'))t=top(pv);
      return {s:s,t:t,b:b};
    });
  }
  function unitOf(s){var t=top(s),b=t+s.offsetHeight,pv=s.previousElementSibling;
    if(!pv&&s.parentNode.classList.contains('pj'))pv=s.parentNode.previousElementSibling;
    if(pv&&pv.classList.contains('bridge'))t=top(pv);return {s:s,t:t,b:b}}
  function vis(e){var cs=getComputedStyle(e);return cs.display!=='none'&&cs.position!=='absolute'&&cs.position!=='fixed'&&e.offsetHeight>0&&!e.classList.contains('gsp')}
  function leaves(el,u,out){
    [].forEach.call(el.children,function(c){
      if(!vis(c))return;
      var r=c.getBoundingClientRect();
      if(r.height<=u-GAP*2||!c.children.length||c.matches('figure,.pstr,.fan,.combo,.mysw,.proto,.lg,.chw,.wya,.chars,.pzsp'))out.push({t:r.top+w.scrollY,b:r.bottom+w.scrollY,e:c});
      else leaves(c,u,out);
    });
    return out;
  }
  function hasBrk(b){return b.l.some(function(e){return e.classList.contains('brk')||!!e.querySelector('.brk')})}
  function bandsOf(s,u){
    var lv=leaves(s,u,[]).sort(function(a,b){return a.t-b.t}),bands=[];
    lv.forEach(function(l){var k=bands[bands.length-1];if(k&&l.t<k.b-2){k.b=Math.max(k.b,l.b);k.l.push(l.e)}else bands.push({t:l.t,b:l.b,l:[l.e]})});
    return bands;
  }
  function set(el,prop,val){touched.push([el,prop]);el.style[prop]=val}
  function clear(){spacers.forEach(function(x){if(x.parentNode)x.parentNode.removeChild(x)});spacers=[];
    touched.forEach(function(t){t[0].style[t[1]]=''});touched=[]}
  function padBottom(s,add){var pb=parseFloat(getComputedStyle(s).paddingBottom)||0;set(s,'paddingBottom',Math.max(0,pb+add)+'px')}
  function firstInDom(list){return list.slice().sort(function(a,b){return a.compareDocumentPosition(b)&4?-1:1})[0]}
  function spacerBefore(leaf){
    var n=leaf,grid=false;
    while(n.parentNode&&!n.parentNode.matches('section,.wrap,body')){
      var ds=getComputedStyle(n.parentNode).display;
      if(ds.indexOf('grid')>-1){grid=true;break}
      if(ds==='block'||ds==='flow-root')break;
      n=n.parentNode;
    }
    var sp=d.createElement('div');sp.className='gsp';sp.setAttribute('aria-hidden','true');
    if(grid)sp.style.gridColumn='1/-1';
    n.parentNode.insertBefore(sp,n);spacers.push(sp);return sp;
  }
  function bandTop(list){return Math.min.apply(null,list.map(function(e){return top(e)}))}
  function nearest(){var y=w.scrollY,b=-1,bd=8;plan.forEach(function(p,i){var dd=Math.abs(p.y-y);if(dd<bd){bd=dd;b=i}});return b}
  function layout(){
    var keep=nearest(),keepS=keep>=0?plan[keep]:null;
    clear();plan=[];
    if(!desk())return;
    html.classList.add('measuring');
    var bar=barH(),vh=w.innerHeight,u=vh-bar;planBar=bar;
    [].forEach.call(d.querySelectorAll('section.pg'),function(s){
      var x=unitOf(s),h=x.b-x.t;
      if(s.classList.contains('intro')){plan.push({y:0,s:s,k:0});return}
      if(s.classList.contains('swap')){plan.push({y:x.t-bar,s:s,k:0});plan.push({y:x.t-bar+u,s:s,k:1});return}
      if(s.classList.contains('cover')){
        var img=s.querySelector('.kv img');
        if(img){set(img,'height',Math.max(220,img.offsetHeight+(u-h))+'px');x=unitOf(s)}
        if(x.b-x.t!==u)padBottom(s,u-(x.b-x.t));
        plan.push({y:x.t-bar,s:s,k:0});return;
      }
      var ovEl=s.querySelector('.ov');
      if(ovEl&&h<=u+4){plan.push({y:x.t-bar-(u-h)/2,s:s,k:0,ov:[x.t,x.b]});return}  // overview pages keep their own short size
      if(h<=u+4){
        var ft=(s.classList.contains('about')&&d.querySelector('footer.end'))?d.querySelector('footer.end').offsetHeight:0;
        padBottom(s,u-h-ft);plan.push({y:x.t-bar,s:s,k:0});return;
      }
      var bands=bandsOf(s,u),groups=[],i=0,P=x.t,k0=0;
      if(ovEl){
        // a long overview section: the overview itself stays a short, centred block; the rest become full slides after it
        var io=0;bands.forEach(function(bd,n){bd.l.forEach(function(e){if(e===ovEl||e.contains(ovEl)||ovEl.contains(e))io=n})});
        var pt=parseFloat(getComputedStyle(s).paddingTop)||0,bt=x.t,bb=bands[io].b+pt;
        plan.push({y:bt-bar-(u-(bb-bt))/2,s:s,k:0,ov:[bt,bb]});
        i=io+1;P=bb-u;k0=1;groups.length=0;
      }
      var first=!ovEl;
      while(i<bands.length){
        var st=first?P:bands[i].t,lim=first?u-2:u-PADV*2,j=i;
        while(j+1<bands.length&&bands[j+1].b-st<=lim&&!hasBrk(bands[j+1]))j++;
        if(!first&&groups.length&&bands[j].b-bands[i].t<120&&j===bands.length-1&&!hasBrk(bands[i])){groups[groups.length-1].j=j;break}  // tiny tail joins the last screen
        groups.push({i:i,j:j,first:first});i=j+1;first=false;
      }
      groups.forEach(function(g,n){
        var k=n+k0;
        var ent={y:P+k*u-bar,s:s,k:k};plan.push(ent);
        if(g.first)return;
        var list=[];for(var q=g.i;q<=g.j;q++)list=list.concat(bands[q].l);
        var lead=bands[g.i].l,H=0;
        var sp=spacerBefore(firstInDom(lead));
        for(var it=0;it<3;it++){
          var t0=bandTop(lead),b0=Math.max.apply(null,list.map(function(e){return top(e)+e.offsetHeight}));H=b0-t0;
          var want=P+k*u+Math.max(Math.min(PADV,(u-H)/2),(u-H)/2,4),diff=want-t0;
          if(Math.abs(diff)<1)break;
          var cur=(parseFloat(sp.style.height)||0)+(parseFloat(sp.style.marginTop)||0)+diff;
          sp.style.height=Math.max(0,cur)+'px';sp.style.marginTop=Math.min(0,cur)+'px';
        }
        ent.sp=sp;ent.c=want-(P+k*u);ent.nx=sp.nextElementSibling;
      });
      x=unitOf(s);var ft2=(s.classList.contains('about')&&d.querySelector('footer.end'))?d.querySelector('footer.end').offsetHeight:0;var need=P+(groups.length+k0)*u-x.b-ft2,pb0=parseFloat(getComputedStyle(s).paddingBottom)||0;padBottom(s,need);if(pb0+need<0)set(s,'marginBottom',(pb0+need)+'px');
    });
    html.classList.remove('measuring');
    if(w.__ovUpd)setTimeout(w.__ovUpd,0);
    if(keepS){for(var z=0;z<plan.length;z++)if(plan[z].s===keepS.s&&plan[z].k===keepS.k){w.scrollTo(0,plan[z].y);break}}
  }
  var lt=0;function relayout(){clearTimeout(lt);lt=setTimeout(layout,120)}
  w.addEventListener('resize',relayout);
  d.addEventListener('fullscreenchange',relayout);
  w.addEventListener('load',layout);
  if(d.fonts&&d.fonts.ready)d.fonts.ready.then(relayout);
  [].forEach.call(d.querySelectorAll('img'),function(im){if(!im.complete)im.addEventListener('load',relayout)});
  // desktop slides need real image sizes: fetch the rest right after the first screen is ready
  if(desk())w.addEventListener('load',function(){[].forEach.call(d.querySelectorAll('img[loading="lazy"]'),function(im){im.addEventListener('load',relayout);im.loading='eager'})});
  if(d.readyState!=='loading')layout();else d.addEventListener('DOMContentLoaded',layout);
  // PDF: one page per presentation stop (same grouping as the arrow keys)
  var pgSaved=[],pgClones=[],pgOn=false;
  function pgSet(el,prop,val){pgSaved.push([el,prop,el.style.getPropertyValue(prop),el.style.getPropertyPriority(prop)]);el.style.setProperty(prop,val,'important')}
  function unitStart(s){var pv=s.previousElementSibling;if(!pv&&s.parentNode.classList.contains('pj'))pv=s.parentNode.previousElementSibling;return(pv&&pv.classList.contains('bridge'))?pv:s}
  function vis(el){return getComputedStyle(el).display!=='none'}
  function prevSec(el){
    var s=el;if(el.classList.contains('bridge')){var n=el.nextElementSibling;s=n&&(n.classList.contains('pg')?n:n.querySelector('.pg'))}
    if(!s)return null;
    var all=[].slice.call(d.querySelectorAll('.pg')),i=all.indexOf(s);
    for(var j=i-1;j>=0;j--){if(vis(all[j]))return all[j]}return null}
  function topOf(el){return el.getBoundingClientRect().top+w.pageYOffset}
  function skipped(p){var lead=p.nx||p.s;return !!(lead.closest&&(lead.closest('.proto')||lead.closest('.motion')))||(lead.classList&&(lead.classList.contains('proto')||lead.classList.contains('motion')))}
  w.__pgPrep=function(){
    if(pgOn)return true;
    if(!desk()||!plan.length)return false;
    var bar=planBar,H=w.innerHeight,u=H-bar,bad=[];
    var st=d.getElementById('pgsz');if(!st){st=d.createElement('style');st.id='pgsz';d.head.appendChild(st)}
    var PH=H;st.textContent='@page{size:'+w.innerWidth+'px '+PH+'px;margin:0}';
    [].forEach.call(d.querySelectorAll('.rv'),function(e){e.classList.add('in')});
    if(w.__cntFreeze)w.__cntFreeze(true);
    var hs=[].map.call(d.querySelectorAll('.pg,.intro'),function(s){return[s,s.getBoundingClientRect().height,s.classList.contains('swap')]});
    html.classList.add('slidepdf');pgOn=true;
    hs.forEach(function(x){if(!x[2])pgSet(x[0],'min-height',x[1]+'px')});
    void d.body.offsetHeight;
    [].forEach.call(d.querySelectorAll('.pg.cover .kv img'),function(im){var h=im.getBoundingClientRect().height;if(h>100)pgSet(im,'height',(h-8)+'px')});
    var pageNo=0;
    plan.forEach(function(p,i){
      if(i===0){pageNo=1;return}
      if(skipped(p)){
        if(p.sp){pgSet(p.sp,'display','none');var sc=p.s.closest('.pg');if(sc){pgSet(sc,'padding-bottom','0px');pgSet(sc,'min-height','0px');var wr=sc.querySelector(':scope>.wrap');if(wr)pgSet(wr,'padding-bottom','0px')}}
        else if(p.s.classList.contains('motion')){var us=unitStart(p.s);if(us!==p.s)pgSet(us,'display','none');pgSet(p.s,'display','none')}
        return;
      }
      var target=pageNo*PH;pageNo++;
      if(p.sp){
        var nx=p.nx||p.sp.nextElementSibling;
        pgSet(p.sp,'height','0px');pgSet(p.sp,'margin','0');
        var need=target+bar+(p.c||0)-topOf(nx);
        if(need<-1)bad.push(i+':'+Math.round(need));
        pgSet(p.sp,'height',Math.max(0,need)+'px');
        if(need<0&&need>-90)pgSet(p.sp,'margin-top',need+'px');
        return;
      }
      if(p.s.classList.contains('swap')&&p.k===1){
        var b=p.s.querySelector('.swp-b'),wr0=p.s.querySelector('.wrap'),sw=p.s.querySelector('.swp');if(!b||!wr0||!sw)return;
        var off=topOf(wr0.firstElementChild)-topOf(p.s),first=null;
        [].slice.call(wr0.children).forEach(function(c){if(c===sw||c.contains(sw))return;var cl=c.cloneNode(true);cl.classList.add('pgclone');sw.insertBefore(cl,b);pgClones.push(cl);if(!first)first=cl});
        var t0=first||b,n2=target+bar+off-topOf(t0);if(n2<-1)bad.push(i+':'+Math.round(n2));
        pgSet(t0,'margin-top',n2+'px');return;
      }
      if(p.k!==0)return;
      var start=unitStart(p.s),pv=prevSec(start);
      var extra=p.ov?Math.max(0,(u-(p.ov[1]-p.ov[0]))/2):0;
      var need2=target+(start!==p.s?topOf(p.s)-topOf(start):bar)+extra-topOf(p.s);
      if(need2<-1)bad.push(i+':'+Math.round(need2));
      if(pv&&need2>0){var fl=d.createElement('div');fl.className='pgclone';fl.setAttribute('aria-hidden','true');fl.style.cssText='height:'+need2+'px;background:'+getComputedStyle(pv).backgroundColor+';margin:0;padding:0;border:0';pv.parentNode.insertBefore(fl,pv.nextSibling);pgClones.push(fl)}
      else if(need2>0){pgSet(start,'margin-top',need2+'px')}
      else if(need2<-1&&need2>-90){pgSet(start,'margin-top',need2+'px')}
    });
    w.__pgBad=bad;w.__pgPages=pageNo;
    return true;
  };
  w.__pgPost=function(){
    if(!pgOn)return;
    for(var i=pgSaved.length-1;i>=0;i--){var s=pgSaved[i];if(s[2])s[0].style.setProperty(s[1],s[2],s[3]);else s[0].style.removeProperty(s[1])}
    pgClones.forEach(function(c){if(c.parentNode)c.parentNode.removeChild(c)});pgClones=[];
    pgSaved=[];var st=d.getElementById('pgsz');if(st)st.textContent='';
    if(w.__cntFreeze)w.__cntFreeze(false);
    html.classList.remove('slidepdf');pgOn=false;
  };
  w.addEventListener('beforeprint',function(){w.__pgPrep()});
  w.addEventListener('afterprint',function(){w.__pgPost();html.classList.remove('printing')});
  // two-state section (table -> flow) follows the scroll
  var sw=[].slice.call(d.querySelectorAll('.pg.swap'));
  function swapUpd(){var bar=barH(),u=w.innerHeight-bar;sw.forEach(function(s){var r=s.getBoundingClientRect();s.classList.toggle('alt',desk()&&(bar-r.top)/u>.5)})}
  w.addEventListener('scroll',swapUpd,{passive:true});swapUpd();
  // overview stops: everything outside the short block is frosted
  var ob=d.createElement('div'),ot=d.createElement('div');ob.className='ovb';ot.className='ovb';ob.setAttribute('aria-hidden','true');ot.setAttribute('aria-hidden','true');
  d.body.appendChild(ot);d.body.appendChild(ob);
  function ovUpd(){
    var y=w.scrollY,bar=barH(),vh=w.innerHeight,hit=null,best=1e9;
    for(var i=0;i<plan.length;i++){var p=plan[i];if(p.ov){var dd=Math.abs(p.y-y);if(dd<best){best=dd;hit=p}}}
    var range=(vh-bar)*.45;
    if(!hit||!desk()||best>range){ot.style.opacity=ob.style.opacity=0;return}
    var t=1-best/range;t=t*t*(3-2*t);                      // smooth ease while approaching the stop
    var a=hit.ov[0]-y,b=hit.ov[1]-y;
    ot.style.top=bar+'px';ot.style.height=Math.max(0,a-bar)+'px';
    ob.style.top=b+'px';ob.style.height=Math.max(0,vh-b)+'px';
    ot.style.opacity=ob.style.opacity=t;
  }
  w.addEventListener('scroll',ovUpd,{passive:true});w.addEventListener('resize',ovUpd);w.__ovUpd=ovUpd;
  function unitStops(x,bar,vh){
    var u=vh-bar,h=x.b-x.t,res=[];
    if(x.s.classList.contains('intro')){res.push(0);return res}
    if(h<=u+4){res.push(x.t-bar-(u-h)/2);return res}
    var bands=bandsOf(x.s,u),i=0;
    while(i<bands.length){var st=bands[i].t-GAP,j=i;while(j+1<bands.length&&bands[j+1].b-st<=u-4)j++;res.push(Math.max(x.t-bar,st-bar));i=j+1}
    return res;
  }
  function stops(){
    var vh=w.innerHeight,bar=barH(),max=d.documentElement.scrollHeight-vh,all=[];
    if(plan.length)all=plan.map(function(p){return p.y});
    else units().forEach(function(x){unitStops(x,bar,vh).forEach(function(p){all.push(p)})});
    all=all.map(function(p){return Math.max(0,Math.min(max,Math.round(p)))}).sort(function(a,b){return a-b});
    all.unshift(0);if(max-all[all.length-1]>120)all.push(max);var out=[];all.forEach(function(p){if(!out.length||p-out[out.length-1]>=30)out.push(p)});return out;
  }
  w.__pgReady=function(){return desk()&&plan.length>0};w.__pgRaw=function(){return plan};w.__pgStops=stops;w.__pgPlan=function(){return plan.map(function(p){return [Math.round(p.y),(p.s.closest('article')||p.s).id,(p.s.querySelector('.tag')||{}).textContent,p.k]})};
  function yFor(el){
    var s=el.matches('section.pg')?el:(el.querySelector('section.pg')||el.closest('section.pg'));if(!s)return null;
    for(var i=0;i<plan.length;i++)if(plan[i].s===s)return plan[i].y;
    return null;
  }
  var raf=0,target=null;
  function cancel(){if(raf){cancelAnimationFrame(raf);raf=0}target=null}
  function to(y){
    var from=w.scrollY;
    if(rm||Math.abs(y-from)<2){w.scrollTo(0,y);return}
    cancel();target=y;
    var dur=Math.min(760,340+Math.abs(y-from)*.18),t0=null;
    function f(t){
      if(t0===null)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,4);
      w.scrollTo(0,from+(y-from)*e);
      if(p<1)raf=requestAnimationFrame(f);else{raf=0;target=null}
    }
    raf=requestAnimationFrame(f);
  }
  function step(dir){
    var st=stops(),y=target!==null?target:w.scrollY,n;
    if(dir>0){for(var i=0;i<st.length;i++)if(st[i]>y+6){n=st[i];break}}
    else{for(var j=st.length-1;j>=0;j--)if(st[j]<y-6){n=st[j];break}}
    if(n!==undefined)to(n);
  }
  w.__pg={
    yFor:yFor,
    toSection:function(s){var y=yFor(s);if(y===null){var x=unitOf(s);y=unitStops(x,barH(),w.innerHeight)[0]}
      to(Math.max(0,Math.min(d.documentElement.scrollHeight-w.innerHeight,Math.round(y))))}
  };
  ['wheel','touchstart'].forEach(function(ev){w.addEventListener(ev,cancel,{passive:true})});
  var hint=d.createElement('div');hint.className='kh';hint.setAttribute('aria-hidden','true');
  hint.innerHTML='<kbd>←</kbd><kbd>→</kbd> <kbd>↑</kbd><kbd>↓</kbd> 키로 넘기기<s></s><kbd>F</kbd> 전체화면<s></s><kbd>M</kbd> 목차';
  var fine=w.matchMedia&&w.matchMedia('(hover:hover) and (pointer:fine)').matches;
  if(fine){d.body.appendChild(hint);setTimeout(function(){hint.classList.add('on')},1200);setTimeout(hide,9000)}
  function hide(){hint.classList.remove('on')}
  d.addEventListener('keydown',function(e){
    if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey)return;
    var t=e.target,k=e.key;
    if(t&&t.closest&&t.closest('input,textarea,select,iframe,[contenteditable="true"]'))return;
    var lb=d.getElementById('lb');if(lb&&lb.classList.contains('on'))return;
    var hz=(k==='ArrowLeft'||k==='ArrowRight');
    if(hz&&t&&t.closest&&t.closest('.fan'))return;            // carousel keeps its own arrows
    if(k===' '&&t&&t.closest&&t.closest('button,a,[tabindex]'))return;
    var dir=0;
    if(k==='ArrowDown'||k==='ArrowRight'||k==='PageDown'||(k===' '&&!e.shiftKey))dir=1;
    else if(k==='ArrowUp'||k==='ArrowLeft'||k==='PageUp'||(k===' '&&e.shiftKey))dir=-1;
    else if(k==='Home'){e.preventDefault();to(0);hide();return}
    else if(k==='End'){e.preventDefault();to(d.documentElement.scrollHeight-w.innerHeight);hide();return}
    else if(k==='f'||k==='F'||e.code==='KeyF'){
      if(d.fullscreenElement)d.exitFullscreen();else if(d.documentElement.requestFullscreen)d.documentElement.requestFullscreen();
      hide();return;
    }
    if(!dir)return;
    e.preventDefault();hide();step(dir);
  });
})(document,window);

/* embedded prototypes must not steal keyboard focus unless the visitor is using them */
(function(d,w){
  w.addEventListener('blur',function(){setTimeout(function(){
    var a=d.activeElement;if(a&&a.tagName==='IFRAME'&&!a.matches(':hover')){a.blur();w.focus()}
  },0)});
  w.addEventListener('load',function(){var a=d.activeElement;if(a&&a.tagName==='IFRAME'){a.blur();w.focus()}});
})(document,window);

/* star cursor + project index (desktop with a mouse only) */
(function(d,w){
  var fine=w.matchMedia&&w.matchMedia('(hover:hover) and (pointer:fine)').matches;
  if(!fine)return;
  var rm=w.matchMedia&&w.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var P4='M12 0C12.85 7.7 16.3 11.15 24 12C16.3 12.85 12.85 16.3 12 24C11.15 16.3 7.7 12.85 0 12C7.7 11.15 11.15 7.7 12 0Z',P4L='M12 0C12.4 8.6 15.4 11.6 24 12C15.4 12.4 12.4 15.4 12 24C11.6 15.4 8.6 12.4 0 12C8.6 11.6 11.6 8.6 12 0Z';
  function st(cx,cy,k,a,d,n){return '<g class="'+n+'" style="transform-origin:'+cx+'px '+cy+'px"><path d="'+d+'" transform="translate('+cx+' '+cy+') rotate('+a+') scale('+k+') translate(-12 -12)"/></g>'}
  var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+P4+'" fill="#fff"/></svg>';
  var BURST='<svg viewBox="0 0 72 72" aria-hidden="true" fill="#FF6A9E">'+st(34,38,1.5,-22,P4L,'b0')+st(14,16,.55,-10,P4L,'b1')+st(58,28,.42,10,P4L,'b2')+st(45,62,.5,-6,P4L,'b3')+'</svg>';
  var c=d.createElement('div');c.className='sc';c.setAttribute('aria-hidden','true');c.innerHTML='<i>'+STAR+'</i><u>'+BURST+'</u>';d.body.appendChild(c);
  var html=d.documentElement,seen=false,x=0,y=0;
  html.classList.add('sc-on');
  function mv(e){x=e.clientX;y=e.clientY;c.style.transform='translate3d('+x+'px,'+y+'px,0)';
    if(!seen){seen=true;c.classList.add('on')}
    var t=e.target,hot=t&&t.closest&&t.closest('a,button,[tabindex]:not([tabindex="-1"]),.pst,.fan .fs,.chgrid,.cb-word,figure img,summary,label');
    c.classList.toggle('hot',!!hot)}
  d.addEventListener('mousemove',mv,{passive:true});
  d.addEventListener('mouseleave',function(){c.classList.remove('on');seen=false});
  d.addEventListener('mouseenter',function(e){mv(e)});
  w.addEventListener('blur',function(){c.classList.remove('on');seen=false});
  d.addEventListener('mousedown',function(){c.classList.add('dn')});
  d.addEventListener('mouseup',function(){c.classList.remove('dn')});
  function spark(){
    if(rm)return;
    c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');
  }
  d.addEventListener('click',spark,true);
  c.addEventListener('animationend',function(e){if(e.target===c.querySelector('u'))c.classList.remove('pop')});

  /* project index: M opens, 1-6 jumps */
  var V='?v=67';
  var P=[['wyds','What You Don’t See','img/wy-cover.webp'],['pawzzly','Pawzzly','img/pz-cover.webp'],['rira','RIRA','img/ri-app-flow-poster.webp'],['popogela','POPOGELA','img/po-cover2.webp'],['motion','Motion Graphics','img/mo-thumb-01.jpg'],['about','About',null]];
  var PV={pawzzly:'img/pz-motion.mp4',rira:'img/ri-app-flow.mp4'};
  var PS={motion:['img/mo-thumb-01.jpg','img/mo-thumb-02.jpg','img/mo-thumb-03.jpg','img/mo-thumb-04.jpg','img/mo-thumb-05.jpg']};
  function tag(id){var e=d.querySelector('.idx a[href="#'+id+'-top"] em')||d.querySelector('.idx a[href="#'+id+'"] em');return e?e.textContent:''}
  var TAG={about:'감각과 위트로 보이게 만듭니다'};
  var bar=d.querySelector('.bar nav');
  var ix=d.createElement('div');ix.className='ix';ix.setAttribute('role','dialog');ix.setAttribute('aria-label','프로젝트 목차');
  var h='<div class="ix-in"><div class="ix-t">PROJECTS<span>숫자 키로 바로 이동 · M 또는 Esc로 닫기</span></div><div class="ix-g">';
  P.forEach(function(p,i){
    var link=bar&&bar.querySelector('a[href="#'+p[0]+'"]'),col=link?link.style.getPropertyValue('--c'):'#1a1a1a',cf=link?link.style.getPropertyValue('--cf'):'#fff';
    var img=p[2];
    if(!img){var im=d.querySelector('#'+p[0]+' .kv img, #'+p[0]+' .cover img');if(im)img=im.getAttribute('src')}
    var tg=tag(p[0])||TAG[p[0]]||'';
    h+='<a href="#'+p[0]+'" data-i="'+i+'" data-k="'+p[0]+'" class="'+(img?'':'nt')+'" style="--c:'+col+';--cf:'+cf+';--i:'+i+'">'+(img?'<img class="ixi" src="'+img+'" alt="" loading="lazy">':'')+'<em>0'+(i+1)+'</em><b>'+p[1]+'</b>'+(tg?'<span class="ixd">'+tg+'</span>':'')+'</a>';
  });
  ix.innerHTML=h+'</div></div>';d.body.appendChild(ix);
  /* hover preview: tilt toward pointer + video / slideshow on the cards that have one */
  var fineP=w.matchMedia&&w.matchMedia('(hover:hover) and (pointer:fine)').matches,rmP=w.matchMedia&&w.matchMedia('(prefers-reduced-motion:reduce)').matches;
  if(fineP)[].forEach.call(ix.querySelectorAll('a[data-k]'),function(a){
    var k=a.getAttribute('data-k'),vid=null,sl=null,tm=null,si=0;
    a.addEventListener('mousemove',function(e){
      if(rmP)return;var r=a.getBoundingClientRect();
      a.style.setProperty('--tx',((e.clientX-r.left)/r.width-.5)*-14);a.style.setProperty('--ty',((e.clientY-r.top)/r.height-.5)*-10);
    });
    a.addEventListener('mouseenter',function(){
      if(PV[k]&&!rmP){
        if(!vid){vid=d.createElement('video');vid.className='ixv';vid.muted=true;vid.loop=true;vid.playsInline=true;vid.preload='auto';vid.setAttribute('aria-hidden','true');vid.src=PV[k]+V;a.insertBefore(vid,a.querySelector('em'))}
        vid.currentTime=0;var p=vid.play();if(p&&p.catch)p.catch(function(){});a.classList.add('pv');
      }
      if(PS[k]&&!rmP){
        if(!sl){sl=d.createElement('img');sl.className='ixm';sl.alt='';a.insertBefore(sl,a.querySelector('em'))}
        si=0;(function step(){sl.src=PS[k][si%PS[k].length];sl.classList.add('on');si++;tm=setTimeout(step,650)})();
      }
    });
    a.addEventListener('mouseleave',function(){
      a.style.setProperty('--tx',0);a.style.setProperty('--ty',0);
      if(vid){vid.pause();a.classList.remove('pv')}
      if(sl){clearTimeout(tm);sl.classList.remove('on')}
    });
  });
  function open(){
    var cur=-1,best=1e9;P.forEach(function(p,i){var el=d.getElementById(p[0]);if(!el)return;var r=el.getBoundingClientRect(),dd=Math.abs(r.top);if(r.top<=w.innerHeight*.5&&r.bottom>w.innerHeight*.3&&dd<best){best=dd;cur=i}});
    [].forEach.call(ix.querySelectorAll('a'),function(a,i){a.classList.toggle('cur',i===cur)});
    ix.classList.add('on');
  }
  function close(){ix.classList.remove('on')}
  function go(i){
    var el=d.getElementById(P[i][0]);close();if(!el)return;
    if(w.__pg){w.__pg.toSection(el)}else el.scrollIntoView({behavior:'smooth'});
  }
  ix.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-i]');if(a){e.preventDefault();e.stopPropagation();go(+a.getAttribute('data-i'))}else if(!e.target.closest('.ix-g'))close()},true);
  d.addEventListener('keydown',function(e){
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    var t=e.target;if(t&&t.closest&&t.closest('input,textarea,select,[contenteditable="true"]'))return;
    var lb=d.getElementById('lb');if(lb&&lb.classList.contains('on'))return;
    var k=e.key,isOpen=ix.classList.contains('on');
    if(k==='m'||k==='M'||e.code==='KeyM'){e.preventDefault();e.stopImmediatePropagation();isOpen?close():open();return}
    if(isOpen&&k==='Escape'){e.preventDefault();close();return}
    if(k>='1'&&k<='6'){e.preventDefault();e.stopImmediatePropagation();go(+k-1);return}
    if(isOpen&&/^(Arrow|Page|Home|End| )/.test(k)){e.preventDefault();e.stopImmediatePropagation()}
  },true);
})(document,window);

/* video: expand to full screen */
(function(d,w){
  var vs=[].slice.call(d.querySelectorAll('.pzv video,.riv video'));if(!vs.length)return;
  var ICON='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2h4v4M6 14H2v-4M14 2l-5 5M2 14l5-5"/></svg>';
  vs.forEach(function(m){
    var f=m.parentNode,b=d.createElement('button');b.type='button';b.className='vz';b.setAttribute('aria-label','영상 크게 보기');
    b.innerHTML=ICON+'<span>크게 보기</span>';
    b.addEventListener('click',function(e){
      e.preventDefault();e.stopPropagation();
      delete m.dataset.hold;
      var rq=m.requestFullscreen||m.webkitRequestFullscreen;
      if(rq){m.controls=true;var p=rq.call(m);if(p&&p.catch)p.catch(function(){m.controls=false})}
      else if(m.webkitEnterFullscreen){m.webkitEnterFullscreen()}
      var pl=m.play();if(pl&&pl.catch)pl.catch(function(){});
    });
    f.appendChild(b);
  });
  function ex(){if(!d.fullscreenElement&&!d.webkitFullscreenElement)vs.forEach(function(m){m.controls=false})}
  d.addEventListener('fullscreenchange',ex);d.addEventListener('webkitfullscreenchange',ex);
})(document,window);

/* Pawzzly motion video plays only while it is on screen */
(function(d,w){
  var v=[].slice.call(d.querySelectorAll('.pzv video,.riv video'));if(!v.length||!('IntersectionObserver' in w))return;
  var rm=w.matchMedia&&w.matchMedia('(prefers-reduced-motion:reduce)').matches;if(rm)return;
  var io=new IntersectionObserver(function(es){es.forEach(function(e){var m=e.target;if(e.isIntersecting){if(m.dataset.hold)return;var p=m.play();if(p&&p.catch)p.catch(function(){})}else m.pause()})},{threshold:.35});
  v.forEach(function(m){io.observe(m);
  });
})(document,window);

/* auto-hiding top bar (desktop): visible on the first screen, comes back at the top edge */
(function(d,w){
  if(!(w.matchMedia&&w.matchMedia('(min-width:821px) and (hover:hover)').matches))return;
  var html=d.documentElement,bar=d.querySelector('.bar');if(!bar)return;
  var my=-1,near=false;
  function upd(){var off=w.scrollY>40&&!near;html.classList.toggle('bar-off',off)}
  d.addEventListener('mousemove',function(e){my=e.clientY;var bh=bar.offsetHeight||56;
    if(my<=36)near=true;else if(my>bh+28)near=false;upd()},{passive:true});
  d.addEventListener('mouseleave',function(){near=false;upd()});
  w.addEventListener('scroll',upd,{passive:true});
  w.addEventListener('keydown',function(e){if(e.key==='Tab'){near=true;upd()}},true);
  bar.addEventListener('click',function(){var a=d.activeElement;if(a&&bar.contains(a)&&a.blur)a.blur()});
  upd();
})(document,window);

/* loading screen: waits for the page + fonts, then lets the first screen play its entrance */
(function(d,w){
  var html=d.documentElement,ld=d.getElementById('ld');if(!ld){html.classList.remove('ld-on');return}
  if(html.classList.contains('ld-skip')){html.classList.add('ldd');ld.style.display='none';return}
  var p=0,t0=Date.now(),done=false;
  function set(v){p=Math.max(p,v);ld.style.setProperty('--p',p.toFixed(1))}
  var iv=setInterval(function(){set(p+(90-p)*.07)},90);
  function finish(){
    if(done)return;done=true;clearInterval(iv);set(100);try{localStorage.setItem('ldseen',String(Date.now()))}catch(e){}
    var wait=Math.max(0,1000-(Date.now()-t0))+250;
    setTimeout(function(){
      html.classList.add('ldd');html.classList.remove('ld-on');
      [].forEach.call(d.querySelectorAll('.rv.in'),function(e){e.classList.remove('in')});
      void d.body.offsetHeight;
      requestAnimationFrame(function(){requestAnimationFrame(function(){
        [].forEach.call(d.querySelectorAll('.rv'),function(e){var r=e.getBoundingClientRect();if(r.bottom>0&&r.top<w.innerHeight)e.classList.add('in')});
      })});
      setTimeout(function(){ld.style.display='none'},900);
    },wait);
  }
  var loaded=d.readyState==='complete'?Promise.resolve():new Promise(function(r){w.addEventListener('load',r)});
  var fonts=(d.fonts&&d.fonts.ready)?d.fonts.ready:Promise.resolve();
  Promise.all([loaded,fonts]).then(finish);
  setTimeout(finish,9000);
})(document,window);

/* Pawzzly Space: ID card on a lanyard. Drag it, flick it, click to swap card + background */
(function(d,w){
  var box=d.querySelector('.pzb');if(!box)return;
  var sw=box.querySelector('.pzb-sw'),cd=box.querySelector('.pzcd'),im=cd.querySelector('img'),col=box.querySelector('.pzb-c');
  var rm=w.matchMedia&&w.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var cards=[['nabi-f','#F59DBC','Pawzzly iD 카드 나비'],['nabi-b','#F59DBC','나비 카드 뒷면'],['jjang-f','#8CCEF5','Pawzzly iD 카드 짱아'],
             ['jjang-b','#8CCEF5','짱아 카드 뒷면'],['ami-f','#84DFAF','Pawzzly iD 카드 아미'],['ami-b','#84DFAF','아미 카드 뒷면']];
  cards.forEach(function(c){var i=new Image();i.src='img/pz-card-'+c[0]+'.webp?v=67'});
  var n=0,th=0,om=0,t=0,last=0,vis=false,raf=0,lx=null,busy=false,drag=false,moved=0,pth=0;
  function cl(v,m){return Math.max(-m,Math.min(m,v))}
  function frame(ts){
    raf=0;if(!vis)return;
    var dt=Math.min(.04,(ts-(last||ts))/1000);last=ts;t+=dt;
    if(!drag){var K=12,C=1.7;om+=(-K*Math.sin(th)-C*om)*dt;th+=om*dt}
    var idle=rm?0:.01*Math.sin(t*1.25)*(drag?0:1);
    var deg=(th+idle)*57.2958;
    sw.style.transform='rotate('+deg.toFixed(2)+'deg)';
    var ry=cl(om*8,16)+(rm?0:4*Math.sin(t*.9)),rx=cl(Math.abs(om)*2,5)+(rm?0:1.5*Math.sin(t*.7+1));
    cd.style.transform='perspective(900px) rotateY('+ry.toFixed(1)+'deg) rotateX('+rx.toFixed(1)+'deg)';
    cd.querySelector('.pzcd-i').style.setProperty('--gx',(50-th*160-ry*1.6).toFixed(0)+'%');
    raf=requestAnimationFrame(frame);
  }
  function run(){if(!raf&&vis&&!rm){last=0;raf=requestAnimationFrame(frame)}}
  if('IntersectionObserver' in w){new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)run()},{threshold:.15}).observe(box)}else{vis=true;run()}
  function kick(v){om+=v;run()}
  col.addEventListener('mousemove',function(e){
    if(drag)return;
    var r=cd.getBoundingClientRect(),near=e.clientX>r.left-40&&e.clientX<r.right+40&&e.clientY>r.top-40&&e.clientY<r.bottom+40;
    if(lx!==null&&near)kick(cl(-(e.clientX-lx)*.005,.12));
    lx=e.clientX;
  },{passive:true});
  col.addEventListener('mouseleave',function(){lx=null});
  function ang(e){var r=col.getBoundingClientRect();return cl(-Math.atan2(e.clientX-(r.left+r.width/2),e.clientY-r.top),.9)}
  var sx=0,sy=0;
  cd.addEventListener('pointerdown',function(e){
    if(rm)return;drag=true;moved=0;sx=e.clientX;sy=e.clientY;pth=th;cd.classList.add('dr');
    try{cd.setPointerCapture(e.pointerId)}catch(_){}
    om=0;run();
  });
  cd.addEventListener('pointermove',function(e){
    if(!drag)return;
    moved=Math.max(moved,Math.abs(e.clientX-sx)+Math.abs(e.clientY-sy));
    if(moved<6)return;
    var nt=ang(e);om=(nt-th)*30*.4+om*.5;th=nt;
  });
  function up(e){
    if(!drag)return;drag=false;cd.classList.remove('dr');
    om=cl(om,2.5);
    if(moved<6){th=pth;swap();try{cd.blur()}catch(_){}}
  }
  cd.addEventListener('pointerup',up);cd.addEventListener('pointercancel',function(){drag=false;cd.classList.remove('dr')});
  function swap(){
    if(busy)return;busy=true;
    n=(n+1)%cards.length;var c=cards[n];
    kick((Math.random()<.5?-1:1)*.55);
    if(rm){im.src='img/pz-card-'+c[0]+'.webp?v=67';im.alt=c[2];box.style.setProperty('--cb',c[1]);busy=false;return}
    cd.classList.add('pflip');
    box.style.setProperty('--cb',c[1]);
    setTimeout(function(){im.src='img/pz-card-'+c[0]+'.webp?v=67';im.alt=c[2];cd.classList.remove('pflip');cd.classList.add('pfo');
      setTimeout(function(){cd.classList.remove('pfo');busy=false},360)},260);
  }
  if(rm)cd.addEventListener('click',swap);
  cd.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();swap()}});
})(document,window);


/* KR / EN toggle */
(function(d,w){
  var html=d.documentElement,bar=d.querySelector('.bar');if(!bar)return;
  var cur='ko',orig=new WeakMap(),pending=null,spans;
  var b=d.createElement('button');b.type='button';b.className='lang';b.setAttribute('aria-label','Language / 언어');
  b.innerHTML='<span data-l="ko">KR</span><span data-l="en">EN</span>';bar.appendChild(b);spans=[].slice.call(b.querySelectorAll('span'));
  function load(ok,no){
    if(w.__EN)return ok();
    if(pending){pending.push(ok);return}
    pending=[ok];var s=d.createElement('script');s.src='js/en.js?v=67';
    s.onload=function(){var q=pending;pending=null;q.forEach(function(f){f()})};
    s.onerror=function(){pending=null;no()};d.head.appendChild(s);
  }
  function walk(fn){
    var tw=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
      var p=n.parentNode;if(!p||/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(p.nodeName))return NodeFilter.FILTER_REJECT;
      return n.nodeValue.trim()?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
    var n,l=[];while(n=tw.nextNode())l.push(n);l.forEach(fn);
  }
  function toEn(){walk(function(n){var v=n.nodeValue,t=v.trim(),e=w.__EN[t];if(e!==undefined){if(!orig.has(n))orig.set(n,v);n.nodeValue=v.replace(t,function(){return e})}})}
  function toKo(){walk(function(n){if(orig.has(n))n.nodeValue=orig.get(n)})}
  function fin(l,save){
    cur=l;html.lang=l;html.classList.remove('ln-wait');
    spans.forEach(function(s){s.classList.toggle('is-on',s.getAttribute('data-l')===l)});
    b.setAttribute('aria-pressed',l==='en');
    d.title=l==='en'?'Jeon Seohyun — Portfolio':'전서현 — Portfolio';
    if(save){try{localStorage.setItem('lang',l)}catch(e){}}
    w.dispatchEvent(new Event('resize'));setTimeout(function(){w.dispatchEvent(new Event('resize'))},300);
  }
  function set(l,save){
    if(l==='en')load(function(){toEn();fin('en',save)},function(){html.lang='ko';fin('ko',false)});
    else{toKo();fin('ko',save)}
  }
  b.addEventListener('click',function(){set(cur==='en'?'ko':'en',true)});
  var want=html.classList.contains('ln-wait');
  fin('ko',false);
  if(want)set('en',false);
})(document,window);
