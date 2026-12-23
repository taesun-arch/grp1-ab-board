/* GRP1 대시보드 공용 — 게임 표시 정보 · 테마 · 공유 링크 비밀번호 전달 · 보드 히어로.
   index.html · general.html · ua.html 이 각자 스크립트보다 먼저 읽는다. 데이터와 무관(평문·암호문 어느 쪽이든 같다). */
window.GX = (function(){
  'use strict';
  // 게임 키 = general.config.GAMES / ua.config.GAMES 의 키. 아이콘·키아트는 web/icons (sf 는 SmashFest da_default_512,
  // cl·rr·tj·co·rb·pj·bh 는 GRP1 레벨 카탈로그 사이트와 같은 파일, mc 는 Bash2024 da_default_1024, pc 는 Findcat origin/1.0.1 da_default_1024,
  // cd 는 HungryBall origin/develop hb_default_1024, cw 는 catlas origin/1.0.0 da_default_1024,
  // sj 는 Smoothie origin/develop da_default_1024(11-17 '앱아이콘 교체' 판 — 그 전 판은 GRP1 템플릿 화살 그림)를 같은 규칙으로 변환).
  // color = 아이콘에서 고른 강조색(히어로 배지·선택 테두리) — 게임끼리 겹치지 않게(cw 카피바라 털색, 기존 11색과 CIE76 최소 33.8 ·
  // sj 아이콘 배경 파랑, 기존 12색과 최소 32.8 · br 딸기 시럽, 기존 13색과 최소 30.2 · bo 아이콘 배경 보라, 기존 14색·grp3 4색과 최소 44.1(bh)).
  // br 아이콘 = cafesort origin/1.8.6 br_default_1024(07-06 '앱아이콘 변경'). bo 아이콘 = Boutique origin/develop da_default_1024(c37daa11 11-30 '앱아이콘교체').
  // bs 아이콘 = Flowershop origin/1.0.0 da_default_1024(b4133734 11-30 'Bouquet Sort 브랜딩'), 색 = 배경 민트(기존 15색·grp3 4색과 최소 25.1 rb) ·
  // rd 아이콘 = DonutStreak origin/release/1.0.0 da_default_1024(33ec0dcc 12-02 '앱아이콘 교체'), 색 = 배경 빨강(최소 28.0 cl). 청록·분홍은 mc·g3_wps·br 와 10~22 라 피함.
  // ss 아이콘 = Solitaire origin/Live/1.0.1 st_default_1024(b6c8d59f 12-08 'A·A·2 카드 도안'), 색 = 펠트 녹색을 밝힌 값(기존 17색·grp3 4색과 최소 37.3 rb).
  //   카드 빨강은 rd 와 8.8 · 카드 크림·금색은 cw·g3_pa·tj 와 10~18 이라 피함.
  // cs 아이콘 = Comic origin/1.0.0 da_default_1024(44da5a42 12-15 '앱아이콘 이미지 리소스 교체'), 색 = 머그·셔츠 빨강(기존 18색·grp3 4색과 최소 29.6 rd · cl 32.7).
  //   배경 보라는 bh·g3_jm·bo 와 16~29, 노랑은 tj 와 21~25, 하늘색은 pj 와 5~16 이라 피함.
  // tr·ft·wfk 아이콘(2026-12-23) = 각 저장소 da_default_1024 — tr Tinyroom origin/develop(9764ad9b1d 12-16 '곰돌이') · ft CozyRepair origin/release/1.0.1(fdf9306ca 12-21 '태엽자동차')
  //   · wfk WhichFloorKitty origin/live/1.0.0(c2f22111 12-22 '셋이서 크리스마스'). 색 = 아이콘의 선인장 연두(최소 38.8 rb) · 배경 청록을 밝힌 값(29.5 pj) · 흰 고양이 눈 자주(32.0 rr).
  //   tr 가방 보라는 co·g3_jm 와 22~28, wfk 배경 파랑은 sj 와 22~24 라 피함.
  const GAMES = {
    co: {name:'Cube Coaster',       icon:'icons/co.webp', art:'icons/co-art.webp', color:'#a58bff'},
    mc: {name:'Merge Cube Blast',   icon:'icons/mc.webp', art:'icons/mc-art.webp', color:'#36d6c8'},
    sf: {name:'Bash Fiesta',        icon:'icons/sf.webp', art:'icons/sf-art.webp', color:'#4fa3ff'},
    cl: {name:'Color Crush Cannon', icon:'icons/cl.webp', art:'icons/cl-art.webp', color:'#ff6b5e'},
    rr: {name:'Spin the Yarn',      icon:'icons/rr.webp', art:'icons/rr-art.webp', color:'#ff6fb5'},
    tj: {name:'Tail Jam',           icon:'icons/tj.webp', art:'icons/tj-art.webp', color:'#ffc93c'},
    rb: {name:'Ring by Ring',       icon:'icons/rb.webp', art:'icons/rb-art.webp', color:'#7ee081'},
    pj: {name:'Pool Party Jam',     icon:'icons/pj.webp', art:'icons/pj-art.webp', color:'#3cc8f5'},
    bh: {name:'Balls Go Home',      icon:'icons/bh.webp', art:'icons/bh-art.webp', color:'#d46bff'},
    pc: {name:'Postcard Cats',      icon:'icons/pc.webp', art:'icons/pc-art.webp', color:'#ff9a3c'},
    cd: {name:'Cake Dig',           icon:'icons/cd.webp', art:'icons/cd-art.webp', color:'#f59aa8'},
    cw: {name:'Capy Was Here',      icon:'icons/cw.webp', art:'icons/cw-art.webp', color:'#e3b27a'},
    sj: {name:'Slushy Jam',         icon:'icons/sj.webp', art:'icons/sj-art.webp', color:'#2563ff'},
    br: {name:'Bakery Rush',        icon:'icons/br.webp', art:'icons/br-art.webp', color:'#d81b60'},
    bo: {name:'Boutique Orders',    icon:'icons/bo.webp', art:'icons/bo-art.webp', color:'#8f00ff'},
    bs: {name:'Bouquet Sort',       icon:'icons/bs.webp', art:'icons/bs-art.webp', color:'#00f0b0'},
    rd: {name:'Ribbon Donuts',      icon:'icons/rd.webp', art:'icons/rd-art.webp', color:'#b0001a'},
    ss: {name:'Sunlit Solitaire',   icon:'icons/ss.webp', art:'icons/ss-art.webp', color:'#167a2e'},
    cs: {name:'Comic Shuffle',      icon:'icons/cs.webp', art:'icons/cs-art.webp', color:'#f82018'},
    tr: {name:'Clean Rangers',      icon:'icons/tr.webp', art:'icons/tr-art.webp', color:'#98bf00'},
    ft: {name:'Fix Any Toy',        icon:'icons/ft.webp', art:'icons/ft-art.webp', color:'#0a7a9c'},
    wfk: {name:'Which Floor, Kitty?', icon:'icons/wfk.webp', art:'icons/wfk-art.webp', color:'#9c4a78'},
    // GRP3 UA 보기(ua.html?grp=3, 2026-12-01) — 이 PC 에 프로젝트가 없어 아이콘·키아트 없이 이름·색만(히어로·전환 버튼은 글자로 나온다)
    g3_kf:  {name:'Kitty Fever',     color:'#f4a261'},
    g3_wps: {name:'Word Pop Sort',   color:'#2a9d8f'},
    g3_jm:  {name:'Jigsaw Makeover', color:'#9b5de5'},
    g3_pa:  {name:'Sand Slither',    color:'#e9c46a'},
  };
  const THEME_KEY = 'grp1:theme';
  const root = document.documentElement;
  let theme = 'dark';
  try { theme = localStorage.getItem(THEME_KEY) || 'dark'; } catch (e) {}
  const apply = () => { if (theme === 'light') root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme'); };
  apply();   // 스크립트가 <head> 끝에서 읽히므로 첫 그림부터 저장된 테마로 나온다

  function wireTheme(btn){
    if (!btn) return;
    const label = () => { btn.textContent = theme === 'light' ? '다크' : '라이트'; };
    label();
    btn.addEventListener('click', () => {
      theme = theme === 'light' ? 'dark' : 'light'; apply(); label();
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    });
  }
  // 공유 링크의 #k=비밀번호 를 화면 사이 링크에 그대로 넘긴다(# 뒤는 서버로 가지 않는다)
  function withHash(scope){
    const h = location.hash || '';
    if (!h) return;
    (scope || document).querySelectorAll('a[data-keep-hash]').forEach(a => {
      const base = a.getAttribute('href').split('#')[0];
      a.setAttribute('href', base + h);
    });
  }
  // ── 게임 순서 · 마케팅 종료 게임(2026-12-05) ──
  // 산출(ua.lifecycle.attach)이 D.lifecycle = {키: {status, last_paid, last_on, spend7, start, rank}} 을 붙인다. rank = 최근 게임이 앞(UA 시작일 늦은 순).
  // status 'dropped' = 최근 7일(오늘 UTC 빼고) 모두 하루 광고비 $100 이하(2026-12-15, 전엔 '마지막 유료 7일 지남') → 원시 수집을 멈춘 게임.
  // last_on = 하루 광고비 $100 넘은 마지막 날('마지막 광고'), spend7 = {max, avg} 최근 7일 하루 광고비. 기록은 그대로 두고 게임 줄 끝 '마케팅 종료 N →' 뒤로 접는다.
  // lifecycle 이 없는 옛 산출이면 받은 순서 그대로·접기 없음.
  let LC = {};
  const OLD_KEY = 'grp1:oldGames';          // 펼침 상태 — 보드끼리 같이 쓴다(이 브라우저에 기억)
  function lifecycle(m){ LC = m || {}; return LC; }
  const isOld = k => (LC[k] || {}).status === 'dropped';
  const md = d => d ? String(d).slice(5) : '';
  // '마지막 광고' = 하루 광고비 $100 넘은 마지막 날(last_on). 12-15 전 산출엔 last_on 이 없어 last_paid 로 대신한다.
  const lastAd = L => { const d = L && ('last_on' in L ? L.last_on : L.last_paid); return d ? md(d) : '30일 넘음'; };
  const spendMax = L => { const s = L && L.spend7; return s && s.max > 0 ? `(하루 최대 $${Math.round(s.max)})` : ''; };
  // 진행 게임(최근 순) 뒤에 마케팅 종료 게임(최근 순)
  function order(keys){
    const pos = new Map(keys.map((k, i) => [k, i]));
    const r = k => LC[k] && LC[k].rank != null ? LC[k].rank : 1e6 + pos.get(k);
    const s = keys.slice().sort((a, b) => r(a) - r(b));
    return s.filter(k => !isOld(k)).concat(s.filter(isOld));
  }
  const oldOpen = () => { try { return localStorage.getItem(OLD_KEY) === '1'; } catch (e) { return false; } };
  function setOld(nav, open, remember){
    const box = nav.querySelector(':scope > .gx-old'), tog = nav.querySelector(':scope > .gx-oldtog');
    if (!box || !tog) return;
    box.hidden = !open; tog.setAttribute('aria-expanded', String(open));
    tog.querySelector('.gx-arrow').textContent = open ? '←' : '→';
    if (remember) { try { localStorage.setItem(OLD_KEY, open ? '1' : '0'); } catch (e) {} }
  }
  // 게임 줄 — 진행 게임 + '마케팅 종료 N →' + (펼치면) 마케팅 종료 게임. 버튼은 접혀 있어도 전부 DOM 에 있다(보드가 .gx-game 마다 클릭을 단다).
  // 반환 = 화면 순서의 키 목록(첫 진행 게임이 기본 게임).
  function gameNav(nav, keys, nameOf, selected){
    const ks = order(keys), act = ks.filter(k => !isOld(k)), old = ks.filter(isOld);
    const btn = k => posterBtn(k, nameOf(k), k === selected);
    let h = act.map(btn).join('');
    if (old.length) {
      const open = oldOpen() || !!(selected && isOld(selected));
      h += `<button class="gx-oldtog" type="button" aria-expanded="${open}" title="최근 7일 광고비가 하루 $100 이하라 수집을 멈춘 게임 — 숫자는 멈춘 날까지의 기록">마케팅 종료 ${old.length} <span class="gx-arrow" aria-hidden="true">${open ? '←' : '→'}</span></button>`
        + `<span class="gx-old"${open ? '' : ' hidden'}>${old.map(btn).join('')}</span>`;
    }
    nav.innerHTML = h;
    const tog = nav.querySelector(':scope > .gx-oldtog');
    if (tog) tog.addEventListener('click', () => setOld(nav, tog.getAttribute('aria-expanded') !== 'true', true));
    return ks;
  }
  // 보드 히어로를 게임에 맞춘다. el = .gx-hero, 안에 .gx-wash · .gx-art · .gx-name 이 있다.
  function hero(el, key, fallbackName){
    if (!el) return;
    const g = GAMES[key] || {};
    el.style.setProperty('--gc', g.color || 'var(--accent)');
    root.style.setProperty('--gc', g.color || 'var(--accent)');   // 페이지 전체(전환 버튼·합계 줄·포커스)가 게임 색을 따른다
    const wash = el.querySelector('.gx-wash'), art = el.querySelector('.gx-art'), name = el.querySelector('.gx-name');
    if (wash) wash.style.backgroundImage = g.art ? `url("${g.art}")` : 'none';
    if (art) { if (g.art) { art.src = g.art; art.hidden = false; } else art.hidden = true; }
    if (name) name.textContent = g.name || fallbackName || key;
    // 마케팅 종료 게임 — 이름 아래 한 줄 + 게임 줄의 접힌 묶음을 편다(고른 게임이 숨어 있지 않게, 펼침 기억은 바꾸지 않음)
    let note = el.querySelector('.gx-dropnote');
    const L = LC[key];
    if (L && L.status === 'dropped') {
      if (!note && name) { note = document.createElement('div'); note.className = 'gx-dropnote'; name.insertAdjacentElement('afterend', note); }
      if (note) { note.textContent = `마케팅 종료 · 마지막 광고 ${lastAd(L)} — 최근 7일 광고비가 하루 $100 이하${spendMax(L)}라 수집을 멈췄습니다. 숫자는 멈춘 날까지의 기록입니다.`; note.hidden = false; }
      document.querySelectorAll('.gx-games').forEach(nav => { if (nav.querySelector(`:scope > .gx-old [data-g="${key}"]`)) setOld(nav, true, false); });
    } else if (note) note.hidden = true;
  }
  // 마지막으로 본 게임(탭 단위 sessionStorage) — 보드를 오갈 때 같은 게임을 유지하고, 데이터 복호 전에 히어로를 먼저 채우는 데 쓴다(2026-10-30).
  const LAST_KEY = 'grp1:lastGame';
  function rememberGame(key){ try { sessionStorage.setItem(LAST_KEY, key); } catch (e) {} }
  function lastGame(){ try { return sessionStorage.getItem(LAST_KEY) || null; } catch (e) { return null; } }
  // 데이터가 오기 전에 히어로를 게임 이름·색·키아트로 미리 채운다 — ?game= 이 있으면 그것, 없으면 마지막 게임. 둘 다 없으면 자리표시자 그대로(null).
  // 실측(10-30): 전환마다 자리표시자 제목이 0.2~0.6초 보였다(암호문 파싱·복호·렌더가 끝나야 제목이 바뀜) → 첫 그림부터 게임 이름이 나오게.
  function prehero(el){
    const q = new URLSearchParams(location.search).get('game');
    const key = GAMES[q] ? q : (GAMES[lastGame()] ? lastGame() : null);
    if (key) hero(el, key);
    return key;
  }
  // base64 → 바이트. Uint8Array.from(atob(s), cb) 는 글자마다 콜백이라 4.6MB 암호문에 120~140ms(10-30 실측) — 내장 fromBase64 는 2ms, for 루프 9ms.
  function b64(s){
    if (typeof Uint8Array.fromBase64 === 'function') return Uint8Array.fromBase64(s);
    const bin = atob(s), out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  // 평문 데이터 파일(*-data.js)은 로컬 점검용 — 공개 사이트(GitHub Pages)엔 없어서 404 왕복(파서 차단, 10-30 실측 15~200ms)만 생겼다.
  // file:·localhost 이거나 ?data= 로 명시했을 때만 읽는다.
  function wantsPlain(){
    return location.protocol === 'file:' || /^(localhost|127\.0\.0\.1)$/.test(location.hostname) || new URLSearchParams(location.search).has('data');
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  // 게임 전환 포스터 버튼 — 글자는 게임 이름만(일반 보드 화면 테스트가 버튼 글자를 게임 이름과 대조한다)
  const posterBtn = (key, name, selected) => {
    const g = GAMES[key] || {};
    return `<button class="gx-game" type="button" role="tab" aria-selected="${!!selected}" data-g="${esc(key)}" style="--gc:${g.color || 'var(--accent)'}">`
      + (g.icon ? `<img src="${g.icon}" alt="">` : '') + esc(name || g.name || key) + `</button>`;
  };
  // ── 설명 툴팁(2026-11-06) — 카드 제목 옆 회색 설명(.card > h3 > span.muted)·카드 각주(.card > .foot)·타일 설명(.tile > .k > span.muted)을 느낌표 버튼 뒤로 숨긴다.
  //    누르면(터치 = 클릭) 상자가 뜨고, 같은 버튼·상자 밖 아무 곳·Esc·스크롤·창 크기 변경이면 닫힌다. 한눈에 필요한 짧은 값은 span.muted.keep 으로 남긴다.
  //    보드는 렌더마다 innerHTML 을 갈아끼우므로 MutationObserver 로 새로 생긴 것만 바꾼다. 글은 DOM 에 숨김으로 남는다(크게 보기 복제·화면 테스트가 읽는다).
  //    보드가 GX.tips() 를 불러야 켜진다(일반·KPI·ROAS 예측). 크게 보기 모달(<dialog>)은 최상위 층이라 상자도 그 안에 띄운다.
  function tips(){
    if (tips.on) return; tips.on = true;
    const SEL = '.card > h3 > span.muted:not(.keep):not(.gx-tip), .card > .foot:not(.keep):not(.gx-tip), .tile > .k > span.muted:not(.keep):not(.gx-tip)';
    // 버튼 자리 = 제목(h3)·타일 라벨(.k). 카드 각주는 그 카드 제목의 버튼이 같이 띄운다.
    const hostOf = (s) => s.classList.contains('foot') ? s.parentElement.querySelector(':scope > h3') : s.parentElement;
    const tipsOf = (host) => [...host.querySelectorAll(':scope > .gx-tip'),
      ...(host.tagName === 'H3' && host.parentElement ? host.parentElement.querySelectorAll(':scope > .foot.gx-tip') : [])];
    const convert = () => {
      const fresh = document.querySelectorAll(SEL);
      if (!fresh.length) return;
      const hosts = new Set();
      fresh.forEach(s => { s.classList.add('gx-tip'); const h = hostOf(s); if (h) hosts.add(h); });
      hosts.forEach(h => {
        if (h.querySelector(':scope > .gx-i')) return;
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'gx-i'; b.setAttribute('aria-label', '설명 보기'); b.setAttribute('aria-expanded', 'false');
        // 제목(h3) = 설명 바로 앞(제목 글·출처 꼬리표 뒤, ◌ 표시·도구보다 앞) — 설명이 없으면(각주만) 맨 끝.
        // 타일 라벨 = 라벨 글 바로 뒤(출처 꼬리표 앞) — KPI 타일은 라벨 + 꼬리표 + 버튼이 한 줄에 안 들어가 버튼만 다음 줄로 밀렸다(11-06)
        const at = h.tagName === 'H3' ? h.querySelector(':scope > .gx-tip') : h.firstElementChild;
        h.insertBefore(b, at);
      });
    };
    let pop = null, opener = null;
    const close = () => {
      if (opener) opener.setAttribute('aria-expanded', 'false');
      opener = null; if (pop) pop.hidden = true;
    };
    const open = (b) => {
      close();
      const host = b.parentElement;
      const parts = tipsOf(host).map(s => s.innerHTML.trim()).filter(Boolean);
      if (!parts.length) return;
      if (!pop) { pop = document.createElement('div'); pop.className = 'gx-pop'; pop.setAttribute('role', 'tooltip'); pop.hidden = true; }
      const layer = b.closest('dialog[open]') || document.body;               // 모달 안이면 모달 안에(최상위 층 위로)
      if (pop.parentElement !== layer) layer.appendChild(pop);
      const title = [...host.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
      pop.innerHTML = (title ? `<div class="gx-pop-h">${esc(title)}</div>` : '') + parts.join('<br>');
      pop.hidden = false;
      // 보이는 폭 기준 — 폰 폭에서 넓은 표 때문에 문서가 가로로 넘치면 innerWidth 가 커진다(390px 화면에서 575, 11-06 실측) → clientWidth
      const de = document.documentElement, VW = de.clientWidth || innerWidth, VH = de.clientHeight || innerHeight;
      pop.style.maxWidth = Math.min(380, VW - 32) + 'px';
      const r = b.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight, M = 16;
      const left = Math.max(M, Math.min(VW - w - M, r.left - 12));
      const top = r.bottom + 6 + h > VH - 8 && r.top - 6 - h > 8 ? r.top - 6 - h : r.bottom + 6;   // 아래가 모자라면 위로
      pop.style.left = left + 'px'; pop.style.top = top + 'px';
      opener = b; b.setAttribute('aria-expanded', 'true');
    };
    document.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('.gx-i');
      if (b) { e.preventDefault(); e.stopPropagation(); if (b === opener) close(); else open(b); return; }
      if (opener && !(pop && pop.contains(e.target))) close();              // 상자 밖 아무 곳
    }, true);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && opener) close(); });
    addEventListener('scroll', () => { if (opener) close(); }, true);
    addEventListener('resize', () => { if (opener) close(); });
    const start = () => {
      convert();
      new MutationObserver(() => { convert(); if (opener && !opener.isConnected) close(); }).observe(document.body, {childList: true, subtree: true});
    };
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  }
  return {GAMES, wireTheme, withHash, hero, posterBtn, esc, rememberGame, lastGame, prehero, b64, wantsPlain, tips,
          lifecycle, order, gameNav, isOld, lastAd};
})();
