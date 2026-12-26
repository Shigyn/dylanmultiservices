var f=document.getElementById('form');
if(f)f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('merci').hidden=false});
var p=document.getElementById('mois');
if(p){
  var m=new Date().getMonth(),n='janvier,février,mars,avril,mai,juin,juillet,août,septembre,octobre,novembre,décembre'.split(',')[m],t=[];
  document.querySelectorAll('.cal [data-m="'+m+'"]').forEach(function(c){c.classList.add('ici')});
  document.querySelectorAll('.cal .lig:not(.tetiere)').forEach(function(l){if(l.querySelector('.on.ici'))t.push(l.dataset.n)});
  if(t.length)p.textContent='En '+n+', c’est le bon moment pour '+(t.length>1?t.slice(0,-1).join(', ')+' et ':'')+t[t.length-1]+'.';
}
