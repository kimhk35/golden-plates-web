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
const cinema=$('cinema'), film=$('film');
const viewer=cinema.querySelector('.viewer'), caption=$('filmCaption');
const cc=$('filmCC'), expand=$('filmExpand');
let activeTrack=null;
function captionText(cue){
  const text=cue.text.trim();
  return activeTrack.srclang==='ko'?text.replace(/[,，]/g,''):text;
}
function syncCaption(){
  if(!activeTrack)return;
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
  delete caption.parentElement.dataset.reserve;
}
for(const event of ['seeked','loadedmetadata','timeupdate','play','pause','ended'])film.addEventListener(event,syncCaption);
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
  caption.lang=film.lang=lang;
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
$('watch').onclick=()=>openFilm(lang());
cinema.addEventListener('close',()=>{
  // A queued close event can arrive after the next language link has already opened.
  if(cinema.open)return;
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
  if(route)openFilm(route[1]||lang());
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

// Both canvases share object-fit with the painting, even during a CSS camera move.
function entranceEffects(){
  const elements=[...document.querySelectorAll('.portal-scene')].map((artwork,i)=>{
    const canvas=artwork.querySelector('canvas'),pic=artwork.querySelector('img');
    const ctx=canvas.getContext('2d');
    const scene={artwork,pic,canvas,ctx,visible:false,paint:i===0?drawFrontier:drawLampFire};
    pic.addEventListener('load',()=>size(scene));return scene;
  });
  let raf=0,elapsed=0,prior=0;
  function size(scene){
    const {pic,canvas}=scene;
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
    if(!reduced.matches&&prior&&now-prior<39){schedule();return}
    if(prior)elapsed+=Math.min(100,now-prior)*.001;
    prior=now;
    for(const o of elements){
      if(!o.ctx||!o.visible||!o.transform)continue;
      const {canvas,ctx}=o;
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.save();ctx.setTransform(...o.transform);o.paint(ctx,elapsed,reduced.matches);ctx.restore();
    }
    if(!reduced.matches)schedule();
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
  const modals=new MutationObserver(schedule);
  for(const dialog of [art,cinema,exhibit])modals.observe(dialog,{attributes:true,attributeFilter:['open']});
  document.addEventListener('visibilitychange',schedule);
  window.addEventListener('pageshow',schedule);
  reduced.addEventListener('change',schedule);
}
if(typeof IntersectionObserver==='function')entranceEffects();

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
