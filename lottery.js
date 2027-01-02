(function(){
// 四个网页共用：三个奖项的中奖记录存在同一处，所以一个号码只能中一次
var KEY='cccaa-2026-party-lottery-v3',ROLL=3000;
var API='https://tpfttxxcsilrfbznlhcc.supabase.co/rest/v1/',PUB='sb_publishable_EYzbBfUDuMv-e29i4JqXYQ_2WH63-H-';
var $=function(i){return document.getElementById(i)},tier=+document.body.dataset.tier;
var s={arr:true,drawn:[],done:[]};
function load(){try{var v=JSON.parse(localStorage.getItem(KEY));if(v&&Array.isArray(v.drawn))s=v}catch(e){}if(!Array.isArray(s.done))s.done=[];
  if(typeof s.arr!=='boolean')s.arr=true} // 默认只抽到场嘉宾
function save(){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function two(n){return (n<10?'0':'')+n}
function mine(t){return s.drawn.filter(function(x){return x.tier===t}).reverse()}
// 出席网页上已签到的人。没读到时是 null，不注明未到场
var here=null,gone=null; // gone 是确认缺席的人
function get(url,o){
  var ac=new AbortController(),t=setTimeout(function(){ac.abort()},8000);
  return fetch(url,Object.assign({cache:'no-store',signal:ac.signal},o)).then(function(r){if(!r.ok)throw new Error(r.status);return r.text()}).finally(function(){clearTimeout(t)});
}
function loadHere(){return get(API+'attendance?select=*',{headers:{apikey:PUB}}).then(function(t){var d=JSON.parse(t),h={},a={};d.forEach(function(x){if(x.arrived)h[x.id]=1;if(x.absent)a[x.id]=1});gone=d.length&&'absent' in d[0]?a:null;here=d.length&&'arrived' in d[0]?h:null})}
// 管理页设定的名额，按到场的中奖人计算；没填的用默认名额 DEF（admin.html 里也有一份，要一起改）。记住上次读到的，断网时照用
var QK='cccaa-2026-party-quota2',DEF={1:3,2:6,3:12},quota=DEF;
try{quota=JSON.parse(localStorage.getItem(QK))||DEF}catch(e){}
function loadQuota(){return get(API+'settings?select=*',{headers:{apikey:PUB}}).then(function(t){
  var d=JSON.parse(t)[0];if(!d||!('q1' in d))return;
  quota={};[1,2,3].forEach(function(t){var v=d['q'+t];quota[t]=v===null?DEF[t]:v});try{localStorage.setItem(QK,JSON.stringify(quota))}catch(e){}
}).catch(function(){})}
function limited(t){return typeof quota[t]==='number'}
function got(t){var L=mine(t);return here?L.filter(function(x){return here[x.id]}).length:L.length}
function full(t){return limited(t)&&got(t)>=quota[t]}
function away(x){return here&&!here[x.id]?'（未到场）':''}
function err(t){$('err').textContent=t||'';$('err').hidden=!t}
function put(el,x){var i=document.createElement('i');i.textContent=away(x);el.textContent=two(x.n)+' '+x.name;el.appendChild(i)}
// 每 8 秒更新一次，有人补签到后“未到场”自动消失
function watch(f){
  var go=function(){if(!off)Promise.all([loadHere().catch(function(){}),loadQuota()]).then(f)};
  go();setInterval(function(){if(!document.hidden)go()},8000);
}
var NOYES='读不到签到，暂时不能注明谁未到场。';
function clearing(has,done){
  $('reset').addEventListener('click',function(){load();if(has())$('ask').showModal()});
  $('no').addEventListener('click',function(){$('ask').close()});
  $('yes').addEventListener('click',function(){$('ask').close();load();done();save()});
}

// 同一时刻只有最后打开的那个页面能用，其余的立即停用
var LIVE='cccaa-2026-party-lottery-live',me=Date.now()+'-'+Math.random(),off=false;
function claim(){try{localStorage.setItem(LIVE,me)}catch(e){}}
function stop(){off=true;document.querySelectorAll('dialog[open]').forEach(function(x){x.close()});$('off').hidden=false}
addEventListener('storage',function(e){if(e.key===LIVE&&e.newValue&&e.newValue!==me)stop()});
addEventListener('pageshow',function(e){if(e.persisted)location.reload()});
$('here').addEventListener('click',function(){location.reload()});
claim();

// 已完成的奖项不能再打开，直接回总入口
load();
if(tier&&s.done.indexOf(tier)>=0){location.replace('lottery.html');return}

if(!tier){ // 总入口：列出各奖项已抽出的人
  var home=function(){
    load();
    document.querySelectorAll('#prizes section').forEach(function(a){
      var t=+a.dataset.t,L=mine(t),ul=a.querySelector('ul'),k=a.querySelector('a'),fin=s.done.indexOf(t)>=0;
      if(fin)k.removeAttribute('href');else k.href='lottery'+t+'.html';
      a.querySelector('em').textContent=(!L.length?'':here?'已抽出 '+got(t)+' 位到场嘉宾':'已抽出 '+L.length+' 位')+(fin?(L.length?' · ':'')+'已完成':'');
      a.querySelector('strong').textContent=limited(t)?'共 '+quota[t]+' 名':'';
      var top=ul.scrollTop;ul.textContent='';ul.style.fontSize='';ul.className=L.length>8?'many':'';
      L.forEach(function(x){var li=document.createElement('li');put(li,x);ul.appendChild(li)});
      // 人多时缩小字号，让全部名字都看得到；缩到最小还放不下才滚动
      for(var z=2.7;L.length>8&&ul.scrollHeight>ul.clientHeight&&z>1.5;){z-=.1;ul.style.fontSize='calc(var(--u)*'+z.toFixed(1)+')'}
      ul.scrollTop=top;
    });
  };
  clearing(function(){return s.drawn.length||s.done.length},function(){s.drawn=[];s.done=[];s.arr=true;save();home()});
  home();watch(function(){home();err(here?'':NOYES)});
  return;
}

var d=$('num').children,guests=[],rolling=false,busy=false;
function show(t){d[0].textContent=t[0];d[1].textContent=t[1]}
function win(g){show(g?two(g.n):'--');$('name').textContent=g?g.name:'';$('away').textContent=g?away(g):'';$('role').textContent=g?g.role:'';$('num').className=g?'done':''}
function rnd(n){ // 0 到 n-1，每个机会相等
  var a=new Uint32Array(1),m=Math.floor(4294967296/n)*n;
  do{crypto.getRandomValues(a)}while(a[0]>=m);
  return a[0]%n;
}
// 号码就是出席名单网页上的序号，姓名直接从那一页读取
function loadGuests(){
  return get('index.html').then(function(h){
    var doc=new DOMParser().parseFromString(h,'text/html');
    var L=[].map.call(doc.querySelectorAll('section tbody tr'),function(r){
      return {n:+r.cells[0].textContent,name:r.cells[1].textContent,role:r.cells[2].textContent,id:+r.querySelector('input').dataset.key,no:r.classList.contains('no')};
    });
    if(!L.length)throw new Error('empty');
    guests=L;
  });
}
// 确认缺席的人不抽，除非当天签到了
// 任何奖项抽过的人和号码都不再抽，名单中途改了序号也一样
function pool(){return guests.filter(function(g){
  return (s.arr||(gone?gone[g.id]:g.no)?here&&here[g.id]:true)&&!s.drawn.some(function(x){return x.id===g.id||x.n===g.n});
})}
function ui(){
  var n=pool().length,h=$('hist'),L=mine(tier),wait=!guests.length||(s.arr&&!here);
  h.textContent=L.length?'已抽出：':'';
  L.forEach(function(x){var b=document.createElement('b');put(b,x);h.appendChild(b)});
  $('left').textContent=(limited(tier)?'名额 '+quota[tier]+'，'+(here?'到场 ':'已抽 ')+got(tier)+(wait?'':' · '):'')+(wait?'':'还剩 '+n+' 位可抽');
  $('only').checked=s.arr;
  $('go').disabled=rolling||busy||(!wait&&(!n||full(tier)));
  $('go').textContent=rolling?'抽奖中…':wait?(busy?'读取名单…':'重新读取名单'):full(tier)?'名额已满':n?'开始':!s.arr?'已抽完':guests.some(function(g){return here[g.id]})?'到场嘉宾已抽完':'还没有人签到';
  $('only').disabled=$('reset').disabled=$('finish').disabled=rolling||busy;
}
function label(){var w=mine(tier)[0],t=w?away(w):'';if($('away').textContent!==t)$('away').textContent=t}
// 每次抽奖前更新名单；更新不了就用上一次读到的
function refresh(){
  busy=true;ui();
  return Promise.all([loadGuests().catch(function(){}),s.arr||limited(tier)||gone?loadHere().catch(function(){}):0,loadQuota()]).then(function(){
    busy=false;
    err(!guests.length?'读不到出席名单，请检查网络后再试。':s.arr&&!here?'读不到签到，请检查网络后再试。':here===null&&tried?NOYES:'');label();ui();
  });
}
$('go').addEventListener('click',function(){
  if(rolling||busy||off)return;
  load();
  var had=guests.length&&(!s.arr||here);
  refresh().then(function(){
    var p=pool();if(off||!had||!p.length||full(tier))return;
    var w=Object.assign({tier:tier},p[rnd(p.length)]),end=Date.now()+ROLL;
    rolling=true;win(null);ui();
    (function tick(){
      if(off)return; // 停用时还没抽出结果，不记录
      var left=end-Date.now();
      if(left>0){show(two(p[rnd(p.length)].n));setTimeout(tick,left>900?60:160);return}
      rolling=false;load();s.drawn.push(w);save();win(w);ui();$('go').focus();
    })();
  });
});
$('only').addEventListener('change',function(){load();s.arr=$('only').checked;save();refresh()});
clearing(function(){return mine(tier).length},function(){s.drawn=s.drawn.filter(function(x){return x.tier!==tier});win(null);ui()});
$('finish').addEventListener('click',function(){
  load();var n=mine(tier).length;
  $('sum').textContent=n?'已抽出 '+n+' 位。':'还没有抽出任何人。';$('fin').showModal();
});
$('back').addEventListener('click',function(){$('fin').close()});
$('tohome').addEventListener('click',function(){location.replace('lottery.html')}); // 只回总页，不锁定
$('lock').addEventListener('click',function(){load();s.done.push(tier);save();location.replace('lottery.html')});
load();win(mine(tier)[0]);refresh();
var tried=false;
watch(function(){
  tried=true;if(rolling||busy)return;
  label();
  if(guests.length)err(here?'':s.arr?'读不到签到，请检查网络后再试。':NOYES);ui();
});
})();
