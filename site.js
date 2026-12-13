'use strict';
const $ = (q, scope = document) => scope.querySelector(q);
const $$ = (q, scope = document) => [...scope.querySelectorAll(q)];
const html = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const names = {astra:'GPT-6.3 Astra'};
const channel='https://www.youtube.com/@thenimlab-h5k';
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
const watch = (s,t) => `<a class="line" href="https://www.youtube.com/watch?v=oUSKWAYbEf4&amp;t=${s}s" target="_blank" rel="noopener noreferrer">${icon('play',16)}${t}${icon('up',13)}</a>`;
const zipPath=ep=>`resources/${ep}/${ep}-practice.zip`;
const zip=(ep,txt='下載練習包')=>`<a download class="btn" href="${zipPath(ep)}">${icon('download')}${txt}</a>`;
const back=(to='home',txt='首頁')=>`<a class="back" href="#${to}">${icon('back',16)}${txt}</a>`;
const title=(heading,small)=>`<h2 class="section-title"><i>${icon('book',24)}</i>${heading}</h2>${small?`<p class="muted">${small}</p>`:''}`;
const object=ep=>ep==='astra'?'<div class="art tennis"><img src="assets/sound.svg" alt=""><img class="ball" src="assets/ball.svg" alt=""></div>':'<div class="art"><img src="assets/parcel.svg" alt=""></div>';
const episodeCards = () => `<div class="pair labs">
<a class="cover astra" href="#astra"><div class="covertext"><div class="product">GPT-6.3 Astra　·　聲畫同步</div><h3>球落地的聲音，<br>慢了多少？</h3><span class="go">開始實驗 ${icon('arrow',19)}</span></div>${object('astra')}</a>
<a class="cover parcel" href="#shipping"><div class="covertext"><div class="product">GPT-6.3 Astra　·　免運門檻</div><h3>滿 100 元，<br>還要付運費？</h3><span class="go">開始實驗 ${icon('arrow',19)}</span></div>${object('shipping')}</a></div>`;
const videos = window.NIM_EPISODES || [];
const topics = [...new Set(videos.map(v => v.topic))];
const archiveLink = topic => '#videos?topic=' + encodeURIComponent(topic);
const guides = {oUSKWAYbEf4:'astra-guide'};
const videoLink = video => '#' + (guides[video.id] || 'video/' + video.id);
const onYoutube = video => 'https://www.youtube.com/watch?v=' + video.id;
const gitLink = 'https://github.com/thenimlab/thenimlab.github.io';
const networks = () => $('footer .networks').outerHTML;
const thumbnail = (video, lazy=true) => `<span class="thumbnail">
  <img src="${html(video.image)}" alt="" width="640" height="360" ${lazy?'loading="lazy"':''}>
  </span>`;
const dateLabel = video => video.date
  ? `<time datetime="${video.date}">${video.date.replaceAll('-', '.')}</time>`
  : '';

function videoCards(list){
  return `<div class="video-grid">${list.map(v => `<article class="video-card">
    <a href="${videoLink(v)}">
      ${thumbnail(v)}
      <div class="metadata"><span>${html(v.topic)}</span>${dateLabel(v)}${guides[v.id]?`<b>${icon('flask',14)} 附實驗</b>`:''}</div>
      <h3>${html(v.title)}</h3>
    </a>
  </article>`).join('')}</div>`;
}

const hero=()=>`<div class="hero">
  <div class="intro">
    <div class="byline">NIM LAB <i></i> 廣東話 AI 頻道</div>
    <h1>AI 能做到嗎？<br><em>動手試一次<svg viewBox="0 0 360 22" preserveAspectRatio="none" aria-hidden="true"><path d="M3 16 Q117 -1 350 8 Q358 10 352 12 Q160 8 6 20Z" fill="#dfa14c"/><path d="M42 18 Q210 8 333 16" fill="none" stroke="#c58229" stroke-width="2.5" stroke-linecap="round"/></svg></em>。</h1>
    <p>從修圖、製作影片到處理日常工作，<br>跟 Nim 一起試用 AI 工具，學會核對結果。</p>
    <div class="actions"><a class="btn" href="#videos">${icon('film')}瀏覽影片庫</a><a href="#labs" class="plain">隨片實驗 ${icon('arrow',21)}</a></div>
  </div>
  <div class="hero-art"><img src="assets/desk.png" width="1536" height="1024" fetchpriority="high" alt="戴圓眼鏡的 Nim 在書桌上觀察網球，手邊是電腦與聲波筆記。"></div>
</div>`;

function home(){
  return `<div class="wrap home">${hero()}
    <section class="recent">
      <div class="heading">${title('近期精選')}<a class="line" href="#videos">全部 ${videos.length} 部影片 ${icon('arrow',18)}</a></div>
      ${videos.length ? videoCards(videos.slice(0,3)) : archiveFallback()}
    </section>
    <section class="shelf">
      ${title('按主題探索')}
      <div class="topics">${topics.map(topic=>`<a href="${archiveLink(topic)}">
       <span>${html(topic)}</span><small>${videos.filter(v=>v.topic===topic).length} 部</small> ${icon('arrow',18)}
      </a>`).join('')}</div>
    </section>
    <section class="shelf">
      <div class="heading">${title('隨片實驗')}<a href="#astra-guide" class="line">Astra 本集資源 ${icon('arrow',18)}</a></div>
      ${episodeCards()}
    </section>
  </div>`;
}

function archiveFallback(){
  return `<p>影片庫暫時未能載入，請重新整理，或直接<a href="${channel}/videos" target="_blank" rel="noopener noreferrer">前往 YouTube</a> 觀看。</p>`;
}

function archive(){
  return `<div class="wrap inner library">
    ${back()}<div class="archive-head"><h1>影片庫</h1>
    <label class="search">${icon('search',20)}<input id="video-search" type="search" aria-label="搜尋影片" placeholder="搜尋工具、主題或關鍵字"></label></div>
    <div id="topics" class="buttons"><button data-topic="">全部</button>
    ${topics.map(t => `<button data-topic="${html(t)}">${html(t)}</button>`).join('')}</div>
    <p class="count" id="match-count" aria-live="polite"></p>
    <div id="video-results"></div>
    <button class="line" hidden id="clear-filter">${icon('again',17)}清除篩選</button>
  </div>`;
}

function setupArchive(params){
  const input=$('#video-search');
  input.value=params.get('q') || '';
  let topic=topics.includes(params.get('topic')) ? params.get('topic') : '';
  const fold=s=>s.normalize('NFKC').toLowerCase().replace(/[\s.-]+/g,'');
  function update(save){
    const term=fold(input.value);
    const list=videos.filter(v=>(!topic || v.topic===topic) &&
      fold([v.title,v.summary,v.topic].join(' ')).includes(term));
    for(const b of $$('#topics button'))b.setAttribute('aria-pressed',String(b.dataset.topic===topic));
    $('#match-count').textContent=list.length?'共 '+list.length+' 部影片':'找不到符合的影片。請更改關鍵字或主題。';
    $('#video-results').innerHTML=videos.length ? videoCards(list) : archiveFallback();
    $('#clear-filter').hidden=!!list.length;
    if(save){
      const query=new URLSearchParams();
      if(topic)query.set('topic',topic);
      if(input.value.trim())query.set('q',input.value.trim());
      history.replaceState(null,'','#videos'+(query.toString()?'?'+query:''));
    }
  }
  input.oninput=()=>update(true);
  choose('#topics',data=>{topic=data.topic;update(true)});
  $('#clear-filter').onclick=()=>{topic='';input.value='';update(true);input.focus()};
  update(false);
}

function labs(){
  return `<div class="wrap inner library">
    ${pageHead('隨片實驗','一個問題，兩次對照。先聽一聽、算一算，再看看自己的判斷和 AI 的答案是否一致。')}
    ${episodeCards()}
    <div class="actions"><a class="line" href="#astra-guide">GPT-6.3 Astra 正片與練習 ${icon('arrow',17)}</a><a class="line" href="#prompts">提示詞庫 ${icon('arrow',17)}</a></div>
  </div>`;
}

function astraGuide(){
  return `<section class="shelf">
    <div class="heading">${title('兩個隨片實驗')}<a class="line" href="#resources">逐份下載 ${icon('download',17)}</a></div>
    ${episodeCards()}
  </section>
  <section class="shelf">
    ${title('本集提示詞')}
    <p class="guide-note">展開指令查看所需材料，或直接複製到你慣用的 AI 工具。</p>
    ${[2,1,0].map(i=>promptCard('astra',i)).join('')}
    <div class="actions">${zip('astra','下載練習包 ZIP')}<a class="line" href="${gitLink}/tree/main/resources/astra" target="_blank" rel="noopener noreferrer">${icon('git',17)}在 GitHub 閱讀教材 ${icon('up',14)}</a></div>
    <p class="guide-note">練習包包括三份 CSV、提示詞、說明及參考答案。網頁使用合成聲音和模擬數據，不會送出訂單。</p>
  </section>`;
}

function detail(v){
  const hasGuide=guides[v.id]==='astra-guide';
  const others=videos.filter(other=>other.id!==v.id);
  const related=others.filter(other=>other.topic===v.topic).concat(others.filter(other=>other.topic!==v.topic)).slice(0,3);
  return `<div class="wrap inner library">
    ${back('videos','影片庫')}
    <div class="episode">
      <a class="screen-link" href="${onYoutube(v)}" target="_blank" rel="noopener noreferrer" aria-label="在 YouTube 觀看本集正片">${thumbnail(v,false)}<span class="play">${icon('play',24)}</span></a>
      <div><div class="metadata"><a href="${archiveLink(v.topic)}">${html(v.topic)}</a>${dateLabel(v)}</div>
      <h1>${html(v.title)}</h1><p>${html(v.summary)}</p>
      <div class="actions">
        <a class="btn" href="${onYoutube(v)}" target="_blank" rel="noopener noreferrer">${icon('play',17)}觀看正片</a>
        ${hasGuide?`<a class="line" href="${zipPath('astra')}" download>${icon('download',18)}下載練習包</a>
        <a class="line" href="${gitLink}/tree/main/resources/astra" target="_blank" rel="noopener noreferrer">GitHub 教材 ${icon('up',14)}</a>`:
        `<a class="line" href="${archiveLink(v.topic)}">同類影片 ${icon('arrow',17)}</a>`}
      </div></div>
    </div>
    ${hasGuide?astraGuide():''}
    ${related.length?`<section class="shelf"><div class="heading">${title('接着看')}<a href="#videos" class="line">全部影片 ${icon('arrow',17)}</a></div>${videoCards(related)}</section>`:''}
  </div>`;
}
function promptCard(ep,i){
const p=materials.astra[i],name=p.title;
const hint=['只需要這段文字，不必建立訂單。','一併提供 <a href="resources/astra/events.csv" download>events.csv</a>。','請使用有兩次落地的片段，並確認你可以分享畫面及聲音。'][i];
return `<div class="prompt" data-ep="${i===0?'shipping':'astra'}"><details><summary><span class="cat">${i===0?'免運門檻':'聲畫同步'}</span><strong>${name}</strong></summary><div class="promptbody"><p>${hint}</p><pre>${html(p.body)}</pre></div></details><button type="button" class="copy" data-copy="${ep}-${i}" aria-label="複製提示詞，${name}">${icon('copy',17)}<span>複製</span></button></div>`}
const pageHead=(h,p)=>`${back()}<h1>${h}</h1><p class="desc">${p}</p>`;
function prompts(){return `<div class="wrap inner">${pageHead('提示詞庫','按題目展開完整指令。複製後，連同對應材料交給工具，再回到實驗核對結果。')}
<div class="filter"><label class="search">${icon('search',19)}<input id="search" type="search" aria-label="搜尋提示詞" placeholder="搜尋落球、格號、免運…"></label><div class="buttons" id="chips"><button data-ep="all" aria-pressed="true">全部</button><button data-ep="astra" aria-pressed="false">聲畫同步</button><button data-ep="shipping" aria-pressed="false">免運門檻</button></div></div>
<p class="count" id="found" aria-live="polite">共 3 段提示詞</p>
<div id="results">${Object.keys(names).map(ep=>materials[ep].map((_,i)=>promptCard(ep,i)).join('')).join('')}</div>
<div class="footnote">${icon('download')}需要原始資料？<a href="#resources">前往資源下載</a></div></div>`}
function resources(){return `<div class="wrap inner">${pageHead('資源下載','想用自己的 AI 或試算表重做實驗？這裏可以直接下載隨片練習材料，毋須登入。')}
<section class="module resource"><div class="resintro"><div><div class="product">GPT-6.3 Astra</div><h2>聲畫同步與免運門檻</h2><p>練習包有四段模擬落球記錄和三筆訂單。先試着算出時間差，找出被多收運費的訂單，再用提示詞和參考答案核對。</p></div>${object('astra')}</div>
<div class="actions">${zip('astra','下載練習包 ZIP')}<span class="muted">v01　·　4.5 KB</span><a class="line" href="#astra-guide">本集正片與實驗 ${icon('arrow',16)}</a></div>
<details class="files" open><summary>逐份取用材料與解答</summary>
${[['events.csv','四段模擬事件'],['sync.csv','聲畫換算表'],['shipping.csv','免運測試表'],['prompts.md','三段提示詞'],['answers.md','參考答案及解說'],['README.md','練習說明']].map(([file,label])=>`<a href="resources/astra/${file}" download>${icon('download',17)}${label} <small>${file.split('.').pop().toUpperCase()}</small></a>`).join('')}</details></section>
<section class="module"><h2>${icon('git')} 公開資源庫</h2><p>2026 年 12 月 13 日　·　Astra 練習包 v01。可以在 GitHub 直接閱讀教材、查看更新紀錄，亦可在網頁複製提示詞。</p><div class="actions"><a class="line" href="https://github.com/thenimlab/thenimlab.github.io" target="_blank" rel="noopener noreferrer">前往 GitHub 資源庫 ${icon('up',16)}</a><a class="line" href="#prompts">查看提示詞 ${icon('arrow',17)}</a></div></section></div>`}
function about(){return `<div class="wrap inner">${back()}<div class="bio"><div><h1>關於 Nim 實驗室</h1><p>你好，我是 Nim。我用廣東話講解 AI 工具，從修圖、製作影片到處理日常工作，透過一個個例子，示範操作和核對結果的方法。</p>
<p>想由某個工具入手？在<a href="#videos">影片庫</a>搜尋名稱，或按主題挑選節目。每一集都有獨立頁面，附有實驗的集數還可以下載材料，跟着影片親自試一次。</p>
${networks()}</div><img src="assets/desk.png" alt="Nim 的實驗桌"></div>
<section class="module"><h2>材料從哪裏來？</h2><p>聲畫及免運實驗取材自 Nim 的 GPT-6.3 Astra 影片。網頁播放的是合成落球聲與模擬動畫，沒有呼叫 AI 或送出訂單。遇到資料不足時，保留未知也是一個答案。</p><h2>作品與使用說明</h2><p>網站與教材由 Nim 實驗室製作。首頁插畫以頻道原有角色為基礎，由 AI 輔助繪製。字體使用源泉圓體 GenSenRounded2 TW 2.100 的網頁子集。<a href="assets/fonts/OFL.txt" target="_blank" rel="noopener">字體授權</a></p><p>本網站沒有加入廣告或分析追蹤程式。練習材料可下載自用。其他作品的權利由原作者保留。</p></section></div>`}
const chapter=(ep,h,d)=>`${back('astra-guide','Astra 正片與實驗')}<div class="chapter"><div class="product">${names[ep]}</div><h1>${h}</h1><p class="desc">${d}</p></div>`;
const labEnd=next=>`<div class="actions">${zip('astra')}<a class="line" href="#resources">逐份取用材料 ${icon('arrow',17)}</a></div>
<div class="next"><span>另一個實驗</span><a href="#${next}">${next==='shipping'?'滿 100 元，還要付運費？':'球落地的聲音，慢了多少？'} ${icon('arrow')}</a></div>`;
function astra(){return `<div class="wrap inner">
${chapter('astra','球落地的聲音，慢了多少？','先打開裝置的聲音，播放 A、B 兩次落球。留意球碰到地面的一刻，哪次的聲音比較遲？')}
<section class="module"><div class="screen"><span id="round" aria-live="polite">準備播放</span><div class="court"></div><div class="ball-shadow"></div><img src="assets/ball.svg" id="bounce" alt="落球示意"><div class="wave"></div></div>
<div class="actions"><button class="btn" id="listen">${icon('play',18)}播放兩次落球</button>${watch(0,'觀看正片')}</div><p class="muted" id="soundnote">網頁會合成兩次撞擊聲，不會使用麥克風。裝置的音訊延遲可能影響聽感。</p>
<h3>哪一次的聲音慢了？</h3><div id="pick" class="buttons"><button data-guess="A">A　第一遍</button><button data-guess="B">B　第二遍</button><button data-guess="?">直接看對照</button></div>
<div class="answer" id="heard" hidden role="status"><h3 id="feedback"></h3><p>第一遍的聲音與落地同步。第二遍延後 <strong>0.4 秒</strong>。影片每秒有 60 格，所以相差 0.4 × 60 = 24 格。只看到「球落地」字幕，無法判斷聲音何時出現。</p><div class="diagram"><b>畫面</b><div><i></i></div><b>聲音</b><div><i></i><span>晚了 24 格</span></div></div>
<p>這是預先設定的對照。要檢查 AI 有沒有答對，請它列出觸地及聲音各自出現的時間，然後回到原始時間軸核對。</p>${watch(230,'03:50　怎樣問才方便查證？')}</div></section>
<section class="practice"><h2>換一段影片，自己驗證</h2><p>下載模擬事件表，把格號換成秒數，再與答案比較。若其中一個時間點無法判斷，請把缺少的證據寫下來。</p>
${[2,1].map(i=>promptCard('astra',i)).join('')}${labEnd('shipping')}</section></div>`}
function shipping(){return `<div class="wrap inner green">
${chapter('astra','滿 100 元，還要付運費？','店主承諾「滿 100 元免運費」。網站更新時少了一條等號。試三筆訂單，找出哪一筆會被多收運費。')}
<section class="module"><h2>試試這筆訂單</h2>
<div class="buttons" id="amounts">${[99,100,101].map(n=>`<button data-money="${n}">${n} 元</button>`).join('')}<label>自訂金額 <input id="amount" type="number" step="0.01" min="0" max="9999999" value="99" inputmode="decimal"></label></div>
<div class="pair compare"><div>舊版　金額 ≥ 100<b id="prior"></b></div><div>新版　金額 &gt; 100<b id="after"></b></div></div><p id="reason" role="status"></p>${watch(369,'06:09　回看免運驗算')}</section>
<section class="practice"><h2>把規則交給 AI，怎樣核對？</h2><p>先按店主的承諾填寫預期結果，再讓 AI 檢查兩個版本。把訂單金額改為 99.99 元和 100.01 元，看看兩條規則是否有分別。</p>${promptCard('astra',0)}${labEnd('astra')}</section></div>`}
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
const box=btn.closest('.prompt'),content=$('pre',box),str=content.textContent;
let done=false;
try{await navigator.clipboard.writeText(str);done=true}catch{
const input=document.createElement('textarea');input.className='temp';input.value=str;document.body.append(input);input.select();
try{done=document.execCommand('copy')}catch{}input.remove();btn.focus({preventScroll:true})
}
if(!done){$('details',box).open=true;const range=document.createRange();range.selectNodeContents(content);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);notify('已選取提示詞，請按複製。');return}
btn.innerHTML=icon('check',17)+'<span>已複製</span>';notify('已複製完整提示詞');setTimeout(()=>{btn.innerHTML=icon('copy',17)+'<span>複製</span>'},1900)
}
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',String(open));$('#menu').setAttribute('aria-label',open?'關閉選單':'開啟選單')}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
document.addEventListener('click',e=>{
const b=e.target.closest('[data-copy]');if(b)copyPrompt(b);
if(!e.target.closest('#menu'))menu(false);
const l=e.target.closest('a');if(!l)return;
if(l.classList.contains('skip')){e.preventDefault();$('#main').focus();return}
if(l.hash&&l.hash===location.hash&&!l.target){e.preventDefault();render()}
});
function render(){
  stopSound();menu(false);
  const [key,query]=location.hash.slice(1).split('?');
  const params=new URLSearchParams(query);
  const pages={home,labs,videos:archive,prompts,resources,about,astra,shipping};
  const titles={home:'廣東話 AI 教學與實測',videos:'影片庫',labs:'隨片實驗',prompts:'提示詞庫',resources:'資源下載',about:'關於 Nim',astra:'GPT-6.3 Astra 的落球實驗',shipping:'GPT-6.3 Astra 免運門檻'};
  const video=videos.find(v=>key===guides[v.id] || key==='video/'+v.id);
  const page=video?'videos':Object.hasOwn(pages,key)?key:'home';
  document.title=(video?video.title:titles[page])+'｜Nim 實驗室';
  $('#main').innerHTML=video?detail(video):pages[page]();
  const section=(page==='astra'||page==='shipping')?'labs':page;
  $$('#nav a').forEach(a=>{if(a.hash==='#'+section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  if(page==='videos'&&!video)setupArchive(params);
  if(page==='astra')setupAstra();if(page==='shipping')setupShipping();if(page==='prompts')setupLibrary();
  $('#main').focus({preventScroll:true});window.scrollTo(0,0)
}
if('scrollRestoration' in history)history.scrollRestoration='manual';
window.addEventListener('hashchange',render);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&ctx){stopSound();if($('#listen')){$('#listen').disabled=false;$('#round').textContent='已停止，請重新播放';$('.wave').classList.remove('hit')}}});
render()
