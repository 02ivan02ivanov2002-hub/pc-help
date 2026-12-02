(function(){var d=document,r=d.documentElement,L=d.getElementById('list');
function g(k){try{return localStorage.getItem(k)}catch(e){return null}}
function s(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function favs(){try{return JSON.parse(g('fav')||'[]')}catch(e){return[]}}
function mark(){var f=favs();d.querySelectorAll('.fav').forEach(function(b){var o=f.indexOf(b.dataset.s)>-1;b.setAttribute('aria-pressed',o);b.textContent=o?'★':'☆'})}
var t=d.getElementById('theme');if(t)t.addEventListener('click',function(){var n=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=n;s('t',n)});
var m=d.getElementById('menu'),nv=d.getElementById('nav');if(m)m.addEventListener('click',function(){m.setAttribute('aria-expanded',nv.classList.toggle('open'))});
d.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('.fav');if(!b)return;var f=favs(),i=f.indexOf(b.dataset.s);if(i>-1)f.splice(i,1);else f.push(b.dataset.s);s('fav',JSON.stringify(f));mark();if(L)render()});
function el(n,c,x){var e=d.createElement(n);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function render(){var q=d.getElementById('q').value.toLowerCase().trim().split(/\s+/).filter(Boolean),c=d.getElementById('cat').value,so=d.getElementById('sort').value,of=d.getElementById('onlyfav').checked,f=favs();
var a=(window.PC||[]).filter(function(x){var h=(x.t+' '+x.k+' '+x.d).toLowerCase();return(!c||x.c===c)&&(!of||f.indexOf(x.s)>-1)&&q.every(function(w){return h.indexOf(w)>-1})});
a.sort(function(x,y){return so==='old'?x.date.localeCompare(y.date):y.date.localeCompare(x.date)});
L.textContent='';a.forEach(function(x){var k=el('article','card'),h=el('h3'),l=el('a',null,x.t),mt=el('div','meta'),b=el('button','fav','☆');l.href='/articles/'+x.s;h.appendChild(l);b.dataset.s=x.s;b.setAttribute('aria-label','В избранное');mt.appendChild(el('span',null,x.r+' мин · '+x.date));mt.appendChild(b);k.appendChild(el('span','tag',x.cn));k.appendChild(h);k.appendChild(el('p',null,x.d));k.appendChild(mt);L.appendChild(k)});
d.getElementById('empty').hidden=a.length>0;mark()}
if(L){var p=new URLSearchParams(location.search);d.getElementById('q').value=p.get('q')||'';['q','cat','sort','onlyfav'].forEach(function(i){d.getElementById(i).addEventListener('input',render)});render()}else mark();
})();
