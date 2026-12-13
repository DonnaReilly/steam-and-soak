
(function(){
 var nav=document.querySelector('.nav'),bg=document.querySelector('.burger');
 if(nav&&bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');bg.textContent=o?'✕':'☰'});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰';bg.focus()}});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰'})});}
 window.xtoast=function(msg){var t=document.getElementById('xtoast');if(!t){t=document.createElement('div');t.id='xtoast';t.className='xtoast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)};
 window.xvalidate=function(f){var ok=true,first=null;f.querySelectorAll('input,select,textarea').forEach(function(el){
   var old=el.parentNode.querySelector('.xerr');if(old)old.remove();el.removeAttribute('aria-invalid');
   var v=(el.value||'').trim(),msg='';
   if(el.required){if(el.type==='checkbox'){if(!el.checked)msg='Please tick this box to continue.'}else if(!v)msg='Please fill this in.'}
   if(!msg&&v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))msg='That email doesn\'t look right. Try name@example.com.';
   if(!msg&&v&&el.type==='tel'&&!/^[+0-9 ()\-]{7,18}$/.test(v))msg='Enter a phone number with 7 to 15 digits.';
   if(!msg&&v&&el.type==='number'&&el.min!==''&&+v<+el.min)msg='Please enter '+el.min+' or more.';
   if(!msg&&v&&el.type==='date'&&el.min&&v<el.min)msg='Please pick a later date.';
   if(!msg&&v&&el.type==='date'&&el.max&&v>el.max)msg='That date is too far ahead.';
   if(!msg&&el.minLength>0&&v&&v.length<el.minLength)msg='Please write at least '+el.minLength+' characters.';
   if(msg){ok=false;el.setAttribute('aria-invalid','true');var s=document.createElement('span');s.className='xerr';s.setAttribute('role','alert');s.textContent=msg;(el.closest('.fld')||el.parentNode).appendChild(s);if(!first)first=el}});
   if(first)first.focus();return ok};
 document.querySelectorAll('form[data-success]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
   if(f.dataset.custom&&window[f.dataset.custom]&&!window[f.dataset.custom](f))return;
   if(!window.xvalidate(f))return;
   var d=document.createElement('div');d.className='fsuccess';d.setAttribute('role','status');d.tabIndex=-1;
   var msg=f.dataset.success.split('|');d.innerHTML='<b>'+msg[0]+'</b>'+(msg[1]||'');
   var again=document.createElement('button');again.type='button';again.className='btn';again.textContent='Send another';again.onclick=function(){f.reset();d.replaceWith(f);f.querySelectorAll('.fsuccess').forEach(function(x){x.remove()});f.querySelector('input,select,textarea').focus()};
   d.appendChild(again);f.replaceWith(d);d.focus();if(f.dataset.after&&window[f.dataset.after])window[f.dataset.after](f)})});
 window.xfilter=function(opts){var chips=document.querySelectorAll(opts.chips),items=document.querySelectorAll(opts.items),out=opts.count&&document.querySelector(opts.count);
   function run(k){chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.f===k)});var n=0;items.forEach(function(it){var cats=(it.dataset.cat||'').split(' ');var show=k==='all'||cats.indexOf(k)>-1;it.classList.toggle('xhide',!show);if(show)n++});if(out)out.textContent=n+' '+(n===1?opts.one:opts.many)+' shown'}
   chips.forEach(function(c){c.addEventListener('click',function(){run(c.dataset.f)})});run('all')};
})();

(function(){
 if(document.getElementById('ci-grid')){xfilter({chips:'.xchips [data-f]',items:'.ci',count:'#ci-count',one:'ritual',many:'rituals'});
  var m=document.getElementById('xmodal');
  document.querySelectorAll('.dbtn').forEach(function(b){b.addEventListener('click',function(){document.getElementById('xm-t').textContent=b.dataset.t;document.getElementById('xm-d').textContent=b.dataset.d;if(m.showModal)m.showModal();else m.setAttribute('open','')})});
  document.getElementById('xm-x').addEventListener('click',function(){m.close?m.close():m.removeAttribute('open')});
  m.addEventListener('click',function(e){if(e.target===m&&m.close)m.close()});}
})();

 window.d2step=function(root,cb){(root||document).querySelectorAll('.stp-c').forEach(function(c){var o=c.querySelector('output'),mn=+o.dataset.min,mx=+o.dataset.max;
   function upd(){var v=+o.textContent;c.querySelector('.qm').disabled=v<=mn;c.querySelector('.qp').disabled=v>=mx}
   c.querySelector('.qp').onclick=function(){var v=+o.textContent;if(v<mx){o.textContent=v+1;upd();cb&&cb()}};
   c.querySelector('.qm').onclick=function(){var v=+o.textContent;if(v>mn){o.textContent=v-1;upd();cb&&cb()}};upd()})};
 window.d2val=function(id){var e=document.getElementById(id);return e?+e.textContent:0};
 window.d2euro=function(n){return '€'+(Math.round(n*100)/100).toFixed(2).replace('.00','')};
 window.d2min=function(){var d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)};
 document.querySelectorAll('input[type=date][data-future]').forEach(function(i){i.min=window.d2min()});
(function(){
 var SL=document.getElementById('slots');if(!SL)return;d2step(document,calc);var SS={"sauna": ["Sauna & plunge", "\ud83e\uddd6", 32, 90, "Three heat rounds with a cold plunge between each"], "tub": ["Private hot tub", "\ud83d\udec1", 45, 60, "A wood-fired hot tub just for your group"], "ritual": ["Full ritual", "\u2728", 79, 180, "Sauna, hot tub, a salt scrub and a herbal tea ceremony"]},FULL=[["Fri", "16:00"], ["Fri", "17:30"], ["Fri", "19:00"], ["Mon", "11:30"], ["Sat", "10:00"], ["Sat", "11:30"], ["Sat", "13:00"], ["Sat", "14:30"], ["Sun", "16:00"], ["Thu", "17:30"], ["Tue", "16:00"], ["Wed", "13:00"], ["Wed", "14:30"]],TM=["10:00", "11:30", "13:00", "14:30", "16:00", "17:30", "19:00"],day='Wed',time=null;
 function isFull(d,t){return FULL.some(function(x){return x[0]===d&&x[1]===t})}
 function peak(t){return parseInt(t)>=17}
 function draw(){var s=SS[document.querySelector('[name=sess]:checked').value],h='';TM.forEach(function(t){var f=isFull(day,t),p=peak(t);h+='<button type="button" class="slot" data-t="'+t+'" '+(f?'disabled aria-label="'+t+' fully booked"':'')+' aria-pressed="'+(time===t)+'">'+t+'<small>'+(f?'Full':(p?'Peak':'Free'))+'</small></button>'});SL.innerHTML=h;
  SL.querySelectorAll('.slot').forEach(function(b){b.addEventListener('click',function(){time=b.dataset.t;draw();calc()})});}
 function calc(){var k=document.querySelector('[name=sess]:checked').value,s=SS[k],g=d2val('sg'),pk=time&&peak(time)?6:0,per=s[2]+pk,t=per*g;
  var h='<li><span>'+s[0]+' × '+g+'</span><b>'+d2euro(s[2]*g)+'</b></li>';if(pk)h+='<li><span>Peak time +€6 × '+g+'</span><b>+'+d2euro(pk*g)+'</b></li>';
  ['x-robe','x-whisk','x-tea'].forEach(function(id){var e=document.getElementById(id);if(e.checked){var c=e.dataset.each?+e.dataset.p*g:+e.dataset.p;t+=c;h+='<li><span>'+e.dataset.n+'</span><b>+'+d2euro(c)+'</b></li>'}});
  if(time&&isFull(day,time))time=null;
  document.getElementById('sl-card').innerHTML=time?'<span>'+day+' at '+time+'</span>'+s[0]+' · '+s[3]+' minutes':'<span>No slot chosen yet</span>Pick a free time to continue';
  document.getElementById('slot-msg').textContent=time?'Selected: '+day+' '+time+' ('+s[4]+').':'Grey slots are fully booked. Pick a free slot.';
  document.getElementById('ss-lines').innerHTML=h;document.getElementById('ss-total').textContent=d2euro(t)}
 document.querySelectorAll('.dy').forEach(function(b){b.addEventListener('click',function(){day=b.dataset.d;time=null;document.querySelectorAll('.dy').forEach(function(x){x.setAttribute('aria-pressed',x===b)});draw();calc()})});
 document.querySelectorAll('[name=sess],#x-robe,#x-whisk,#x-tea').forEach(function(i){i.addEventListener('change',function(){draw();calc()})});
 window.sfull=function(){if(!time){window.xtoast('Please choose a free time slot first.');return false}return true};draw();calc()
})();