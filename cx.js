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
