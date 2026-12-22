/* Interactive buyer-vs-supplier workflow. Reads data-ig JSON on figure.igx; the PNG stays as the no-script fallback. */
(function(){
  var css='.igw{border:1px solid var(--line,#E4DFD4);border-radius:12px;background:#fff;padding:16px;margin:18px 0;font-size:15.5px;line-height:1.45}'+
  '.igw .tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px}.igw .tab{flex:1 1 120px;border:1.5px solid var(--line,#E4DFD4);background:var(--paper,#FBF9F5);border-radius:8px;padding:8px 10px;cursor:pointer;font:inherit;font-size:14px;font-weight:600;color:var(--ink,#1C2B4A);text-align:left}'+
  '.igw .tab b{display:inline-block;width:22px;height:22px;border-radius:50%;background:var(--ink,#1C2B4A);color:#fff;text-align:center;line-height:22px;font-size:12.5px;margin-right:6px}'+
  '.igw .tab{position:relative;padding-right:24px;transition:transform .15s,box-shadow .15s}.igw .tab:after{content:"\\203A";position:absolute;right:9px;top:50%;transform:translateY(-50%);font-size:18px;opacity:.55}.igw .tab:hover{transform:translateY(-1px);box-shadow:0 2px 6px rgba(0,0,0,.12)}'+
  '@keyframes igp{0%,100%{box-shadow:0 0 0 0 rgba(10,102,194,.0)}50%{box-shadow:0 0 0 4px rgba(10,102,194,.35)}}.igw.hint .tab:not([aria-selected=true]){animation:igp 1.6s ease-in-out 3}'+
  '.igw .prog{font-size:13px;color:var(--muted,#5C6478);margin:-4px 0 10px}.igw .prog i{display:inline-block;width:22px;height:4px;border-radius:2px;background:var(--line,#E4DFD4);margin-right:4px;vertical-align:middle}.igw .prog i.on{background:var(--ink,#1C2B4A)}'+
  '.igw .tab.hot b{background:#ef476f}.igw .tab[aria-selected=true]{border-color:var(--ink,#1C2B4A);background:var(--ink,#1C2B4A);color:#fff}.igw .tab[aria-selected=true] b{background:#fff;color:var(--ink,#1C2B4A)}'+
  '.igw .lanes{display:flex;gap:10px;flex-wrap:wrap}.igw .ln{flex:1 1 240px;border-radius:10px;padding:12px 14px;background:var(--paper,#FBF9F5)}'+
  '.igw .ln.a{border-left:5px solid #8aa9c9}.igw .ln.b{border-left:5px solid var(--gold,#B9862B)}.igw .who{font-size:12px;letter-spacing:.1em;text-transform:uppercase;font-weight:700;color:var(--muted,#5C6478)}'+
  '.igw .ln strong{display:block;font-size:17px;margin:4px 0 2px}.igw .warn{margin-top:10px;font-size:13.5px;color:#b3294d;font-weight:600}'+
  '.igw .nav{display:flex;justify-content:space-between;align-items:center;margin-top:12px;gap:8px;flex-wrap:wrap}.igw .nav button{font:inherit;font-size:14px;border:1.5px solid var(--ink,#1C2B4A);background:#fff;color:var(--ink,#1C2B4A);border-radius:20px;padding:5px 14px;cursor:pointer}'+
  '.igw .nav a{font-size:14px}.igw .hd{font-weight:700;margin-bottom:4px}.igw .ask{color:var(--muted,#5C6478);font-size:14.5px;margin-bottom:12px}.igw .badge{display:inline-block;background:var(--gold,#2ec4b6);color:#fff;font-size:11.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;padding:3px 9px;border-radius:10px;margin-bottom:8px}'+
  '.igw .next{margin-top:12px;padding:10px 14px;border:1px dashed var(--line,#E4DFD4);border-radius:10px;font-size:14.5px}.igw .next b{color:var(--ink,#1C2B4A)}'+
  '.igw .help{display:inline-block;margin-top:10px;background:var(--gold,#B9862B);color:#fff!important;font-weight:700;font-size:14.5px;padding:8px 16px;border-radius:20px;text-decoration:none}';
  function strip(h){var d=document.createElement('div');d.innerHTML=h.replace(/<br\s*\/?>/gi,' ');return d.textContent;}
  function init(){
    var figs=document.querySelectorAll('figure.igx[data-ig]');if(!figs.length)return;
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    figs.forEach(function(f){
      var g;try{g=JSON.parse(f.getAttribute('data-ig'));}catch(e){return;}
      var img=f.querySelector('img');var src=img?img.getAttribute('src'):'';
      var w=document.createElement('div');w.className='igw';
      var i=0,n=g.st.length;
      w.innerHTML='<div class="badge">Interactive</div><div class="hd">'+strip(g.h1)+'</div><div class="ask">&#128070; Where are you in this right now? <b>Tap your stage</b> to see what happens next, and what to do about it.</div><div class="tabs" role="tablist"></div><div class="prog"></div><div class="panel"></div>'+
        '<div class="nav"><span><button type="button" data-d="-1">&larr; Previous</button> <button type="button" data-d="1">Next &rarr;</button></span>'+(src?'<a href="'+src+'" target="_blank" rel="noopener">Full infographic (image)</a>':'')+'</div>';
      var tabs=w.querySelector('.tabs'),panel=w.querySelector('.panel'),prog=w.querySelector('.prog'),auto=null,touched=false;w.classList.add('hint');
      g.st.forEach(function(s,k){var b=document.createElement('button');b.type='button';b.className='tab'+(s[1]?' hot':'');b.setAttribute('role','tab');b.innerHTML='<b>'+(k+1)+'</b>'+s[0];b.onclick=function(){stop();show(k);};tabs.appendChild(b);});
      function stop(){touched=true;if(auto){clearInterval(auto);auto=null;}w.classList.remove('hint');}
      function show(k){i=(k+n)%n;var s=g.st[i];prog.innerHTML=g.st.map(function(_,j){return '<i'+(j<=i?' class="on"':'')+'></i>';}).join('')+' Stage '+(i+1)+' of '+n+(touched?'':' &middot; playing, tap any stage to take control');
        tabs.querySelectorAll('.tab').forEach(function(t,j){t.setAttribute('aria-selected',j===i?'true':'false');});
        panel.innerHTML='<div class="lanes"><div class="ln a"><div class="who">'+g.la[1]+'</div><strong>'+s[2]+'</strong>'+s[3]+'</div><div class="ln b"><div class="who">'+g.lb[1]+'</div><strong>'+s[4]+'</strong>'+s[5]+'</div></div>'+(s[1]?'<div class="warn">This is the stage where most deals or contracts go wrong.</div>':'')+
          '<div class="next">'+(i<n-1?'<b>Next stage: '+g.st[i+1][0]+'.</b> '+g.la[1]+': '+g.st[i+1][2]+'. '+g.lb[1]+': '+g.st[i+1][4]+'.':'<b>Last stage.</b> Have your case reviewed before you sign, settle or re-bid.')+'</div>'+
          '<a class="help" href="mailto:umersidiqii@gmail.com?subject='+encodeURIComponent((g.ref||'')+' - help at stage '+(i+1)+': '+s[0])+'">Get expert help at this stage (paid call)</a>';}
      w.querySelectorAll('.nav button').forEach(function(b){b.onclick=function(){stop();show(i+parseInt(b.getAttribute('data-d'),10));};});
      show(0);
      var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if(!rm&&'IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!touched&&!auto){auto=setInterval(function(){if(touched)return;show(i+1);if(i===n-1){clearInterval(auto);auto=null;}},3500);}});},{threshold:.5});io.observe(w);}
      if(img)img.style.display='none';
      f.insertBefore(w,f.firstChild);
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
