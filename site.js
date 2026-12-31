'use strict';
const $ = (q, scope = document) => scope.querySelector(q);
const $$ = (q, scope = document) => [...scope.querySelectorAll(q)];
const symbols = {
  arrow:'M4 12h16m-6-6 6 6-6 6', up:'M4 20 20 4M5 4h15v15',back:'M20 12H4m6-6-6 6 6 6',
  book:'M3 5c4-2 6-1 9 1 3-2 5-3 9-1v15c-3-2-6-1-9 0-3-1-6-2-9 0ZM12 6v14',
  flask:'M8 3h8m-6 0v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3M7 14q3-2 5-1t5 0',
  download:'M12 3v12M7 10l5 5 5-5M4 16v4h16v-4',
  copy:'M9 9h11v12H9zM5 16H3V3h12v2',check:'M4 12l5 5L20 6',play:'M7 4l13 8-13 8Z',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  note:'M4 3h16v18H4zM8 8h8m-8 4h8m-8 4h4', mail:'M2 5h20v14H2ZM3 6l9 7 9-7',
  again:'M4 10a8 8 0 1 1 1 7M4 4v6h6',film:'M3 5h18v14H3ZM7 5v14M17 5v14M3 10h4m10 0h4M3 14h4m10 0h4',
  git:'M6 7a2 2 0 1 0 0-4 2 2 0 1 0 0 4m0 0v10m0 4a2 2 0 1 0 0-4 2 2 0 1 0 0 4m12-14a2 2 0 1 0 0-4 2 2 0 1 0 0 4m0 0c0 7-12 3-12 10',
  edit:'M14 5l5 5M4 15 16 3a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 20l-6 1Z',
};
const icon = (n,z=21) => `<svg width="${z}" height="${z}" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="${symbols[n]}"/></svg>`;

function setupArchive(params){
  const cards=$$('#video-results .video-card');
  const topics=$$('#topics button').map(b=>b.dataset.topic);
  const input=$('#video-search');
  input.value=params.get('q') || '';
  let topic=topics.includes(params.get('topic')) ? params.get('topic') : '';
  const fold=s=>s.normalize('NFKC').toLowerCase().replace(/[\s.-]+/g,'');
  function update(save){
    const term=fold(input.value);
    let count=0;
    for(const card of cards){
      const text=card.textContent+' '+card.dataset.summary;
      card.hidden=Boolean(topic && card.dataset.topic!==topic) || !fold(text).includes(term);
      if(!card.hidden)count++;
    }
    for(const b of $$('#topics button'))b.setAttribute('aria-pressed',String(b.dataset.topic===topic));
    $('#match-count').textContent=count?'共 '+count+' 部影片':'找不到符合的影片。請更改關鍵字或主題。';
    $('#clear-filter').hidden=!topic && !term;
    if(save){
      const query=new URLSearchParams();
      if(topic)query.set('topic',topic);
      if(input.value.trim())query.set('q',input.value.trim());
      history.replaceState(null,'',location.pathname+(query.toString()?'?'+query:''));
    }
  }
  input.oninput=()=>update(true);
  choose('#topics',data=>{topic=data.topic;update(true)});
  $('#clear-filter').onclick=()=>{topic='';input.value='';update(true);input.focus()};
  update(false);
}

function choose(parent,fn){
const group=$(parent);group.onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('button',group).forEach(v=>v.setAttribute('aria-pressed',String(v===b)));fn(b.dataset)};
}
let ctx,frame,timer;
function stopSound(){clearTimeout(timer);cancelAnimationFrame(frame);if(ctx&&ctx.state!=='closed')ctx.close().catch(()=>{});ctx=null}
async function play(){
  const btn=$('#listen'),info=$('#round'),ball=$('#bounce'),shadow=$('.ball-shadow'),wave=$('.wave');
  if(btn.disabled)return;btn.disabled=true;
  try{
    const sound=ctx=new (window.AudioContext||window.webkitAudioContext)();
    await sound.resume();if(ctx!==sound)return;
    const start=sound.currentTime+.16;
    for(const impact of [.8,3.6]){
      const at=start+impact,osc=sound.createOscillator(),g=sound.createGain();
      osc.frequency.setValueAtTime(235,at);osc.frequency.exponentialRampToValueAtTime(80,at+.13);
      g.gain.setValueAtTime(.0001,at);g.gain.exponentialRampToValueAtTime(.48,at+.002);g.gain.exponentialRampToValueAtTime(.0001,at+.19);
      osc.connect(g);g.connect(sound.destination);osc.start(at);osc.stop(at+.21);
      const click=sound.createBuffer(1,Math.ceil(sound.sampleRate*.045),sound.sampleRate),data=click.getChannelData(0);
      for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*.13*Math.exp(-6*i/data.length);
      const tap=sound.createBufferSource();tap.buffer=click;tap.connect(sound.destination);tap.start(at)
    }
    function draw(){
      if(ctx!==sound)return;
      const t=Math.max(0,sound.currentTime-start),u=t%2.4,second=t>=2.4;
      const travel=Math.min(132,ball.parentElement.offsetHeight*.49);
      const h=u<.8?1-(u/.8)**2:u<1.56?Math.max(0,.225-1.56*(u-1.18)**2):0;
      ball.style.transform='translate(-50%,'+(-travel*h)+'px)';shadow.style.opacity=1-h*.83;
      info.textContent=second?'B　第二遍':'A　第一遍';
      wave.classList.toggle('hit',u>=(second?1.2:.8)&&u<(second?1.4:1));
      if(t<4.58){frame=requestAnimationFrame(draw);return}
      info.textContent='播放完畢';stopSound();btn.disabled=false;btn.innerHTML=icon('again',18)+'再聽一次';
    }
    frame=requestAnimationFrame(draw);
  }catch(e){stopSound();btn.disabled=false;info.textContent='無法播放';$('#soundnote').textContent='此瀏覽器未能播放合成聲音。可以觀看正片開首，或直接看下方的時間對照。'}
}
function setupAstra(){
$('#listen').onclick=play;
choose('#pick',({guess})=>{$('#heard').hidden=false;$('#feedback').textContent=({A:'再聽一次，較晚響起的是 B。',B:'答對了，第二遍的聲音慢了。','?':'第二遍的聲音慢了。'})[guess]});
}
function setupShipping(){
const input=$('#amount');
function update(){
const n=input.valueAsNumber,valid=Number.isFinite(n)&&input.validity.valid;
$$('[data-money]').forEach(b=>b.setAttribute('aria-pressed',String(valid&&+b.dataset.money===n)));
$('#prior').textContent=!valid?'—':n>=100?'免運費':'收運費';
$('#after').textContent=!valid?'—':n>100?'免運費':'收運費';
$('#after').classList.toggle('warn',valid&&n===100);
$('#reason').textContent=!valid?'請輸入 0 至 9,999,999 之間的金額，最多兩位小數。':n===100?'剛好滿額時，新版多收了一筆運費。只有這個金額能分辨兩條規則。':n<100?'未滿 100 元，兩個版本都會收運費。':'超過 100 元，兩個版本都免運費。';
}
choose('#amounts',({money})=>{input.value=money;update()});input.oninput=update;update()
}
function setupLibrary(){
let ep='all';const q=$('#search');
function update(){let n=0;const term=q.value.trim().toLowerCase();
for(const card of $$('#results .prompt')){
const show=(ep==='all'||card.dataset.ep===ep)&&card.textContent.toLowerCase().includes(term);card.hidden=!show;if(show)n++}
$('#found').textContent=n?'共 '+n+' 段提示詞':'找不到符合的提示詞。請換個關鍵字，或選「全部」。'}
q.oninput=update;choose('#chips',info=>{ep=info.ep;update()})
}
let toast;
function notify(t){clearTimeout(toast);$('#notice').textContent=t;toast=setTimeout(()=>$('#notice').textContent='',3000)}
async function copyPrompt(btn){
const box=btn.closest('.prompt,.search-term'),content=$('pre',box),str=content.textContent;
let done=false;
try{await navigator.clipboard.writeText(str);done=true}catch{
const input=document.createElement('textarea');input.className='temp';input.value=str;document.body.append(input);input.select();
try{done=document.execCommand('copy')}catch{}input.remove();btn.focus({preventScroll:true})
}
const label=box.classList.contains('search-term')?'搜尋關鍵字':'提示詞';
if(!done){const detail=$('details',box);if(detail)detail.open=true;const range=document.createRange();range.selectNodeContents(content);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);notify('已選取'+label+'，請按複製。');return}
btn.innerHTML=icon('check',17)+'<span>已複製</span>';notify('已複製完整'+label);setTimeout(()=>{btn.innerHTML=icon('copy',17)+'<span>複製</span>'},1900)
}
function menu(open){
  $('#nav').classList.toggle('open',open);
  $('#menu').setAttribute('aria-expanded',String(open));
  $('#menu').setAttribute('aria-label',open?'關閉選單':'開啟選單');
  if(open) $('#nav a').focus({preventScroll:true});
}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && $('#nav').classList.contains('open')){
    menu(false);$('#menu').focus();
  }
});
document.addEventListener('focusin',e=>{
  if(!e.target.closest('#nav, #menu') && $('#nav').classList.contains('open'))menu(false);
});
document.addEventListener('click',e=>{
const b=e.target.closest('[data-copy]');if(b)copyPrompt(b);
if(!e.target.closest('#menu'))menu(false);
const l=e.target.closest('a');if(!l)return;
if(l.classList.contains('skip')){e.preventDefault();$('#main').focus();return}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ctx){stopSound();if($('#listen')){$('#listen').disabled=false;$('#round').textContent='已停止，請重新播放';$('.wave').classList.remove('hit')}}});

const base=new URL('.',document.currentScript.src);
const local=location.protocol==='file:';
function followLegacyLink(){
  const [key,query]=location.hash.slice(1).split('?');
  const routes={home:'',videos:'videos/',labs:'labs/',resources:'resources/',prompts:'prompts/',
    about:'about/',astra:'labs/astra/',shipping:'labs/shipping/','astra-guide':'videos/oUSKWAYbEf4/'};
  const match=/^video\/([A-Za-z0-9_-]{11})$/.exec(key);
  if(!match&&!Object.hasOwn(routes,key))return;
  const path=match?'videos/'+match[1]+'/':routes[key];
  const url=new URL(path+(local?'index.html':''),base);
  if(key==='videos'&&query){
    const params=new URLSearchParams(query);
    for(const field of ['q','topic'])if(params.has(field))url.searchParams.set(field,params.get(field));
  }
  location.replace(url.href);
}
if(local)for(const a of $$('a[href]')){
  const url=new URL(a.href);
  if(url.protocol==='file:' && url.pathname.endsWith('/')){url.pathname+='index.html';a.href=url.href}
}
window.addEventListener('hashchange',followLegacyLink);
followLegacyLink();
if($('#video-search'))setupArchive(new URLSearchParams(location.search));
if($('#listen'))setupAstra();
if($('#amount'))setupShipping();
if($('#search'))setupLibrary();

function setupResources(){
  const input=$('#resource-search');
  const buttons=$$('#resource-filters button');
  const params=new URLSearchParams(location.search);
  const clean=s=>s.normalize('NFKC').toLowerCase().replace(/[\s.-]+/g,'');
  const groups=$$('.collection').map(group=>({
    group,
    title:clean($('.origin',group).textContent),
    rows:$$('.supply > [data-kind]:not(.group-note,.term-note)',group).map(row=>({
      row,words:clean(row.textContent),kind:row.dataset.kind
    }))
  }));
  let type=buttons.find(b=>b.dataset.filter===params.get('type'))?.dataset.filter || 'all';
  input.value=params.get('q')||'';
  function update(save){
    const query=clean(input.value);
    let count=0;
    for(const {group,title,rows} of groups){
      let any=false;
      for(const {row,words,kind} of rows){
        row.hidden=(type!=='all' && type!==kind) || !(title.includes(query)||words.includes(query));
        if(!row.hidden)any=true;
        if(row.matches('.files') && !row.hidden)row.open=type==='download'||!!query;
      }
      const note=$('.term-note',group);
      if(note)note.hidden=!$('.search-term:not([hidden])',group);
      group.hidden=!any;
      if(any)count++;
    }
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===type)));
    $('#resource-count').textContent='共 '+count+' 集';
    $('#resource-empty').hidden=count>0;
    if(save){
      const url=new URL(location.href);
      url.hash='';
      if(type==='all')url.searchParams.delete('type');else url.searchParams.set('type',type);
      if(input.value.trim())url.searchParams.set('q',input.value.trim());else url.searchParams.delete('q');
      history.replaceState(null,'',url);
    }
  }
  buttons.forEach(b=>b.onclick=()=>{type=b.dataset.filter;update(true)});
  input.addEventListener('input',()=>update(true));
  $('#resource-empty button').onclick=()=>{type='all';input.value='';update(true);input.focus()};
  update(false);
}
if($('#resource-filters'))setupResources();
