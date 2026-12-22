(function(){var d=document.querySelectorAll('.mnav details');d.forEach(function(x){x.addEventListener('toggle',function(){if(x.open)d.forEach(function(y){if(y!==x)y.open=false;});});});
document.addEventListener('click',function(e){d.forEach(function(x){if(x.open&&!x.contains(e.target))x.open=false;});});
document.addEventListener('keydown',function(e){if(e.key==='Escape')d.forEach(function(x){x.open=false;});});})();
