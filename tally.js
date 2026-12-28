// 홈페이지 오른쪽 위의 방문자 수와 다운로드 수(오늘·전체).
// 같은 브라우저는 방문도, 같은 설치 파일도 하루에 한 번만 센다. 서버에는 숫자만 있고 누가 왔는지는 보내지도 남기지도 않는다(docs/sql/방문자수.sql).
const DB = 'https://zkbniryzkiuaagaronrk.supabase.co/rest/v1/rpc/golden_plates_count';
const KEY = 'sb_publishable_e_A9p4ecJtEPaaQR0q_YTw_wHxNsjhs'; // 누구나 봐도 되는 공개용 열쇠
const LIVE = 'plates.mathmckay.kr'; // 시험하느라 연 화면은 세지 않는다
const box = document.getElementById('tally');
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const shown = {};

const read = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k, v) => { try { localStorage.setItem(k, v); } catch { /* 저장이 막힌 브라우저 */ } };
const say = (n) => n.toLocaleString(document.documentElement.lang || 'ko');
const today = () => new Date().toLocaleDateString('sv', { timeZone: 'Asia/Seoul' });
const counts = () => location.hostname === LIVE && !navigator.webdriver;

function show(name, value) {
  if (!Number.isSafeInteger(value) || value < 0) return;
  const cell = box.querySelector(`[data-count="${name}"]`), num = cell.querySelector('b');
  const from = shown[name] ?? 0;
  shown[name] = value;
  cell.querySelector('i').textContent = say(value); // 화면 읽어 주기에는 끝 숫자만
  if (calm.matches || from === value) { num.textContent = say(value); return; }
  cell.classList.remove('done');
  const t0 = performance.now(), length = value - from === 1 ? 300 : 1600;
  requestAnimationFrame(function tick(now) {
    if (shown[name] !== value) return;
    const p = Math.min(1, Math.max(0, (now - t0) / length));
    num.textContent = say(Math.round(from + (value - from) * (1 - (1 - p) ** 4)));
    if (p < 1) requestAnimationFrame(tick);
    else cell.classList.add('done');
  });
}

function words() {
  const lang = document.documentElement.lang;
  for (const el of box.querySelectorAll('[data-en]')) el.textContent = lang === 'ko' ? el.dataset.ko : (window.GP_SITE?.words?.[el.dataset.en] ?? el.dataset.en);
  for (const [name, n] of Object.entries(shown)) for (const el of box.querySelectorAll(`[data-count="${name}"] :is(b,i)`)) el.textContent = say(n);
}

async function count(hit) {
  const r = await fetch(DB, { method: 'POST', keepalive: true, headers: { apikey: KEY, 'content-type': 'application/json' }, body: JSON.stringify({ hit }) });
  if (!r.ok) return false;
  const all = await r.json();
  box.hidden = false;
  for (const kind of ['visit', 'download']) for (const span of ['today', 'total']) show(`${kind}-${span}`, all[kind]?.[span]);
  return true;
}
// 하루에 한 번만: 오늘 이미 센 것이면 숫자만 읽어 온다
async function once(hit, mark) {
  const day = today(), fresh = counts() && read(mark) !== day;
  if (await count(fresh ? hit : null) && fresh) write(mark, day);
}

words();
document.addEventListener('languagechange', words);
once('visit', 'gp_visit_day').catch(() => {});
document.addEventListener('click', (e) => {
  const file = e.target.closest?.('a[href]')?.href.match(/golden-plates-download\/releases\/.*\/([^/]+\.(?:exe|dmg|apk))$/)?.[1];
  if (file) once('download', `gp_download_day_${file}`).catch(() => {});
});
