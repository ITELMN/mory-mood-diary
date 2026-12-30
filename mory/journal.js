const entries=[
  ['雀跃','10-18','星期日','晴','把晚霞装进口袋',
    '下班路上，水果摊的阿姨往我袋子里多放了一个橘子。她说，这个皮丑，甜得很。|我在渡口剥开它。喷出来的汁水落在毛衣袖口，太阳也刚好沉到对岸的山尖上。|回到家，袖子上还有一点傍晚的味道。',
    '#ffc25f','#fff7e9','#402e24','#a54c20','M12 21q3-6 6 0M26 21q3-6 6 0M15 26q7 12 14 0Z'],
  ['平静','10-16','星期五','薄雾','水面慢慢合上',
    '今天坐了第一班船。船舱里只有我，和一个抱着一盆葱的爷爷。|靠岸时，他把花盆挪到阳光里，手很轻。我看着船尾的两道白线慢慢合成一道。|还有十分钟才打卡。我决定绕一段远路。',
    '#91cabb','#eef6ef','#1c3934','#246455','M11 20q3 4 6 0M27 20q3 4 6 0M17 27q5 4 10 0'],
  ['低落','10-14','星期三','小雨','一把伞的距离',
    '公交车开过老电影院，门口的海报已经换了三轮。你搬走以后，我还没进去过。|走到家门口才发现，还是习惯把伞往左边偏一点。右肩湿了一小块。|今天就允许自己想你一会儿。',
    '#92b7df','#eff4fa','#25354e','#425e90','M12 20l5-2M27 18l5 2M17 30q5-6 10 0M31 24v3'],
  ['烦躁','10-11','星期日','有风','风把纸吹乱了',
    '下午改到第七版，风从窗缝里钻进来，把桌上的草稿全掀到了地上。|我索性也坐在地板上。猫走过来，准确地躺在了最不满意的那一张上。|好吧，那张就归你了。',
    '#ef9383','#fff0eb','#48282a','#a03433','M11 17l7 4M26 21l7-4M15 21v2M29 21v2M17 30q5-5 10 0'],
  ['想念','10-08','星期四','月明','月亮打来电话',
    '妈发来一张月亮的照片。黑乎乎的一大片，只有右上角一点白。|我跑到阳台，也拍了一张发回去。她回我一句，你那边也有啊。|隔着一千多公里，我们笑了好久。',
    '#c3afe1','#f5f0fa','#392c4c','#6c498b','M15 18v4M29 18v4M18 27q4 3 8 0']
];
const $=sel=>document.querySelector(sel);
const index=$('dialog');
const face=e=>'<svg aria-hidden="true" viewBox="0 0 44 44"><circle cx="22" cy="22" r="21.8" stroke="none" fill="'+e[6]+'"/><path d="'+e[10]+'"/></svg>';
let current=0;
entries.forEach((e,i)=>{
  const mood=document.createElement('button');
  mood.innerHTML=face(e)+e[0];
  mood.onclick=()=>read(i);
  $('nav').append(mood);
  const row=document.createElement('button');
  row.innerHTML=face(e)+e[4]+'<span>'+e[1].replace('-',' / ')+'</span>';
  row.onclick=()=>{index.close();read(i)};
  $('#pages').append(row);
});
function read(n){
  current=(n+entries.length)%entries.length;
  const e=entries[current];
  const style=document.documentElement.style;
  ['--paper','--ink','--accent'].forEach((k,i)=>style.setProperty(k,e[i+7]));
  $('time').dateTime='2026-'+e[1];
  $('time').textContent='2026 年 10 月 '+Number(e[1].slice(3))+' 日　'+e[2];
  $('#weather').textContent=e[3];
  $('h1').textContent=e[4];
  $('#prose').replaceChildren(...e[5].split('|').map(t=>{const p=document.createElement('p');p.textContent=t;return p}));
  $('#folio').textContent='0'+(current+1)+' / 05';
  entries.forEach((_,i)=>{
    $('nav').children[i].setAttribute('aria-pressed',i===current);
    $('#pages').children[i].setAttribute('aria-current',i===current);
  });
  paint(current);
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
    $('article').animate([{opacity:.25,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:380});
    $('canvas').animate([{opacity:.45},{opacity:1}],{duration:480});
  }
}
$('#prev').onclick=()=>read(current-1);
$('#next').onclick=()=>read(current+1);
$('#open').onclick=()=>index.showModal();
$('#close').onclick=()=>index.close();
index.onclick=ev=>{if(ev.target===index&&ev.clientX<index.getBoundingClientRect().left)index.close()};
window.addEventListener('keydown',ev=>{
  if(index.open||ev.ctrlKey||ev.metaKey||ev.altKey)return;
  if(ev.key==='ArrowLeft')read(current-1);
  if(ev.key==='ArrowRight')read(current+1);
});
let start;
$('figure').ontouchstart=e=>{start=e.touches[0]};
$('figure').ontouchend=e=>{
  const end=e.changedTouches[0],dx=end.clientX-start.clientX;
  if(Math.abs(dx)>48 && Math.abs(dx)>Math.abs(end.clientY-start.clientY))read(current+(dx<0?1:-1));
};
let timer;
window.addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(()=>paint(current),100)});
read(0);
(async()=>{if(window.mory)await mory.ready()})();
