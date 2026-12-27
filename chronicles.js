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
    tile.append(image,number,name);
    tile.onclick=()=>{ art.showModal(); select(i*3+covers[i]); };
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
function select(i) {
  index=(i+27)%27;
  const era=Math.floor(index/3), part=index%3, entry=eras[era];
  const [pic,ko,english]=entry.scenes[part];
  const title=local(ko,english);
  zoom(false);
  $('period').textContent=(window.GP_SITE?.eras?.[era] ?? local('제'+(era+1)+'시대','Era '+(era+1)))+'  /  '+local(...entry.name);
  $('artTitle').textContent=title;
  $('pageIndex').textContent=pad(index+1)+' / 27';
  const painting=$('painting');
  painting.alt=title;
  painting.onload=centerImage;
  painting.onerror=()=>{painting.onerror=null;painting.src=file(pic,true)};
  painting.src=file(pic);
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
