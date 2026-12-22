/* Stage chooser (home and service pages) and article filter */
(function(){
 function q(s,r){return (r||document).querySelectorAll(s);}
 q('.cx-chooser').forEach(function(box){
  var data=JSON.parse(box.getAttribute('data-st')),tabs=box.querySelector('.cx-stages'),panel=box.querySelector('.cx-panel');
  data.forEach(function(s,k){var b=document.createElement('button');b.type='button';b.className='cx-stage';b.innerHTML='<i>'+(k+1)+'</i>'+s.n;b.onclick=function(){show(k)};tabs.appendChild(b);});
  function show(k){var s=data[k];q('.cx-stage',tabs).forEach(function(t,j){t.setAttribute('aria-selected',j===k)});
   panel.innerHTML='<div class="cx-lanes"><div class="cx-lane b"><small>B2B · PRIVATE BUYER</small>'+s.b+'</div><div class="cx-lane g"><small>B2G · GOVERNMENT BUYER</small>'+s.g+'</div></div>'+
   (s.r?'<div class="cx-reads"><b>Read:</b> '+s.r.map(function(x){return '<a href="'+x[0]+'">'+x[1]+'</a>'}).join('')+'</div>':'')+
   '<p style="margin:14px 0 0"><a class="cx-btn" href="mailto:umersidiqii@gmail.com?subject='+encodeURIComponent('Paid call: help at stage '+(k+1)+' ('+s.n+')')+'">Get expert help at this stage (paid call)</a></p>';}
  show(0);
 });
 q('.cx-articles').forEach(function(box){
  var chips=q('.cx-chip',box),inp=box.querySelector('.cx-search'),cards=q('.cx-card',box),cur='all';
  function apply(){var t=(inp.value||'').toLowerCase();cards.forEach(function(c){var ok=(cur==='all'||c.getAttribute('data-cat')===cur)&&(!t||c.textContent.toLowerCase().indexOf(t)>=0);c.style.display=ok?'':'none';});}
  chips.forEach(function(ch){ch.onclick=function(){cur=ch.getAttribute('data-cat');chips.forEach(function(x){x.setAttribute('aria-pressed',x===ch)});apply();};});
  inp.oninput=apply;
 });
})();
/* B2B / B2G tabs on service pages */
(function(){
 var sec=document.querySelector('.cx-tabsec');if(!sec)return;
 var tabs=sec.querySelectorAll('.cx-tab'),panels=sec.querySelectorAll('.cx-tp');
 function sel(side,scroll){tabs.forEach(function(t){t.setAttribute('aria-selected',t.getAttribute('data-side')===side)});panels.forEach(function(p){p.hidden=p.getAttribute('data-side')!==side});if(scroll)sec.scrollIntoView({block:'start'});}
 tabs.forEach(function(t){t.onclick=function(){sel(t.getAttribute('data-side'));try{history.replaceState(null,'','#'+t.getAttribute('data-side'))}catch(e){}}});
 function fromHash(){var h=location.hash.replace('#','');if(h==='b2b'||h==='b2g')sel(h,true);}
 window.addEventListener('hashchange',fromHash);fromHash();
 sec.querySelectorAll('.cx-chooser1').forEach(function(box){
  var data=JSON.parse(box.getAttribute('data-st')),st=box.querySelector('.cx-stages'),pn=box.querySelector('.cx-panel'),side=box.closest('.cx-tp').getAttribute('data-side');
  data.forEach(function(s,k){var b=document.createElement('button');b.type='button';b.className='cx-stage';b.innerHTML='<i>'+(k+1)+'</i>'+s.n;b.onclick=function(){show(k)};st.appendChild(b);});
  function show(k){var s=data[k];st.querySelectorAll('.cx-stage').forEach(function(t,j){t.setAttribute('aria-selected',j===k)});
   pn.innerHTML='<p style="margin:0 0 8px;font-size:15.5px">'+s.t+'</p>'+(s.r.length?'<div class="cx-reads"><b>Read:</b> '+s.r.map(function(x){return '<a href="'+x[0]+'">'+x[1]+'</a>'}).join('')+'</div>':'')+
   '<p style="margin:12px 0 0"><a class="cx-btn" href="mailto:umersidiqii@gmail.com?subject='+encodeURIComponent(side.toUpperCase()+' paid call: '+document.title.split('|')[0].trim()+', stage '+(k+1)+' ('+s.n+')')+'">Get expert help at this stage (paid call)</a></p>';}
  show(0);
 });
})();
