const eras = [
 {
  "name": [
   "야렛의 항해",
   "The Jaredite Voyage"
  ],
  "scenes": [
   [
    "h09",
    "셀렘 산의 열여섯 돌",
    "Sixteen Stones on Mount Shelem"
   ],
   [
    "x00a",
    "빛나는 거룻배 바다로",
    "Shining Barges Out to Sea"
   ],
   [
    "h10",
    "바위굴의 이더",
    "Ether in the Cave"
   ]
  ]
 },
 {
  "name": [
   "리하이의 여정",
   "Lehi's Journey"
  ],
  "scenes": [
   [
    "h11",
    "광야의 장막",
    "Tents in the Wilderness"
   ],
   [
    "h12",
    "리하이의 꿈 생명나무",
    "Lehi's Dream / The Tree of Life"
   ],
   [
    "x01a",
    "니파이의 배 약속의 땅으로",
    "Nephi's Ship Toward the Promised Land"
   ]
  ]
 },
 {
  "name": [
   "새 땅의 기록",
   "Records of a New Land"
  ],
  "scenes": [
   [
    "h13",
    "니파이가 지은 성전",
    "The Temple Nephi Built"
   ],
   [
    "h14",
    "숲속의 온종일 기도",
    "A Whole Day of Prayer in the Forest"
   ],
   [
    "s05",
    "베냐민 왕의 탑",
    "King Benjamin's Tower"
   ]
  ]
 },
 {
  "name": [
   "왕국과 예언자",
   "Kings and Prophets"
  ],
  "scenes": [
   [
    "h15",
    "빛나는 얼굴의 아빈아다이",
    "Abinadi's Shining Face"
   ],
   [
    "x03a",
    "몰몬의 물",
    "The Waters of Mormon"
   ],
   [
    "h16",
    "깊은 잠 새벽의 길",
    "Deep Sleep a Path at Dawn"
   ]
  ]
 },
 {
  "name": [
   "암몬과 앨마",
   "Ammon and Alma"
  ],
  "scenes": [
   [
    "h17",
    "길 위에서 돌이킨 청년들",
    "Young Men Who Turned Around"
   ],
   [
    "h18",
    "일어나 걷는 지에즈롬",
    "Zeezrom Rises and Walks"
   ],
   [
    "x04b",
    "칼을 땅에 묻다",
    "Swords Buried in the Earth"
   ]
  ]
 },
 {
  "name": [
   "자유를 지킨 사람들",
   "Defenders of Liberty"
  ],
  "scenes": [
   [
    "x05a",
    "자유의 기치",
    "The Title of Liberty"
   ],
   [
    "h19",
    "모로나이 같은 사람",
    "A Man Like Moroni"
   ],
   [
    "h20",
    "언제나 충실한 젊은이들",
    "Young Men True at All Times"
   ]
  ]
 },
 {
  "name": [
   "징조와 소망",
   "Signs and Hope"
  ],
  "scenes": [
   [
    "h21",
    "감옥의 불기둥",
    "Pillar of Fire in the Prison"
   ],
   [
    "h22",
    "성벽 위에서 외친 사무엘",
    "Samuel on the City Wall"
   ],
   [
    "s07",
    "밤이 오지 않은 날",
    "The Day Without Night"
   ]
  ]
 },
 {
  "name": [
   "방문과 평화",
   "The Visit and Peace"
  ],
  "scenes": [
   [
    "s08",
    "풍요 땅 성전에 비친 빛",
    "Light at the Temple in Bountiful"
   ],
   [
    "h23",
    "불에 둘러싸인 어린이들",
    "Children Encircled by Fire"
   ],
   [
    "h24",
    "가장 행복한 백성",
    "The Happiest People"
   ]
  ]
 },
 {
  "name": [
   "마지막 기록",
   "The Final Record"
  ],
  "scenes": [
   [
    "h25",
    "열다섯 살의 몰몬",
    "Mormon at Fifteen"
   ],
   [
    "h26",
    "판에 새긴 천 년의 기록",
    "A Thousand Years Engraved on Plates"
   ],
   [
    "s09",
    "홀로 남은 모로나이",
    "Moroni Alone"
   ]
  ]
 }
];
const $ = id => document.getElementById(id);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const lang = () => document.documentElement.lang;
const local = (ko, english) => lang() === 'ko' ? ko : (window.GP_SITE?.words?.[english] ?? english);
const languages = Object.fromEntries([...document.querySelectorAll('#siteLang option')].map(o => [o.value, o.textContent]));
const pad = n => String(n).padStart(2, '0');
const file = (id, thumb=false) => 'play/img/scenes' + (thumb ? '-s/' : '/') + id + '.webp';
const rail = $('rail'), art = $('art'), exhibit = $('exhibit');
const frame = document.querySelector('.frame');
const covers = [1,1,1,1,1,2,0,2,1];
let index = 0;
function label(el, ko, english) {
  el.setAttribute('aria-label', local(ko, english));
  el.title = local(ko, english);
}
function update() {
  document.querySelectorAll('.close').forEach(btn => label(btn,'닫기','Close'));
  label($('filmCC'),'자막','Captions');
  label($('filmExpand'),'전체 화면','Full screen');
  label($('back'),'앞 시대','Previous era');
  label($('forward'),'다음 시대','Next era');
  label($('prev'),'이전 그림','Previous painting');
  label($('next'),'다음 그림','Next painting');
  label($('zoom'),'그림 확대','Enlarge painting');
  label($('less'),'금판 축소','Zoom out');
  label($('more'),'금판 확대','Zoom in');
  label($('metal'),'방향키로 금판 돌리기','Rotate the plates with the arrow keys');
  const shots = document.querySelectorAll('.shot img');
  shots[0].alt = local('이야기 무대에서 암몬이 말하는 화면','Ammon speaking on the story stage');
  shots[1].alt = local('불에 둘러싸인 어린이들','Children encircled by fire');
  rail.replaceChildren(...eras.map((era,i)=>{
    const tile=document.createElement('button');
    tile.className='tile';
    tile.setAttribute('aria-haspopup','dialog');
    const image=new Image();
    image.loading='lazy';
    image.alt='';
    image.src=file(era.scenes[covers[i]][0],true);
    const number=document.createElement('small'), name=document.createElement('b');
    number.textContent=pad(i+1);
    name.textContent=local(...era.name);
    setTile(tile,image,era,i,number,name);
    return tile;
  }));
  requestAnimationFrame(track);
}
function step() {return rail.children[1].offsetLeft-rail.children[0].offsetLeft}
function track() {
  const first=Math.floor((rail.scrollLeft+2)/step());
  const visible=Math.min(9-first,Math.max(1,Math.floor((rail.clientWidth+15+rail.scrollLeft-first*step())/step())));
  $('position').textContent=pad(first+1)+(visible>1?'–'+pad(Math.min(9,first+visible)):'')+' / 09';
  $('back').disabled=rail.scrollLeft<=1;
  $('forward').disabled=rail.scrollLeft>=rail.scrollWidth-rail.clientWidth-1;
}
function scroll(dir){rail.scrollBy({left:dir*step(),behavior:reduced.matches?'instant':'smooth'})}
$('back').onclick=()=>scroll(-1);
$('forward').onclick=()=>scroll(1);
rail.addEventListener('scroll',track,{passive:true});
window.addEventListener('resize',track);
document.addEventListener('languagechange',update);
update();
function zoom(on){
  cancelSwipe();
  frame.classList.toggle('zoom',on);
  $('zoom').setAttribute('aria-pressed',String(on));
  if(on) {
    if(playing)setShow(false);
    label($('zoom'),'화면에 맞추기','Fit to window');
    centerImage();
  } else {
    label($('zoom'),'그림 확대','Enlarge painting');
    frame.scrollTo(0,0);
  }
}
function centerImage(){
  if(frame.classList.contains('zoom')) frame.scrollTo((frame.scrollWidth-frame.clientWidth)/2,(frame.scrollHeight-frame.clientHeight)/2);
}
function select(i,automatic=false) {
  if(!automatic&&playing)setShow(false);
  index=(i+27)%27;
  const era=Math.floor(index/3), part=index%3, entry=eras[era];
  const [pic,ko,english]=entry.scenes[part];
  const title=local(ko,english);
  zoom(false);
  $('period').textContent=(window.GP_SITE?.eras?.[era] ?? local('제'+(era+1)+'시대','Era '+(era+1)))+'  /  '+local(...entry.name);
  $('artTitle').textContent=title;
  $('pageIndex').textContent=pad(index+1)+' / 27';
  setPainting(pic,title);
  const strip=$('strip');
  if (strip.dataset.era!==String(era)) {
    strip.dataset.era=String(era);
    strip.replaceChildren(...entry.scenes.map(([id,k,e],j)=>{
      const btn=document.createElement('button'), img=new Image();
      img.src=file(id,true);
      img.alt=local(k,e);
      btn.append(img);
      btn.onclick=()=>select(era*3+j);
      return btn;
    }));
  }
  [...strip.children].forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===part)));
}
$('prev').onclick=()=>select(index-1);
$('next').onclick=()=>select(index+1);
$('zoom').onclick=()=>zoom(!frame.classList.contains('zoom'));
$('painting').onclick=() => {if(!suppressClick)$('zoom').click()};
art.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault(); select(index+(e.key==='ArrowRight'?1:-1));
  }
});
const picture=$('painting');
let swipe, suppressClick=false;
function cancelSwipe(){
  if(!swipe)return;
  const {id}=swipe;
  swipe=null;
  suppressClick=true;
  frame.classList.remove('dragging');
  if(picture.hasPointerCapture(id))picture.releasePointerCapture(id);
}
picture.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  if(!e.isPrimary){cancelSwipe();return}
  if(swipe)return;
  suppressClick=false;
  swipe={id:e.pointerId,x:e.clientX,y:e.clientY,left:frame.scrollLeft,top:frame.scrollTop};
  picture.setPointerCapture(e.pointerId);
});
picture.addEventListener('pointermove',e=>{
  if(e.pointerId!==swipe?.id)return;
  if(!(e.buttons&1)){cancelSwipe();return}
  const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
  if(!suppressClick&&Math.hypot(dx,dy)<(e.pointerType==='touch'?11:5))return;
  suppressClick=true;
  // Zoomed touch gestures use native scrolling and pinch zoom.
  if(e.pointerType!=='touch'){
    frame.classList.add('dragging');
    if(frame.classList.contains('zoom'))frame.scrollTo(swipe.left-dx,swipe.top-dy);
  }
});
picture.addEventListener('pointerup',e=>{
  if(e.pointerId!==swipe?.id)return;
  const dx=e.clientX-swipe.x,dy=e.clientY-swipe.y;
  const tap=!suppressClick&&Math.hypot(dx,dy)<(e.pointerType==='touch'?11:5);
  cancelSwipe();
  suppressClick=!tap;
  if(!frame.classList.contains('zoom')&&Math.abs(dx)>Math.max(36,1.5*Math.abs(dy))){
    select(index+(dx<0?1:-1));
  }
});
for(const event of ['pointercancel','lostpointercapture'])picture.addEventListener(event,e=>{
  if(e.pointerId===swipe?.id)cancelSwipe();
});
window.addEventListener('blur',cancelSwipe);
art.addEventListener('close',()=>{delete $('strip').dataset.era;cancelSwipe()});
// The title card starts at 62 s. Its star is at 30% of the picture height.
// Keep the question in the sky above it. The timed voice captions stay below the picture.
const closingQuestions = {
  ko: '오늘의 선택은 어떤 이야기로 남을까요?',
  en: 'What story will your choices tell?',
  es: '¿Qué historia contarán tus decisiones?',
  fr: 'Quelle histoire raconteront vos choix ?',
  de: 'Welche Geschichte erzählt deine Wahl?',
  ja: '今日の選択はどんな物語になるでしょう？',
  'zh-Hant': '你今天的選擇會寫下怎樣的故事？',
  tl: 'Anong kuwento ang lilikhain ng pasiya mo?',
  ru: 'Какую историю расскажет твой выбор?',
  vi: 'Lựa chọn hôm nay sẽ viết nên câu chuyện nào?'
};
function syncQuestion(video, layer) {
  const left = (Number.isFinite(video.duration) ? video.duration : 69.5) - video.currentTime;
  const show = !video.ended && video.currentTime >= 63 && left <= 5.25 && left > 0;
  if (show === layer.hidden) layer.hidden = !show;
  if (!show) return;
  const phase = Math.min(1, (5.25 - left) / .85, left / .8);
  layer.style.setProperty('--reveal', String(phase));
  layer.classList.toggle('running', !video.paused && !video.seeking);
}

const cinema=$('cinema'), film=$('film');
const filmPrint=document.createElement('div'), question=document.createElement('div');
filmPrint.className='intro-print';
question.className='intro-question';
question.hidden=true;
question.setAttribute('aria-live','polite');
question.append(document.createElement('span'));
film.replaceWith(filmPrint);
filmPrint.append(film,question);
const viewer=cinema.querySelector('.viewer'), caption=$('filmCaption');
const cc=$('filmCC'), expand=$('filmExpand');
let activeTrack=null;
function captionText(cue){
  const text=cue.text.trim();
  return activeTrack.srclang==='ko'?text.replace(/[,，]/g,''):text;
}
function syncCaption(){
  if(!activeTrack)return;
  syncQuestion(film,question);
  const track=activeTrack.track;
  // Hidden keeps the VTT clock active without painting over the picture.
  if(track.mode!=='hidden')track.mode='hidden';
  const next=film.ended||cc.getAttribute('aria-pressed')==='false'?''
    :Array.from(track.activeCues||[],captionText).join(' ');
  if(caption.textContent!==next)caption.textContent=next;
}
function clearCaption(){
  if(activeTrack){
    activeTrack.track.removeEventListener('cuechange',syncCaption);
    activeTrack.onload=null;
    activeTrack=null;
  }
  caption.textContent='';
  question.hidden=true;
  delete caption.parentElement.dataset.reserve;
}
for(const event of ['seeking','seeked','loadedmetadata','durationchange','timeupdate','play','pause','ended'])film.addEventListener(event,syncCaption);
film.textTracks.addEventListener('change',syncCaption);
cc.onclick=()=>{
  cc.setAttribute('aria-pressed',String(cc.getAttribute('aria-pressed')!=='true'));
  syncCaption();
};
function expanded(on){
  cinema.classList.toggle('expanded',on);
  const name=on?local('전체 화면 닫기','Exit full screen'):local('전체 화면','Full screen');
  expand.setAttribute('aria-label',name);
  expand.title=name;
  expand.setAttribute('aria-pressed',String(on));
}
function leaveFilmScreen(){
  if(document.fullscreenElement===viewer)document.exitFullscreen().catch(()=>{});
  expanded(false);
}
expand.onclick=async()=>{
  if(cinema.classList.contains('expanded')){leaveFilmScreen();return}
  // Keep the captions and controls in the same full-screen element. On phones
  // without element fullscreen the dialog itself fills the available window.
  expanded(true);
  if(viewer.requestFullscreen&&document.fullscreenEnabled){
    try{await viewer.requestFullscreen()}catch{}
  }
};
document.addEventListener('fullscreenchange',()=>{
  if(cinema.open)expanded(document.fullscreenElement===viewer);
});
cinema.addEventListener('cancel',e=>{
  if(cinema.classList.contains('expanded')){e.preventDefault();leaveFilmScreen()}
});
function openFilm(lang) {
  const source='play/video/intro-'+lang+'.mp4';
  if(cinema.open&&film.getAttribute('src')===source)return;
  film.pause();
  clearCaption();
  caption.lang=film.lang=question.lang=lang;
  question.firstElementChild.textContent=closingQuestions[lang]||closingQuestions.en;
  cc.setAttribute('aria-label',local('자막','Captions'));
  cc.title=cc.getAttribute('aria-label');
  expanded(cinema.classList.contains('expanded'));
  const track=activeTrack=document.createElement('track');
  track.kind='captions';
  track.srclang=lang;
  track.label=languages[lang];
  track.src='play/video/intro-'+lang+'.vtt';
  track.onload=()=>{
    if(activeTrack!==track)return;
    // Reserve enough space for the longest line even between two cues.
    caption.parentElement.dataset.reserve=Array.from(track.track.cues||[],captionText)
      .reduce((a,b)=>a.length>=b.length?a:b,'');
    syncCaption();
  };
  film.replaceChildren(track);
  film.src=source;
  track.track.mode='hidden';
  track.track.addEventListener('cuechange',syncCaption);
  if(!cinema.open)cinema.showModal();
  // Some browsers require a second tap for links opened from another app.
  film.play().catch(()=>{ if(cinema.open&&activeTrack===track)film.focus({preventScroll:true}); });
}
// On a slow connection the film can open before the visitor's language has loaded.
// Links that name a language keep it.
let filmFollows=false;
$('watch').onclick=()=>{filmFollows=true;openFilm(lang())};
document.addEventListener('languagechange',()=>{if(filmFollows&&cinema.open)openFilm(lang())});
cinema.addEventListener('close',()=>{
  // A queued close event can arrive after the next language link has already opened.
  if(cinema.open)return;
  filmFollows=false;
  clearCaption();
  leaveFilmScreen();
  film.pause();
  film.removeAttribute('src');
  film.replaceChildren();
  film.load();
});
for(const d of [art,exhibit,cinema]){
  d.querySelector('.close').onclick=()=>d.close();
  d.addEventListener('click',e=>{if(e.target===d)d.close()});
}
// The light is attached to the painted chest even when the sky is cropped.
function sparks() {
  const box=$('motes');
  box.replaceChildren();
  if(reduced.matches) return;
  const w=box.clientWidth,h=box.clientHeight,ratio=Math.max(w/2400,h/1350);
  const [px,py]=getComputedStyle(box.previousElementSibling).objectPosition.split(' ').map(p=>parseFloat(p)/100);
  const x=ratio*1690+(w-2400*ratio)*px,y=ratio*870+(h-1350*ratio)*py;
  for(let i=0;i<19;i++) {
    const dot=document.createElement('i');
    const size=1+(i%3)*.55;
    Object.assign(dot.style,{width:size+'px',height:size+'px',left:x+Math.sin(i*7.5)*ratio*132+'px',top:y+Math.cos(i*1.3)*ratio*25+'px',animationDelay:(-i*1.81)+'s',animationDuration:5+i%5+'s'});
    dot.style.setProperty('--dx',Math.cos(i*29)*27+'px');
    box.append(dot);
  }
}
new ResizeObserver(sparks).observe($('motes'));
reduced.addEventListener('change',sparks);

let model;
function fallback() {
  $('poster').hidden=false;
  $('poster').alt=local('금판 원화','Painting of the plates');
  $('tools').hidden=$('metal').hidden=true;
  $('help').textContent=local('이 기기에서는 금판 원화로 감상할 수 있습니다.','Showing the original painting because 3D is unavailable on this device.');
}
$('inspect').onclick=async()=>{
  exhibit.showModal();
  $('help').textContent=local('금판을 준비하고 있습니다.','Preparing the plates…');
  $('tools').hidden=true;
  try {
    if(!model) model=(await import('./plates.js')).createViewer($('metal'),exhibit,fallback);
    if(!exhibit.open)return;
    $('metal').hidden=$('tools').hidden=false;
    $('poster').hidden=true;
    model.open();
    $('help').textContent=local('손가락이나 마우스로 돌려 보세요. 두 손가락으로 확대할 수 있어요.','Drag or use arrow keys to rotate. Pinch to zoom.');
  } catch(error) { console.warn(error);fallback() }
};
exhibit.addEventListener('close',()=>model?.stop());

// Shareable entries open in place and keep the original URL after closing.
// Hovering across a painting previews the three real scenes of that era.
function setTile(tile,image,era,i,number,name){
  image.draggable=false;
  const marks=document.createElement('span'),info=document.createElement('span'),detail=document.createElement('span');
  marks.className='era-marks';info.className='era-info';detail.className='era-caption';
  const expand=document.createElement('span');
  expand.className='era-zoom';expand.innerHTML='<svg aria-hidden="true"><use href="#open"/></svg>';
  const meter=era.scenes.map(()=>document.createElement('i'));marks.append(...meter);
  for(const item of [marks,expand,detail])item.setAttribute('aria-hidden','true');
  info.append(name,detail,marks);tile.append(image,number,expand,info);
  const slides=[];slides[covers[i]]=image;
  let active=covers[i],request=active;
  function paint(j){
    if(j!==request||!slides[j])return;
    slides[active].classList.remove('is-cover');
    slides[j].classList.add('is-cover');
    active=j;
    detail.textContent=local(...era.scenes[j].slice(1));
    meter.forEach((mark,k)=>mark.classList.toggle('bright',k===j));
  }
  paint(active);
  function show(j){
    if(request===j)return;
    request=j;
    if(!slides[j]){
      const img=slides[j]=new Image();
      img.draggable=false;img.alt='';img.decoding='async';
      img.onload=()=>paint(j);
      img.onerror=()=>{if(j===request)request=active};
      img.src=file(era.scenes[j][0],true);
      tile.prepend(img);
    }else if(slides[j].complete&&slides[j].naturalWidth)paint(j);
  }
  tile.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||e.buttons||reduced.matches)return;
    const r=tile.getBoundingClientRect();
    const x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
    const y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
    tile.style.setProperty('--gx',x*100+'%');tile.style.setProperty('--gy',y*100+'%');
    tile.style.setProperty('--lean',(x-.5)*7+'deg');
    show(Math.min(2,Math.floor(3*x)));
  });
  tile.addEventListener('pointerleave',()=>{show(covers[i]);tile.style.removeProperty('--lean')});
  tile.onclick=()=>{art.showModal();select(i*3+active)};
}

// A presentation only starts by explicit request. Manual navigation pauses it.
const showLabels={
 ko:['27장 이어보기','자동 재생','잠시 멈추기'],
 en:['Play all 27','Play slideshow','Pause slideshow'],
 ja:['全27枚を再生','自動再生','一時停止'],
 'zh-Hant':['播放全部 27 張','自動播放','暫停播放'],
 es:['Ver las 27','Reproducir','Pausar'],
 fr:['Voir les 27','Lecture','Pause'],
 de:['Alle 27 zeigen','Abspielen','Pausieren'],
 ru:['Все 27 картин','Смотреть','Пауза'],
 vi:['Xem cả 27 tranh','Tự động phát','Tạm dừng'],
 tl:['Lahat ng 27','I-play','I-pause']
};
const presentation=$('showGallery'),toggle=$('toggleGallery');
const hold=4800;
let playing=false,timer=0,fill,loadID=0,displayed=false;
function translateShow(){
  const [start,play,stop]=showLabels[lang()]||showLabels.en;
  presentation.querySelector('span').textContent=start;
  toggle.setAttribute('aria-label',playing?stop:play);
  toggle.title=playing?stop:play;
}
function stopClock(){
  clearTimeout(timer);timer=0;
  fill?.cancel();fill=null;
}
function startClock(){
  stopClock();
  if(!displayed||!art.open||!playing||document.hidden)return;
  if(!reduced.matches&&Element.prototype.animate)fill=art.querySelector('.slide-time i').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:hold,fill:'forwards'});
  timer=setTimeout(()=>{
    if(!playing||document.hidden||!art.open)return;
    if(index===26)setShow(false);
    else select(index+1,true);
  },hold);
}
function setShow(value){
  playing=value;
  toggle.setAttribute('aria-pressed',String(value));
  art.classList.toggle('presenting',value);
  $('artTitle').setAttribute('aria-live',value?'off':'polite');
  translateShow();startClock();
}
function setPainting(pic,title){
  const painting=$('painting'),id=++loadID;
  displayed=false;stopClock();
  painting.alt=title;
  const loaded=()=>{
    if(id!==loadID)return;
    displayed=true;
    if(art.open&&!reduced.matches&&painting.animate&&!frame.classList.contains('zoom')){
      painting.getAnimations().forEach(anim=>anim.cancel());
      painting.animate([{opacity:.4,transform:'scale(.988)'},{opacity:1,transform:'scale(1)'}],{duration:340,easing:'ease-out'});
    }
    centerImage();startClock();
  };
  painting.onload=loaded;
  painting.onerror=()=>{
    if(id!==loadID)return;
    painting.onerror=()=>{if(id===loadID)setShow(false)};
    painting.src=file(pic,true);
  };
  painting.src=file(pic);
}
presentation.onclick=()=>{
  art.showModal();select(0);setShow(true);toggle.focus({preventScroll:true});
};
toggle.onclick=()=>{
  if(!playing&&index===26)select(0);
  if(!playing&&frame.classList.contains('zoom'))zoom(false);
  setShow(!playing);
};
art.addEventListener('close',()=>{if(!art.open){setShow(false);loadID++;stopClock()}});
document.addEventListener('visibilitychange',startClock);
window.addEventListener('pagehide',stopClock);
window.addEventListener('pageshow',startClock);
document.addEventListener('languagechange',()=>{
  translateShow();
  if(art.open){delete $('strip').dataset.era;select(index,playing)}
});
reduced.addEventListener('change',startClock);
translateShow();

// Use native touch scroll. Mouse drags and left/right keys can also move the strip.
let dragging=null,blockTap=false;
rail.addEventListener('pointerdown',e=>{
  if(e.button!==0||!e.isPrimary)return;
  blockTap=false;
  if(e.pointerType!=='mouse')return;
  dragging={x:e.clientX,y:e.clientY,id:e.pointerId,left:rail.scrollLeft};
});
rail.addEventListener('dragstart',e=>e.preventDefault());
rail.addEventListener('pointermove',e=>{
  if(dragging?.id!==e.pointerId)return;
  if(!(e.buttons&1)){dropRail();return}
  const dx=e.clientX-dragging.x;
  if(!blockTap){
    if(Math.abs(dx)<6||Math.abs(dx)<Math.abs(e.clientY-dragging.y))return;
    blockTap=true;rail.setPointerCapture(e.pointerId);rail.classList.add('sweeping');
  }
  rail.scrollLeft=dragging.left-dx;
});
function dropRail(){
  if(!dragging)return;
  const {id,left}=dragging;
  dragging=null;
  if(rail.hasPointerCapture(id))rail.releasePointerCapture(id);
  if(!blockTap)return;
  const delta=rail.scrollLeft-left;
  const target=Math.abs(delta)>18&&Math.abs(delta)<step()*.5?left+Math.sign(delta)*step():Math.round(rail.scrollLeft/step())*step();
  rail.classList.remove('sweeping');rail.scrollTo({left:target,behavior:reduced.matches?'instant':'smooth'});
}
for(const event of ['pointerup','pointercancel','lostpointercapture'])rail.addEventListener(event,dropRail);
window.addEventListener('blur',dropRail);
rail.addEventListener('click',e=>{
  if(blockTap&&e.detail){e.preventDefault();e.stopPropagation()}
  blockTap=false;
},true);
rail.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
  e.preventDefault();
  const i=[...rail.children].indexOf(e.target);
  const n=e.key==='Home'?0:e.key==='End'?8:Math.max(0,Math.min(8,i+(e.key==='ArrowRight'?1:-1)));
  const next=rail.children[n];
  next.focus({preventScroll:true});
  next.scrollIntoView({inline:'nearest',block:'nearest',behavior:reduced.matches?'instant':'smooth'});
});

const entry=location.hash.match(/^#era-([1-9])$/);
function filmEntry(){
  const route=location.hash.match(/^#intro(?:-(ko|en|es|fr|de|ja|zh-Hant|tl|ru|vi))?$/);
  if(route){filmFollows=!route[1];openFilm(route[1]||lang())}
  else if(cinema.open)cinema.close();
}
filmEntry();
window.addEventListener('hashchange',filmEntry);
if(location.hash==='#plates') $('inspect').click();
else if(entry) rail.children[Number(entry[1])-1].click();

// Overlay in the 2000 x 1280 coordinates of the world painting.
const frontierTrail = (() => {
  // Follow the stone plazas and the two bridge decks. Sample by distance so
  // the guide light never changes speed at a tight bend.
  const knots = [
    [1200,655],[1260,664],[1339,680],[1406,693],[1480,701],[1518,694],
    [1556,661],[1592,630],[1642,605],[1677,597],[1720,595],
    [1669,586],[1620,575],[1596,557],[1599,527],[1619,473],[1621,440],
    [1599,413],[1552,383],[1498,360],[1446,352],[1380,355],
    [1303,358],[1270,365],[1256,403],[1258,438],[1275,460],[1318,490],
    [1339,514],[1344,549],[1336,605],[1323,633],[1302,647],[1260,654]
  ];
  const path = new Path2D(),points = [],n = knots.length;
  let distance = 0, last;
  for(let i=0;i<n;i++){
    const a=knots[(i+n-1)%n], b=knots[i], c=knots[(i+1)%n], d=knots[(i+2)%n];
    for(let j=0;j<12;j++){
      const u=j/12, v=u*u, w=u*v;
      const xy=k=>b[k]+.5*((c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*v+(3*(b[k]-c[k])+d[k]-a[k])*w);
      const x=xy(0),y=xy(1);
      if(last)distance+=Math.hypot(x-last.x,y-last.y);
      points.push(last={x,y,d:distance});
      if(points.length===1)path.moveTo(x,y);else path.lineTo(x,y);
    }
  }
  path.closePath();
  const markers=[points[0],points[120],points[252]];
  distance+=Math.hypot(last.x-points[0].x,last.y-points[0].y);
  points.push({...points[0],d:distance});
  function along(s){
    s=(s+distance)%distance;
    let a=0,b=points.length-1;
    while(b-a>1){const j=(a+b)>>1;if(points[j].d<=s)a=j;else b=j}
    const p=points[a],q=points[b],f=(s-p.d)/(q.d-p.d);
    return [p.x+(q.x-p.x)*f,p.y+(q.y-p.y)*f];
  }
  return {path,markers,distance,along};
})();
function drawFrontier(g,t,calm){
  if(calm)t=0;
  const {path,markers,distance,along}=frontierTrail;
  const circle=(x,y,r,fill,edge,width=1)=>{
    g.beginPath();g.arc(x,y,r,0,Math.PI*2);
    if(fill){g.fillStyle=fill;g.fill()}
    if(edge){g.lineWidth=width;g.strokeStyle=edge;g.stroke()}
  };
  const glow=(x,y,r,color)=>{
    const a=g.createRadialGradient(x,y,0,x,y,r);
    a.addColorStop(0,color+'ec');a.addColorStop(.34,color+'80');a.addColorStop(1,color+'00');
    g.fillStyle=a;g.fillRect(x-r,y-r,r*2,r*2);
  };
  function star(x,y,r,fill,edge){
    g.beginPath();
    g.moveTo(x,y-r*1.16);
    for(const [dx,dy]of [[.27,-.29],[1,0],[.27,.29],[0,1.16],[-.27,.29],[-1,0],[-.27,-.29]])g.lineTo(x+dx*r,y+dy*r);
    g.closePath();g.fillStyle=fill;g.fill();
    if(edge){g.strokeStyle=edge;g.lineWidth=2.5;g.stroke()}
  }
  g.save();
  g.lineCap='round';g.lineJoin='round';
  for(const [w,color]of [[23,'#361c114f'],[15,'#573319a1'],[9,'#ffac2866']]){
    g.strokeStyle=color;g.lineWidth=w;g.stroke(path);
  }
  g.setLineDash([10,17]);g.strokeStyle='#ffe28c';g.lineWidth=7;g.stroke(path);
  g.setLineDash([]);
  const s=((.19+t/10)%1)*distance;
  if(!calm){
    for(let i=28;i>0;i--){
      const [x,y]=along(s-i*3);
      g.globalAlpha=1-i/29;circle(x,y,8-i*.22,'#ffd359');
    }
    g.globalAlpha=1;
    const [x,y]=along(s);
    glow(x,y,48,'#ffba32');circle(x,y,10,'#ffffed','#ffda70',3);
  }
  for(const {x,y,d} of markers){
    const gap=Math.abs(d-s),near=Math.max(0,1-Math.min(gap,distance-gap)/170);
    const f=(t*.47+d/distance)%1;
    glow(x,y,82+near*38,'#ffb630');
    if(!calm){
      g.globalAlpha=(1-f)*.79;
      circle(x,y,48+f*43,null,'#ffe49c',3.5);
      g.globalAlpha=1;
    }
    circle(x,y,43,'#062527e6','#422819',6);
    circle(x,y,43,null,'#ffdc83',4);
    circle(x,y,34,null,'#84ead6',2.5);
    star(x,y,23+near*3,'#ffdc73','#ffefa8');
    circle(x,y,5,'#fffce6');
    for(let i=0;i<4;i++)circle(x+43*Math.cos(i*1.571),y+43*Math.sin(i*1.571),4,'#fff5c6');
  }
  // Brief wind glints are confined to water.
  for(const [x,y] of [[508,403],[659,512],[551,620],[627,696],[692,814],[1406,525],[1461,591],[1975,549],[1881,268]]){
    const a=calm?.28:Math.max(0,Math.sin(t*1.42+x*4.71))**5;
    if(a<.03)continue;
    g.globalAlpha=a*.75;
    glow(x,y,24,'#55f8f3');star(x,y,6+5*a,'#defffb');
  }
  g.restore();
}

// lamp-room.webp is painted at 1672 by 941. All highlights stay in that space.
function drawLampFire(g,t,calm){
 const {sin,cos,PI}=Math;
 const glow=(x,y,r,h,rgb,power)=>{
   if(power<.012)return;
   g.save();
   g.translate(x,y);g.scale(r,h);
   const fade=g.createRadialGradient(0,0,0,0,0,1);
   fade.addColorStop(0,rgb+'ff');fade.addColorStop(.29,rgb+'8a');fade.addColorStop(.67,rgb+'24');fade.addColorStop(1,rgb+'00');
   g.fillStyle=fade;g.globalAlpha=power;
   g.fillRect(-1,-1,2,2);
   g.restore();
 };
 const glint=(x,y,intensity,radius)=>{
   if(intensity<.03)return;
   glow(x,y,radius*1.4,radius*1.3,'#ffca62',intensity*.8);
   g.save();g.translate(x,y);g.scale(radius,radius);
   g.fillStyle='#ffffdd';g.globalAlpha=intensity;
   g.beginPath();g.moveTo(0,-.77);
   for(let i=0;i<4;i++){
     g.quadraticCurveTo(0,0,i%2?.77:1,0);
     g.rotate(PI/2);
   }
   g.closePath();g.fill();g.restore();
 };
 const flicker=v=>.55*sin(v*3.39)+.3*sin(v*7.65+.5)+.15*cos(v*12.9+1.7);
 const flame=(x,y,k,v)=>{
   const heat=flicker(v),bend=16*sin(2.2*v)+6*sin(6.7*v);
   const height=153+16*heat;
   glow(x+bend*.5,y-95*k,233*k,216*k,'#fc7416',.38+.16*heat);
   glow(x,y-53*k,90*k,129*k,'#ffbc3f',.54+.15*heat);
   g.save();g.translate(x,y);g.scale(k,k);
   // Let the point bend downwind while the fuel stays anchored to the wick.
   const fire=g.createLinearGradient(0,5,0,-height);
   for(const [a,c] of [[0,'#b77afa90'],[.14,'#ffffbf'],[.41,'#fff4a8'],[.72,'#ffab20'],[1,'#ff6106b4']])fire.addColorStop(a,c);
   g.fillStyle=fire;g.beginPath();g.moveTo(-13,3);
   g.bezierCurveTo(-37,-39,4-bend*.67,-100,bend,-height);
   g.bezierCurveTo(8+bend,-118,9-bend*.26,-88,19,-45);
   g.bezierCurveTo(26,-17,20,-3,13,3);
   g.quadraticCurveTo(1,-35,-13,3);g.fill();
   g.fillStyle='#fffef2';g.beginPath();g.moveTo(-12,-12);
   g.quadraticCurveTo(-15,-45,-bend*.23,-89-heat*11);
   g.quadraticCurveTo(12,-50,13,-13);
   g.quadraticCurveTo(0,-36,-12,-12);g.fill();
   g.restore();
 };
 g.save();
 const heat=calm?0:flicker(t);
 glow(883,443,302,126,'#ffb432',.19+.08*heat);
 glow(648,627,255,84,'#ffd054',.18+.12*heat);
 glow(713,313,182,204,'#ff8012',.25+.09*heat);
 if(!calm){
   flame(712,376,1,t);
   flame(257,536,.395,t+.66);
   flame(1581,560,.417,t+1.94);
   flame(39,800,.65,t+2.71);
   // Heat carries light ash upward before the mountain breeze takes over.
   for(let i=0;i<17;i++){
     const seed=i*3.713;
     const p=(i*.618034+t/(3.1+.19*(i%9)))%1;
     const x=712+sin(seed)*32+(155*sin(seed*1.2)+33)*p+26*sin(seed+p*8)*p;
     const y=320-p*(212+90*cos(seed))+.38*(x-712);
     const r=1.6+1.8*cos(seed)**2;
     const a=sin(p*PI)*(.76+.24*sin(t*5.43+seed));
     if(a<.05)continue;
     glow(x,y,5*r,5*r,'#ff9724',a*.71);
     g.globalAlpha=a;g.fillStyle='#ffec9c';g.beginPath();
     g.ellipse(x,y,r*.76,r*1.22,cos(seed+p*8)*.42,0,2*PI);g.fill();
   }
   g.globalAlpha=1;
   for(const [x,y,phase] of [[374,287,1],[501,349,3],[330,375,6],[587,382,10],[401,429,15]])
     glow(x,y,28,20,'#ffa52b',.36+.24*flicker(t+phase));
   // A specular sweep across the raised edges of the plates and lamp.
   for(const [x,y,phase,r] of [[275,712,.2,24],[508,683,.7,26],[654,664,1.15,35],[724,395,2.4,30],[1021,380,3.8,28],[1134,265,4.4,24],[1360,283,5,24]]){
     const k=Math.max(0,cos((t-phase)*PI/3.4))**17;
     glint(x,y,k,r);
   }
 }
 g.restore();
}

// A brass light dial with nine inlaid stones. The small stones mirror the village lamps.
function paintPrism(g,t,still,n) {
 const {PI,sin,cos}=Math,turn=PI*2;
 let c=g,seed=73;
 const random=()=> (seed=seed*16807%2147483647)/2147483647;
 const colors=(grad,list)=>{list.forEach((v,i)=>grad.addColorStop(i/(list.length-1),'#'+v));return grad};
 function halo(x,y,r,...list) {
   c.fillStyle=colors(c.createRadialGradient(x,y,0,x,y,r),list);
   c.fillRect(x-r,y-r,2*r,2*r);
 }
 function ring(x,y,r,fill,line,width=1) {
   c.beginPath();c.arc(x,y,r,0,turn);
   if(fill){c.fillStyle=fill;c.fill()}
   if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke()}
 }
 function path(d,fill,line,w=1) {
   const p=new Path2D('M'+d);
   if(fill){c.fillStyle=fill;c.fill(p)}
   if(line){c.strokeStyle=line;c.lineWidth=w;c.stroke(p)}
 }
 function gem(x,y,scale) {
   c.save();c.translate(x,y);c.scale(scale,scale);
   const b=colors(c.createLinearGradient(-60,-74,52,110),['ffffce','a2ffde','2accad','02817b','072c4d']);
   path('0 -100 58 -37 68 25 0 103 -68 25 -58 -37Z',b,'#e2ffe8',2);
   for(const d of [1,-1]){
     c.save();c.scale(d,1);
     path('0 -99 22 -41 57 -37Z',d>0?'#b9ffe6':'#fffedf');
     path('57 -37 22 -41 43 21Z',d>0?'#66edc9':'#116e7e');
     path('57 -37 43 21 67 25Z',d>0?'#0b6c78':'#46ffdf');
     path('0 101 43 21 67 25Z',d>0?'#073950':'#0f8783');
     path('0 101 43 21 0 42Z',d>0?'#11b29e':'#35f6c9');
     path('0 -99 22 -41 0 -23Z',d>0?'#22bca5':'#70f8cf');
     path('0 -23 22 -41 43 21 0 42',d>0?'#17646f70':'#d7ffe549','#afffedbe',1.3);
     path('0 101 0 -23 57 -37',0,'#f4ffe85e',1.4);
     c.restore();
   }
   c.restore();
 }
 if(!paintPrism.plate){
   const plate=document.createElement('canvas');plate.width=800;plate.height=400;
   c=plate.getContext('2d');if(!c)return;
   c.fillStyle='#061925';c.fillRect(0,0,800,400);
   halo(394,188,474,'279480','0e494c','051b27','020e1a');
   const gold=colors(c.createLinearGradient(234,62,538,368),['693d1d','ffe39d','af712b','ffdf91','8d531c','f7c175']);
   for(let i=0;i<9;i++)ring(400,203,210+i*31,null,'#7ac9b728',i%4===0?3:1);
   for(let k=0;k<16;k++){
     c.save();c.translate(400,203);c.rotate(turn*k/16);
     path('205 0 339 -17 486 0 335 14Z','#1f736622','#a6ebcb3b');
     path('239 0 363 -7 411 0 357 6Z','#d2b47938');
     c.restore();
   }
   for(let i=0;i<1350;i++)ring(random()*800,random()*400,random()*1.7,'#ddffc62b');
   ring(400,203,190,'#021620',gold,4);
   ring(400,203,180,'#084142',gold,2);
   ring(400,203,165,'#051c27',gold,4);
   for(let i=0;i<90;i++){
     c.save();c.translate(400,203);c.rotate(i*turn/90);
     path('0 -168V-177',null,'#ffd78992',1.5);c.restore();
   }
   ring(400,203,156,null,'#8c672e',2);
   ring(400,203,125,null,gold,1.5);
   for(let i=0;i<8;i++){
     c.save();c.translate(400,203);c.rotate(i*turn/8);
     path('0 -155 46 -53 0 0 -46 -53Z','#09757452','#f9cf7675',1.4);
     path('0 -155 0 -59 20 -62Z','#ffde8240');
     c.restore();
   }
   for(const d of [1,-1]){
     c.save();c.translate(400,203);c.scale(d,1);
     path('120 0 183 -37 261 -37 314 16 408 16 M120 0 183 -6 247 -6 300 47 408 47',null,gold,4);
     path('126 0 181 -22 254 -22 307 31 408 31',null,'#83ffe1',3);
     for(const [x,y] of [[254,-22],[307,31]]){
       ring(x,y,18,'#062433',gold,3);gem(x,y,.13);
     }
     c.restore();
   }
   c=g;paintPrism.plate=plate;
 }
 g.drawImage(paintPrism.plate,0,0);
 for(let i=0;i<9;i++){
   const a=i*turn/9,x=400+172*sin(a),y=203-172*cos(a);
   ring(x,y,12,'#392413','#ffe7a2',2);ring(x,y,8,i<n?'#fff0a0':'#12928a','#66ffda');
   if(i<n)halo(x,y,34,'ffffca','ffb62a69','ffc43000');
 }
 const f=sin(t*1.65);
 halo(400,200,171+f*5,'c6ffcd','36ffbb76','00eaca00');
 for(const d of [-1,1]){
   const u=((t*.22+.47)%1)*320,x=400+d*(410-u),y=234-Math.min(53,Math.max(0,u-103));
   halo(x,y,36,'fffecd','69ffe358','09fdda00');
 }
 gem(400,199+6*f,1.02);
 g.globalCompositeOperation='lighter';
 halo(400,192+6*f,76,'acffbcba','5dffc44c','00e4de00');
 for(let i=0;i<25;i++){
   const x=40+i*29.6+19*sin(i*13+t),y=379-(i*87+t*(10+i%4*4))%360;
   halo(x,y,2+5*(.5+.5*sin(i+t*2)),'fffacf','ffec8900');
 }
 g.save();g.translate(378,157+6*f);g.scale(.9+.28*sin(3*t),1);
 path('0 -40 3 -3 30 0 3 3 0 40 -3 3 -30 0 -3 -3Z','#ffffde');
 g.restore();
}

function paintSea(g,t,still,n){
 const {sin,cos,PI}=Math, X=543, Y=145, h=235;
 let seed=81;
 const rand=()=> (seed=seed*16807%2147483647)/2147483647,
  band=(y,b,...colors)=>{
   const a=g.createLinearGradient(0,y,0,b);
   colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));
   return a;
  },
  rect=(x,y,w,b,c)=>{g.fillStyle=c;g.fillRect(x,y,w,b)},
  glow=(x,y,r,c)=>{
   const a=g.createRadialGradient(x,y,0,x,y,r);
   a.addColorStop(0,c);a.addColorStop(1,'transparent');rect(x-r,y-r,2*r,2*r,a);
  },
  line=(d,c,w=1)=>{g.strokeStyle=c;g.lineWidth=w;g.stroke(new Path2D('M'+d))},
  fill=(d,c)=>{g.fillStyle=c;g.fill(new Path2D('M'+d))};
 g.save();
 if(still)t=0;
 rect(0,0,800,h,band(0,h,'#040e26','#0b2950','#135675','#f1bb87'));
 glow(X,Y,230,'#79f8ffad');
 for(let i=0;i<220;i++){
  let x=800*rand(),y=185*rand(),s=rand()**4+0.5;
  g.globalAlpha=.6+.34*sin(t*2+x);rect(x,y,s,s,'#cfffff');
 }
 g.globalAlpha=1;
 glow(X,Y,103,'#fff6bd');
 g.beginPath();g.arc(X,Y,36,0,2*PI);g.fillStyle='#fff9dc';g.fill();
 for(let i=0;i<34;i++){
  let y=153+68*rand(),x=(800*rand()+t*2)%940-125;
  fill(x+' '+y+'q62 -8 134 0q-54 3 -134 0',i%2?'#fff6da26':'#24557a30');
 }
 const points=[[77,124],[140,80],[183,101],[241,47],[289,67],[327,42]];
 g.setLineDash([3,5]);line(points.join('L'),'#c0e8ff91');g.setLineDash([]);
 points.forEach(([x,y],i)=>{
  let lit=i<n,c=lit?'#ffda74':'#aaeeff',a=lit?6:4+1.3*sin(t*2-i);
  glow(x,y,4*a,c+'92');rect(x-a,y-.5,a*2,1,c);rect(x-.5,y-a,1,a*2,c);rect(x-1,y-1,2,2,'white');
 });
 for(let j=0;j<3;j++){
  g.beginPath();g.moveTo(0,h);
  for(let i=0;i<=800;i+=4){
   let f=Math.max(0,Math.abs(i-X)-42-j*35);
   g.lineTo(i,h-2-Math.min(1,f/178)*(81-18*j+14*sin(i*.044+j*4)+11*cos(i*.085)+rand()*6));
  }
  g.lineTo(800,h);g.fillStyle=['#39587699','#203f59','#0d263b'][j];g.fill();
 }
 rect(0,h,800,165,band(h,410,'#478e9f','#0e435d','#09293e','#031126'));
 for(let i=0;i<670;i++){
  let v=rand(),y=h+166*v*v,x=rand()*820-15,l=(1+v*24)*rand(),a=sin(t*1.4+i);
  rect(x+5*a,y,l,.65+v*v*1.6,i%3?'#04173478':'#64c6d549');
 }
 for(let i=0;i<410;i++){
  let v=rand(),x=X+(rand()+rand()-1)*(48+v*99),a=sin(t*2.3+i),y=h+165*v*v;
  g.globalAlpha=(.63+.37*a)*(1-.8*v);
  rect(x+a*6,y,rand()*(7+v*16),1+v,'#ffedba');
 }
 g.globalAlpha=1;
 g.save();g.translate(360,290+2.8*sin(t*1.3));g.rotate(.018*cos(t*1.3));
 glow(-40,0,138,'#020d1ece');
 // Timber strakes, foredeck and two yards
 fill('-148 -52Q-82 -11 143 -53Q131 -28 93 1L-92 1Q-134 -12 -148 -52',band(-55,0,'#a16a42','#341f24','#071122'));
 for(let i=0;i<5;i++)line((-146+i*5)+' '+(-48+i*6)+'Q-40 '+(-17+i*4)+' '+(140-i*6)+' '+(-50+i*6),i?'#a279465f':'#ffca7c',i?1:2);
 line('-116 -34L-124 -142M8 -22L21 -218M96 -39L166 -69','#271c22',4);
 line('-141 -43L21 -211L133 -49M-146 -46L-123 -138L-35 -28M-83 -31L20 -197L83 -42M-38 -27L21 -215L-16 -26M-90 -45L32 -28L123 -65','#201d26d3');
 for(let j=0;j<2;j++){
  g.save();if(j){g.translate(-131,-27);g.scale(.55,.54)}
  let a=4*sin(t*1.6+j);
  let cloth='-51 -160L72 -201Q'+(127+a)+' -152 111 -73Q40 -89 -52 -48Q-25 -111 -51 -160';
  fill(cloth,band(-199,-45,'#ffeec1','#dea76c','#96603e','#ffd799'));
  g.save();g.clip(new Path2D('M'+cloth));
  for(let i=0;i<9;i++){
   let d=(-59+i*16)+' '+(-157-i*5.35)+'q'+(27+i*4+a)+' 52 '+i*5+' '+(115+2*i);
   line(d,'#773e333d',3);line(d,'#fff3ba61',1);
  }
  glow(96,-135,114,'#fff9bcbd');
  g.restore();
  line('-58 -157L79 -203','#3b2923',4);line('-58 -159L79 -205','#ffe69c',1);
  line(j?'-51 -160L-24 -35M72 -201L122 0M111 -73L116 -7':'-51 -160L-95 -32M72 -201L139 -51M-52 -48L-66 -31M111 -73L114 -45','#26191d');
  g.restore();
 }
 fill('83 -175Q130 -118 147 -74L119 -65Q132 -126 83 -175','#fff1c7cb');
 for(let x of [-127,-96,-51,-7,33,73,117]){
  let y=-33-x*x*.00082;
  glow(x,y,18,'#ff8e23c9');rect(x-1.5,y-2,3,5,'#fff7aa');
 }
 g.restore();
 for(let i=0;i<92;i++){
  let a=rand(),x=456+35*a;
  rect(x-110*rand(),290-13*a*a+rand()*7+3*sin(t*1.3),13*rand(),1,'#cdfeff93');
  rect(264-90*rand(),291+7*rand()+2*sin(a*6+t*2),18*rand(),1,'#cdfeff6b');
 }
 for(let j=0;j<7;j++){
  let y=291+j*19;
  g.beginPath();g.moveTo(0,410);
  for(let x=0;x<=800;x+=4){
   g.lineTo(x,y+(3+j)*(sin(x*(.057-j*.005)-t*1.8+j)+.52*cos(.14*x+t+j*9)+.35*rand()));
  }
  g.lineTo(800,410);g.fillStyle=band(y-8,y+20,'#1364856a','#031427c4');g.fill();
  g.strokeStyle='#54bad838';g.stroke();
  for(let k=0;k<33;k++){
   const x=rand()*800,a=cos(x+t*2+j);
   rect(x+5*a,y+14*rand(),3+rand()*16,1.6,Math.abs(x-X)<69?'#ffeeba61':'#61cfed38');
  }
 }
 g.restore();
}

function paintInk(g,t,still,n){
 const {sin,cos,PI}=Math,A=2*PI;
 let c=g,s=31;
 const rnd=()=> (s=s*16807%2147483647)/2147483647,
 grad=(v,a)=>(a.forEach((k,i)=>v.addColorStop(i/(a.length-1),'#'+k)),v),
 lin=(x,y,a,b,...p)=>grad(c.createLinearGradient(x,y,a,b),p),
 box=(x,y,w,h,k)=>{c.fillStyle=k;c.fillRect(x,y,w,h)},
 dot=(x,y,r,h,k,b,w=1)=>{c.beginPath();c.ellipse(x,y,r,h,0,0,A);draw(k,b,w)},
 draw=(k,b,w)=>{if(k){c.fillStyle=k;c.fill()}if(b){c.strokeStyle=b;c.lineWidth=w;c.stroke()}},
 path=(d,k,b,w=1)=>{c.beginPath();const p=new Path2D('M'+d);if(k){c.fillStyle=k;c.fill(p)}if(b){c.strokeStyle=b;c.lineWidth=w;c.stroke(p)}},
 glow=(x,y,r,...p)=>box(x-r,y-r,r*2,r*2,grad(c.createRadialGradient(x,y,0,x,y,r),p)),
 shade=(b=0)=>{c.shadowOffsetY=b*.64;c.shadowBlur=b;c.shadowColor=b?'#100510df':'transparent'};
 if(!paintInk.paper){
  const layer=document.createElement('canvas');layer.width=1200;layer.height=600;
  c=layer.getContext('2d');c.scale(1.5,1.5);
  box(0,0,800,400,lin(0,0,0,400,'030f1e','261822','5e3122','281624'));
  glow(199,230,352,'ffb137ce','dc640e63','6d290000');
  for(let i=0;i<460;i++){
   const x=rnd()*800,y=158+260*rnd();
   box(x,y,rnd()*200-90,rnd()*1.4,i%2?'#ffb35826':'#10041036')
  }
  for(let i=0;i<42;i++)dot(rnd()*800,rnd()*129,rnd()*7+1,rnd()*6+2,'#ffb35718');
  const brass=lin(82,0,216,0,'1c1016','b6601b','fff09e','bc5913','5d270e','210c0d','985421','2b1420');
  shade(15);dot(149,248,77,28,'#29100d');shade();
  dot(149,244,76,25,brass);dot(149,236,78,26,'#3a1611','#ffc261',2);
  dot(149,234,75,24,brass);dot(149,237,65,19,'#4a1e0a','#ffc145');
  dot(149,232,46,18,brass);dot(149,229,43,13,brass,'#ffc352');
  path('116 122L182 122 182 224Q152 240 116 224Z',lin(115,0,184,0,'732c0f','eda53b','c6721a','64230e'));
  path('116 123v54q5 8 6-16t6 7v28q6 17 8-7v-48q5 32 18 9t9 19q4 8 9-14l10 5v-37Z',lin(0,122,0,205,'fff396','ffbe49','bb6418'),'#ffe89b66');
  dot(149,122,33,8,'#fff3ad','#ffe385',2);dot(149,122,19,5,'#fba635');
  path('149 121l-2 -14',null,'#65251c',3);
  c.save();c.translate(400,213);c.rotate(-.23);
  shade(18);box(-175,-127,367,255,lin(-167,-121,131,67,'8c451d','f8c269','965225','4a2522'));shade();
  c.strokeStyle='#93461b';c.strokeRect(-162,-115,341,230);c.strokeRect(-158,-111,333,222);
  for(let j=0;j<11;j++)for(let x=-142;x<148;x+=6+rnd()*4){
   const y=j*17-94;
   path(x+' '+y+'q'+rnd()*15+' -'+(rnd()*10)+' 6 0t'+rnd()*10+' -3',null,'#601f11ac',1.2)
  }
  c.restore();
  c.save();c.translate(382,230);c.rotate(.115);
  shade(14);
  box(-180,-101,360,207,'#47201b');shade();
  const fold=(d,...a)=>path(d,lin(-101,-104,98,118,...a),'#ffd37da6',1.4);
  box(-180,-101,360,202,lin(-180,-98,184,76,'ffdb88','ce853e','8c471a','672b15'));
  fold('-180 101L-20 -6 18 -7 180 101Z','733711','ffdc83','af5921');
  shade(11);
  fold('-180 -101H180L11 17Q1 23 -10 19Z','ffd47c','fff1ae','e69b3d','a64209');
  shade();
  for(let i=0;i<8500;i++)box(360*rnd()-180,202*rnd()-101,rnd()*3,rnd()*2,i%2?'#63210111':'#ffe39714');
  for(let k=0;k<2;k++)path('-164 '+(-98+k*6)+'L0 '+(8+k*5)+' 165 '+(-98+k*6),null,'#a0551e9a',1.5);
  c.translate(0,8);
  const ruby=lin(-15,-31,15,33,'ffa35a','bb2116','610012','ac0e10','340617');
  c.beginPath();
  for(let i=0;i<101;i++){
   const a=A*i/100,r=37+2*sin(a*5)+2*cos(7*a)+rnd();
   c.lineTo(cos(a)*r,sin(a)*r)
  }
  c.closePath();shade(8);draw(ruby,'#610514',2);shade();
  dot(0,0,31,31,'#80061a','#ff7550',2);dot(0,0,28,28,ruby,'#420619',3);
  for(let i=0;i<8;i++){
   c.rotate(PI/4);path('0 -24L5 -5 0 0 -5 -5Z',i%2?'#cf4527':'#ffb34e','#7b0d10',2);
   path('0 -21L4 -5 0 -1Z','#951712')
  }
  dot(0,0,6,6,'#ffe998','#9b3414',2);c.restore();
  c.save();c.translate(528,359);c.rotate(.55);
  const plume='0 -75Q-73 -121 9 -367Q62 -152 0 -75Z';
  shade(17);path(plume,'#4c2b1a');shade();
  c.clip(new Path2D('M'+plume));
  box(-70,-370,145,360,lin(-39,0,41,0,'d0813c','ffefb7','d49e56','54311a','ffe290'));
  for(let i=0;i<450;i++){
   const y=-36-rnd()*340;
   path('-57 '+(y-64)+'Q-19 '+(y-14)+' 2 '+y+'l44 -75',null,i%16?'#fff8cf79':'#130f20cd',i%16?rnd()*1.2:2)
  }
  c.restore();
  path('528 359Q600 223 728 51Q609 227 528 359',lin(529,352,610,220,'170b14','ffaa33','ffe7a5'));
  glow(382,219,467,'04102100','03142a09','041125e0');
  glow(149,106,205,'fff6baed','ffb02265','fa590d00');
  paintInk.paper=layer
 }
 c=g;s=37;c.save();c.drawImage(paintInk.paper,0,0,800,400);
 if(still)t=0;
 const f=sin(6*t)+.7*sin(12*t)+.5*sin(18.5*t);
 c.globalCompositeOperation='lighter';
 glow(149,94,121+f*9,'ff8c3bed','ef5d2333','c6520700');
 c.save();c.translate(148,107);c.transform(1,0,.04*f,1+.06*f,0,0);
 path('0 5C-23 -2 2 -28 1 -60Q23 -2 0 5','#ffcc6e');
 c.restore();
 for(let i=0;i<n&&i<3;i++)glow(383+19*(i-1),215+6*(i-1)**2,8+2*sin(2*t+i),'fffaad','ffa7245e','e4760b00');
 for(let i=0;i<44;i++){
  const x=800*rnd()+8*sin(t+i),y=400-(rnd()*400+t*(5+rnd()*8))%400;
  c.globalAlpha=.39+.33*sin(t*1.7+i);
  glow(x,y,2+rnd()*5,'ffe28e','ff9d2939','e4760b00')
 }
 c.restore()
}

// Read only the active game's counters. No profile names or save data leave this browser.
const journalText={"ko":[["모험 수첩","이 기기의 기록","삽화 멈추기","삽화 재생","등불","항로","결말","돌판을 돌려 보석에 빛을 이으세요.","암초를 피해 별빛을 모으고 미루의 누나를 찾아보세요.","등대의 불빛을 산으로 돌려 달라는 편지가 왔어요.","시작","이어서","다시 보기","모두 발견","저장 기록을 읽을 수 없습니다"],["빛의 길","별빛 항로","부치지 못한 편지","걸음이 빨라져요.","더 멀리서 빛 조각을 모을 수 있어요.","더 멀리서 대화하고 조사할 수 있어요.","아홉 마을의 등불을 모두 밝혔어요.","여섯 항로를 모두 마쳤어요.","발견한 단서","달이 여는 문","폭풍 속의 종소리","새벽의 물살","초록빛 하늘 아래","아홉 번째 불빛","별빛","영구 효과","다른 길로 떠나기"]],"en":[["Adventure journal","On this device","Pause artwork","Play artwork","Lamps","Passages","Endings","Turn the stones to guide light through the gems.","Dodge reefs and gather stars to find Miru’s sister.","A letter asks you to turn the lighthouse toward the hills.","Start","Continue","Revisit","All found","Saved progress unavailable"],["Path of Light","Starlit Passage","The Unsent Letter","Walk faster","Gather shards from farther away","Talk and inspect from farther away","All nine lamps are lit","All six passages complete","Clues found","The moon gate","Bells in the storm","Dawn currents","Under a green sky","The ninth light","Starlight","Permanent bonus","Try another path"]],"es":[["Diario de aventuras","En este dispositivo","Pausar ilustraciones","Animar ilustraciones","Faroles","Rutas","Finales","Gira las piedras para llevar la luz a las gemas.","Esquiva los arrecifes y reúne estrellas para encontrar a la hermana de Miru.","Una carta te pide dirigir la luz del faro hacia las colinas.","Empezar","Continuar","Volver","Todo descubierto","No se pudo leer el progreso"],["Senda de luz","Ruta de las estrellas","La carta que nunca se envió","Caminas más rápido","Recoges fragmentos desde más lejos","Hablas e investigas desde más lejos","¡Los nueve faroles están encendidos!","¡Has completado las seis rutas!","Pistas halladas","La puerta de la luna","Campanas en la tormenta","Corrientes del alba","Bajo un cielo verde","La novena luz","Luz estelar","Mejora permanente","Probar otro camino"]],"fr":[["Carnet d’aventures","Sur cet appareil","Figer les illustrations","Animer les illustrations","Lampes","Traversées","Fins","Tourne les pierres pour guider la lumière vers les gemmes.","Évite les récifs et collecte des étoiles pour retrouver la sœur de Miru.","Une lettre te demande de tourner le phare vers les collines.","Jouer","Continuer","Revoir","Tout découvert","Progression indisponible"],["Chemin de lumière","La route des étoiles","La lettre jamais envoyée","Tu marches plus vite","Tu ramasses les éclats de plus loin","Tu parles et tu examines de plus loin","Les neuf lampes sont allumées !","Les six étapes sont terminées !","Indices trouvés","La porte de la lune","Cloches dans la tempête","Courants de l’aube","Sous un ciel vert","La neuvième lumière","Lumière des étoiles","Bonus permanent","Essayer un autre chemin"]],"de":[["Abenteuerbuch","Auf diesem Gerät","Bilder anhalten","Bilder abspielen","Lampen","Routen","Enden","Drehe die Steine und leite das Licht durch die Edelsteine.","Weiche den Riffen aus und sammle Sterne auf der Suche nach Mirus Schwester.","Ein Brief bittet dich das Licht des Leuchtturms auf die Berge zu richten.","Start","Weiter","Erneut","Alles entdeckt","Spielstand nicht verfügbar"],["Pfad des Lichts","Kurs unter Sternen","Der nie verschickte Brief","Schneller gehen","Splitter aus größerer Entfernung sammeln","Aus größerer Entfernung reden und untersuchen","Alle neun Lampen leuchten!","Alle sechs Etappen geschafft!","Gefundene Spuren","Das Mondtor","Glocken im Sturm","Strömung im Morgenrot","Unter grünem Himmel","Das neunte Licht","Sternenlicht","Dauerbonus","Einen anderen Weg gehen"]],"ja":[["冒険手帳","この端末の記録","絵を止める","絵を動かす","灯火","航路","結末","石板を回して宝石に光を通そう。","岩礁をよけて星の光を集めてミルの姉を探そう。","灯台の光を山に向けてほしいという手紙が届いた。","始める","続きから","もう一度","すべて発見","記録を読み込めません"],["光の道","星明かりの航路","出せなかった手紙","歩く速さがアップ","遠くの光のかけらも集められる","離れていても話したり調べたりできる","九つのランプが全部ついたよ","6つの航路をすべてクリアしたよ","見つけた手がかり","月が開く門","嵐の中の鐘","夜明けの海流","緑の空の下で","9つ目の明かり","星明かり","ずっと続く効果","別の道を読む"]],"zh-Hant":[["冒險手記","此裝置的進度","暫停插畫","播放插畫","燈火","航道","結局","轉動石板讓光線穿過寶石。","避開暗礁並收集星光來尋找米魯的姊姊。","一封信請你將燈塔的光轉向山上。","開始","繼續","重溫","全部找到","無法讀取進度"],["光之路","星光航道","沒能寄出的信","步行速度提升","能從更遠處收集光之碎片","能從更遠處交談和查看","九盞燈全都亮了","六段航程全部完成","已找到的線索","月亮開啟的門","暴風雨中的鐘聲","黎明的海流","綠色天空下","第九盞燈","星光","永久加成","換一條路再讀"]],"tl":[["Tala ng pakikipagsapalaran","Sa device na ito","Ihinto ang galaw","Igalaw ang mga larawan","Ilaw","Ruta","Wakas","Paikutin ang mga bato para gabayan ang liwanag sa mga hiyas.","Iwasan ang mga bahura at mangolekta ng mga bituin para mahanap ang ate ni Miru.","May liham na humihiling na itutok ang ilaw ng parola sa bundok.","Simulan","Ituloy","Balikan","Nahanap lahat","Hindi mabasa ang tala"],["Landas ng Liwanag","Ruta ng mga Bituin","Ang Liham na Hindi Naipadala","Mas mabilis maglakad","Makakuha ng mga butil ng liwanag mula sa mas malayo","Makipag-usap at magsuri mula sa mas malayo","Nakasindi na ang siyam na ilawan","Natapos mo ang lahat ng anim na ruta","Mga pahiwatig na nakita","Pintuan ng buwan","Kampana sa gitna ng bagyo","Agos sa madaling-araw","Sa ilalim ng luntiang langit","Ang ikasiyam na ilaw","Sinag ng bituin","Permanenteng bonus","Sumubok ng ibang landas"]],"ru":[["Дневник приключений","На этом устройстве","Остановить анимацию","Включить анимацию","Огни","Маршруты","Финалы","Поворачивай плиты и направь свет сквозь самоцветы.","Обходи рифы и собирай звёзды в поисках сестры Миру.","В письме просят направить свет маяка в сторону гор.","Начать","Продолжить","Снова","Всё найдено","Запись недоступна"],["Путь света","Звёздный путь","Неотправленное письмо","Шаг быстрее","Искры собираются издалека","Говорить и осматривать издалека","Все девять фонарей горят!","Все шесть этапов пройдены!","Найдено подсказок","Лунные ворота","Колокола в бурю","Течения на рассвете","Под зелёным небом","Девятый огонёк","Свет звёзд","Постоянный бонус","Попробовать другой путь"]],"vi":[["Nhật ký phiêu lưu","Trên thiết bị này","Dừng hình động","Phát hình động","Đèn","Chặng","Kết thúc","Xoay các phiến đá để dẫn ánh sáng qua những viên ngọc.","Tránh đá ngầm và thu thập các ngôi sao để tìm chị của Miru.","Một lá thư nhờ bạn hướng ánh đèn hải đăng về phía núi.","Bắt đầu","Tiếp tục","Xem lại","Đã tìm đủ","Không thể đọc tiến độ"],["Con đường ánh sáng","Hải trình ánh sao","Lá thư chưa gửi","Đi nhanh hơn","Gom mảnh ánh sáng từ xa hơn","Trò chuyện và xem xét từ xa hơn","Cả chín ngọn đèn đều đã sáng","Đã hoàn thành cả sáu chặng","Manh mối đã tìm thấy","Cánh cổng mở dưới trăng","Tiếng chuông trong bão","Dòng nước lúc bình minh","Dưới bầu trời xanh lục","Ánh đèn thứ chín","Ánh sao","Hiệu ứng vĩnh viễn","Thử một lối khác"]]};
const adventures=['beacon','tide','letters'];
const illustrations=[paintPrism,paintSea,paintInk];
const motionButton=$('journalMotion');
let paused=false;
function progress(){
  let s;
  try { s=JSON.parse(localStorage.getItem('gpc_save_v2')); }
  catch { return null; }
  if(s!=null&&s.version!==2)return null;
  const trail=s?.trail;
  const lamps=Array.from({length:9},(_,i)=>trail?.lights?.[i]?.lit===true).filter(Boolean).length;
  // Only an unbroken sequence of completed voyages unlocks the next passage.
  let sails=0,stars=0;
  for(const [min,max] of [[5,10],[6,13],[7,14],[8,17],[10,20],[12,23]]){
    const v=trail?.voyages?.[sails];
    if(!Number.isInteger(v)||v<min||v>max)break;
    stars+=v;sails++;
  }
  const letter=trail?.letters,mask=(x,n)=>Number.isInteger(x)&&x>=0&&x<=n?x:0;
  let clues=mask(letter?.clues,1023);
  for(let i=0;i<10;i+=2)if(!((clues>>i)&3)){clues&=(1<<i)-1;break}
  const endings=(clues>>8)?mask(letter?.ends,7)&(((clues>>4)&3)|(clues===1023?4:0)):0;
  const count=x=>x.toString(2).split('1').length-1;
  return {scores:[lamps,sails,count(endings)],stars,found:count(clues)};
}
function motionLabel(){
  const [words]=journalText[lang()]||journalText.en;
  const name=words[paused?3:2];
  motionButton.setAttribute('aria-label',name);
  motionButton.title=name;
  motionButton.dataset.paused=String(paused);
  motionButton.hidden=reduced.matches||typeof IntersectionObserver!=='function';
}
function syncJournal(){
  const code=lang(),[w,titles]=journalText[code]||journalText.en;
  const state=progress();
  $('journalLink').textContent=$('journalTitle').textContent=$('journalQuick').textContent=w[0];
  $('journalStatus').textContent=w[state?1:14];
  motionLabel();
  const q=window.gpPlayQuery||'?lang='+encodeURIComponent(code);
  adventures.forEach((route,i)=>{
    const el=$(route+'Launch'),n=state?.scores[i]||0,max=[9,6,3][i];
    const complete=n===max,started=n>0||(i===2&&state?.found>0);
    el.setAttribute('href','play/'+q+'#'+route);
    el.querySelector('h3').textContent=titles[i];
    el.dataset.score=String(n);
    let detail=w[7+i];
    if(i===0&&n){
      const tier=Math.floor(n/3),next=(tier+1)*3;
      detail=complete?titles[6]:(code==='ko'?'등불 '+(next-n)+'개 더 밝히면 ':next+' '+w[4]+'  →  ')+titles[3+tier];
    }
    if(i===1&&n)detail=(complete?titles[7]:pad(n+1)+'  '+titles[8+n])+'   ✦ '+state.stars+' / 97';
    if(i===2&&started)detail=titles[8]+'  '+state.found+' / 10'+(complete?'   ✓ '+w[13]:n?'   '+titles[16]:'');
    el.querySelector('p').textContent=detail;
    el.querySelector('.journey-go b').textContent=w[complete?12:started?11:10];
    el.querySelector('.journey-units').textContent=w[4+i]+'  '+(state?n:'–')+' / '+max;
    el.querySelectorAll('.journey-marks i').forEach((bar,j)=>bar.classList.toggle('lit',j<n));
  });
  document.dispatchEvent(new Event('journalpaint'));
}
motionButton.addEventListener('click',()=>{
  paused=!paused;
  document.documentElement.classList.toggle('journal-still',paused);
  motionLabel();
  document.dispatchEvent(new Event('journalpaint'));
});
document.addEventListener('languagechange',syncJournal);
window.addEventListener('pageshow',syncJournal);
window.addEventListener('storage',e=>{if(e.key===null||e.key==='gpc_save_v2')syncJournal()});
reduced.addEventListener('change',motionLabel);
syncJournal();

// Both canvases share object-fit with the painting, even during a CSS camera move.
function entranceEffects(){
  const elements=[...document.querySelectorAll('.portal-scene')].map((artwork,i)=>{
    const canvas=artwork.querySelector('canvas'),pic=artwork.querySelector('img');
    const ctx=canvas.getContext('2d');
    const scene={artwork,pic,canvas,ctx,visible:false,paint:i===0?drawFrontier:drawLampFire};
    pic.addEventListener('load',()=>size(scene));return scene;
  });
  for(const [i,key] of adventures.entries()){
    const item=$(key+'Launch'),canvas=item.querySelector('canvas');
    const ctx=canvas.getContext('2d'),artwork=canvas.parentElement;
    if(!ctx)continue;
    elements.push({artwork,canvas,ctx,visible:false,transform:[1,0,0,1,0,0],
      paint:(g,time,still)=>illustrations[i](g,still?0:time,still,Number(item.dataset.score)||0)});
  }
  const calm=()=>reduced.matches||paused;
  let raf=0,elapsed=0,prior=0;
  function size(scene){
    const {pic,canvas}=scene;
    if(!pic)return;
    const w=pic.clientWidth,h=pic.clientHeight;
    if(!w||!h||!pic.naturalWidth)return;
    const [px,py]=getComputedStyle(pic).objectPosition.split(' ').map(v=>parseFloat(v)/100);
    const scale=Math.max(w/pic.naturalWidth,h/pic.naturalHeight);
    const d=Math.min(devicePixelRatio||1,2,Math.sqrt(1150000/(w*h)));
    const cw=Math.round(w*d),ch=Math.round(h*d);
    if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
    scene.transform=[scale*cw/w,0,0,scale*ch/h,(w-pic.naturalWidth*scale)*px*cw/w,(h-pic.naturalHeight*scale)*py*ch/h];
    if(!raf)schedule();
  }
  const canPlay=()=>!document.hidden&&!art.open&&!cinema.open&&!exhibit.open&&elements.some(o=>o.visible&&o.ctx);
  function schedule(){
    if(!canPlay()){cancelAnimationFrame(raf);raf=0;prior=0;return}
    if(!raf)raf=requestAnimationFrame(draw);
  }
  function draw(now){
    raf=0;
    if(!canPlay()){prior=0;return}
    if(!calm()&&prior&&now-prior<39){schedule();return}
    if(prior&&!calm())elapsed+=Math.min(100,now-prior)*.001;
    prior=now;
    for(const o of elements){
      if(!o.ctx||!o.visible||!o.transform)continue;
      const {canvas,ctx}=o;
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.save();ctx.setTransform(...o.transform);o.paint(ctx,elapsed,reduced.matches);ctx.restore();
    }
    if(!calm())schedule();
  }
  const watch=new IntersectionObserver(rows=>{
    for(const row of rows){
      const o=elements.find(item=>item.artwork===row.target);
      o.visible=row.isIntersecting;
      if(o.visible)size(o);
    }
    schedule();
  });
  const resize=new ResizeObserver(()=>elements.forEach(size));
  for(const o of elements){resize.observe(o.artwork);watch.observe(o.artwork)}
  document.addEventListener('journalpaint',schedule);
  const modals=new MutationObserver(schedule);
  for(const dialog of [art,cinema,exhibit])modals.observe(dialog,{attributes:true,attributeFilter:['open']});
  document.addEventListener('visibilitychange',schedule);
  window.addEventListener('pageshow',schedule);
  reduced.addEventListener('change',schedule);
}
if(typeof IntersectionObserver==='function')entranceEffects();
else adventures.forEach((key,i)=>{
  const g=$(key+'Launch').querySelector('canvas').getContext('2d');
  if(g)illustrations[i](g,0,true,0);
});

// One brief travelling highlight follows the row as the artwork enters the viewport.
if(typeof IntersectionObserver==='function'&&Element.prototype.animate){
  const reveal=new IntersectionObserver(changes=>{
    for(const item of changes){
      if(!item.isIntersecting)continue;
      reveal.unobserve(item.target);
      if(reduced.matches||art.open)return;
      const bounds=rail.getBoundingClientRect();
      [...rail.children].filter(tile=>{
        const r=tile.getBoundingClientRect();return r.right>bounds.left&&r.left<bounds.right;
      }).forEach((tile,i)=>{
        const cover=tile.querySelector('.is-cover');
        cover.animate([{filter:'brightness(.82)',transform:'scale(1.04)'},{filter:'brightness(1.14)',offset:.46},{filter:'brightness(1)',transform:'scale(1)'}],
          {duration:830,delay:i*105,easing:'ease-out'});
      });
    }
  },{threshold:.18});
  reveal.observe(rail);
}
