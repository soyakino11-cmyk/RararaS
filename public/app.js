{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], main = $('#main');
const KEY = 'chigaku2';
let S = { g: {}, d: {}, w: {}, l: {}, lp: {}, cur: '', f: 'all' };
try { S = { ...S, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const kw = s => s.replace(/\[\[(.+?)\]\]/g, '<b class="k">$1</b>');
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = s => s.normalize('NFKC').replace(/−/g, '-').replace(/[\s,、。・]/g, '').toLowerCase();
const past = q => q.i.includes('-');
const qn = q => past(q) ? q.i.replace('-', '年度 問') + (q.i.startsWith('2022') ? '(年度は推定)' : '') : '予想' + q.i;
const qs = n => QS.filter(q => q.t === n);
const fig = k => `<div class="fig">${FIGS[k]()}</div>`;
const SHEET = $('#sheet');
SHEET.onclick = () => { const on = document.body.classList.toggle('sheet'); SHEET.setAttribute('aria-pressed', on); SHEET.textContent = on ? 'シートを外す' : '赤シート'; $$('.k.show').forEach(e => e.classList.remove('show')); };
document.addEventListener('click', e => { const k = e.target.closest('.k'); if (k && document.body.classList.contains('sheet')) return k.classList.toggle('show');
 const g = e.target.closest('.g'); if (g) return pop(g.dataset.w); if (!e.target.closest('#pop')) POP.hidden = true; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') POP.hidden = true; if ((e.key === 'Enter' || e.key === ' ') && e.target.classList?.contains('g')) { e.preventDefault(); pop(e.target.dataset.w); } });

// 用語の説明。本文の用語に点線をつけ、押すと読みと意味を出す
const POP = $('#pop'), DICT = new Map();
TERMS.forEach(t => DICT.set(t.j, { e: t.e, d: t.d })); GLOSS.forEach(([w, y, d]) => { const o = DICT.get(w) || {}; DICT.set(w, { ...o, y, d: d || o.d }); });
const GRE = new RegExp([...DICT.keys()].sort((a, b) => b.length - a.length).map(w => w.replace(/[()]/g, '\\$&')).join('|'), 'g');
function pop(w) { const o = DICT.get(w); POP.innerHTML = `<div><b>${w}</b>${o.y ? `<small>${o.y}</small>` : ''}${o.e ? `<small lang="en">${o.e}</small>` : ''}</div><p>${o.d}</p><button aria-label="閉じる">×</button>`; POP.hidden = false; $('button', POP).onclick = () => POP.hidden = true; }
// 同じ場所では最初の1回だけ印をつける
function gloss(els) {
 els.forEach(el => { const seen = new Set(), L = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) if (!w.currentNode.parentElement.closest('svg,.eq,button,a,label,h2,.g')) L.push(w.currentNode);
  L.forEach(n => { let i = 0, m, f = null; const s = n.data; GRE.lastIndex = 0;
   while ((m = GRE.exec(s))) { if (seen.has(m[0])) continue; seen.add(m[0]); f ||= document.createDocumentFragment(); f.append(s.slice(i, m.index)); const g = document.createElement('span'); g.className = 'g'; g.dataset.w = m[0]; g.tabIndex = 0; g.setAttribute('role', 'button'); g.textContent = m[0]; f.append(g); i = m.index + m[0].length; }
   if (f) { f.append(s.slice(i)); n.replaceWith(f); } }); });
}

// 入口の断面図。引き伸ばして使うので、文字は重ねたリンクで出す
const LAND = `<svg viewBox="0 0 1200 600" preserveAspectRatio="none" aria-hidden="true"><defs>
<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky)"/><stop offset="1" style="stop-color:light-dark(#eef8fb,#2a5266)"/></linearGradient>
<linearGradient id="se" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:light-dark(#57b4d8,#2f86ad)"/><stop offset="1" style="stop-color:light-dark(#0f6a90,#0a3e55)"/></linearGradient></defs>
<rect width="1200" height="600" fill="url(#sk)"/>
<path d="M300 250L430 130L520 200L610 150L760 250Z" style="fill:light-dark(#a9cad8,#2c4f60)"/>
<path d="M560 262Q650 196 730 226Q800 180 900 224Q960 210 1010 262Z" style="fill:light-dark(#f3ddae,#8d7443)"/><path d="M540 261L1012 261Q1040 290 1010 300Q950 318 880 322L620 306Z" style="fill:light-dark(#ecd09a,#7d673b)"/><path d="M730 226Q760 246 820 262L640 262Q700 250 730 226ZM900 224Q930 246 990 262L840 262Q890 250 900 224Z" style="fill:light-dark(#dcb96f,#6b5630)"/>
<path d="M0 220L70 120L120 150L190 40L262 128L300 112L400 220L470 262L620 290L800 296L880 318L900 600L0 600Z" style="fill:light-dark(#8f8579,#5e5851)"/>
<path d="M190 40L262 128L240 190L330 290L0 290L0 220L70 120L120 150Z" style="fill:light-dark(#b0a598,#77706a)"/>
<path d="M190 40L262 128L236 118L222 150L196 106L170 136L150 104ZM70 120L120 150L92 150L70 172L44 158Z" style="fill:light-dark(#fff,#dcebf1)"/>
<path d="M196 106L222 150Q236 200 300 232Q350 252 356 278Q330 290 296 272Q224 240 196 190Q176 150 196 106Z" style="fill:var(--ice)"/><path d="M206 140Q222 200 300 250M198 160Q214 212 290 262" style="fill:none;stroke:light-dark(#9fcfe2,#7fb0c4);stroke-width:3"/>
<path d="M334 276Q352 292 378 276Q372 300 340 298Z" style="fill:light-dark(#6d6258,#3f3a35)"/>
<path d="M0 290Q160 276 340 296Q470 290 620 300L800 306L880 322L886 350L0 350Z" style="fill:light-dark(#6fae6a,#3b6b45)"/>
<path d="M400 220L470 262L520 300L440 306L420 262Z" style="fill:light-dark(#c98f55,#8a5d33)"/><path d="M436 306L530 300L560 318L470 326Z" style="fill:light-dark(#b87c45,#754c28)"/>
<path d="M362 290Q440 340 520 322Q600 300 660 326Q730 348 790 318Q840 306 882 326" style="fill:none;stroke:light-dark(#3f9cc6,#4fa9d0);stroke-width:12"/>
<path d="M880 318Q960 316 1000 300L1060 292L1076 330L1200 330L1200 600L880 600Z" fill="url(#se)"/><path d="M1060 292L1086 236L1200 222L1200 352L1100 352Z" style="fill:light-dark(#8f8579,#5e5851)"/><path d="M1086 236L1200 222L1200 236L1082 248Z" style="fill:light-dark(#6fae6a,#3b6b45)"/>
<path d="M880 318L1200 330L1200 338Q1120 328 1060 338T900 334Z" style="fill:light-dark(#d9f0f8,#7fbdd6)"/>
<path d="M0 346L884 346Q930 420 1040 450L1200 462L1200 600L0 600Z" style="fill:light-dark(#e6c585,#8c7140)"/>
<path d="M0 388L900 384Q950 440 1040 470L1200 482L1200 600L0 600Z" style="fill:light-dark(#d58f57,#7d4f2c)"/>
<path d="M0 388L0 520L430 520L430 386Z" style="fill:light-dark(#b9654a,#6b3526)"/><path d="M40 388L120 388L0 480L0 418ZM200 388L280 388L120 520L30 520ZM360 387L430 387L430 404L290 520L200 520Z" style="fill:light-dark(#e3a77c,#96603f)"/>
<path d="M430 386L900 384Q930 420 980 444L960 520L430 520Z" style="fill:light-dark(#d9d3c4,#7d7869)"/>
<path d="M500 446Q520 404 600 410Q700 400 740 446Q720 486 620 484Q520 488 500 446Z" style="fill:light-dark(#3c5560,#0e1c23)"/><path d="M506 462Q520 486 620 484Q720 486 734 462Z" style="fill:var(--sea)"/><path d="M560 411L570 440L580 410ZM610 409L622 446L634 408ZM670 409L678 432L688 412Z" style="fill:light-dark(#d9d3c4,#7d7869)"/><path d="M620 346L612 408M540 346L560 408" style="stroke:var(--sea);stroke-width:4;fill:none"/>
<path d="M0 520L960 520L1200 536L1200 600L0 600Z" style="fill:light-dark(#54413f,#2b2120)"/><path d="M0 560Q300 544 640 566T1200 566L1200 600L0 600Z" style="fill:light-dark(#d0522f,#a53f20)"/>
<g style="fill:none;stroke:light-dark(#54413f,#f0d9c4);stroke-width:3"><circle cx="80" cy="500" r="12"/><path d="M80 500m-6 0a6 6 0 1 1 6 6"/><circle cx="380" cy="420" r="11"/><path d="M380 420m-5 0a5 5 0 1 1 5 5"/></g></svg>`;
const POS = { 1: [9, 26], 5: [26, 33], 2: [41, 47], 6: [66, 36], 3: [56, 55], 7: [87, 50], 8: [18, 73], 4: [53, 78], 9: [84, 90] };
const ld = n => Object.keys(S.l[n] || {}).length, lp = n => ld(n) / LESSONS[n].length * 100;
const FIRST = { 1: '01', 3: '2022-1' }; // 学び終えた直後に出す記述問題
const ALL = [BASIC, ...THEMES], nextL = () => ALL.find(t => lp(t.id) < 100);

const V = {
 home() {
  const ok = QS.filter(q => S.g[q.i] === 2).length, rev = QS.filter(q => S.g[q.i] < 2).length;
  const nx = nextL(), yrs = ['2022', '2023', '2024', '2025'];
  main.innerHTML = `<section class="band hero"><h1>地学2 テスト対策</h1><p>地学が初めてでも、基本から順に学べる。1つ読んで、図を動かして、1問答える。その繰り返しで記述問題まで進む。</p></section>
  <div class="land">${LAND}${THEMES.map(t => `<a href="#l${t.id}" style="left:${POS[t.id][0]}%;top:${POS[t.id][1]}%">${t.n === '氷河と気候変動' ? '氷河' : t.n === '海岸と波' ? '海岸' : t.n === '砂漠と風' ? '砂漠' : t.n}<i><b style="width:${lp(t.id)}%"></b></i></a>`).join('')}</div>
  <section class="band tone"><h2>${nx ? (ld(0) ? `続きは「${nx.n}」から` : '初めての人は「地学の基本」から') : '9テーマをすべて学び終えた'}</h2><p style="margin:10px 0 16px">${nx ? nx.one : '次は記述問題で、自分の言葉で書けるか確かめよう。'}</p><div class="row">${nx ? `<a class="btn pri" href="#l${nx.id}">${ld(nx.id) ? '続きを学ぶ' : '学び始める'}</a>` : ''}<a class="btn" href="#themes">学ぶ順番を見る</a></div></section>
  <section class="band"><h2>${ok ? `記述92問のうち${ok}問を書けるようになった` : '学んだら、過去問で書いてみよう'}</h2><div class="prog" style="margin-bottom:0"><i style="width:${ok / .92}%"></i></div>
  <div class="go"><a class="main" href="#q" data-f="past"><b>過去問16問</b>2022〜2025年度。似た問題が2回出ている</a><a href="#q" data-f="star"><b>重点14問</b>過去問と板書から選ばれた予想問題</a><a href="#q" data-f="mock"><b>4問模試</b>本番と同じ4問をランダムに出題</a>${rev ? `<a href="#q" data-f="rev"><b>復習 ${rev}問</b>「あやしい」「まだ」にした問題</a>` : ''}<a href="#quiz"><b>用語クイズ</b>日本語と英語、${TERMS.length}語</a><a href="#en"><b>英文和訳</b>レポート課題7本</a></div></section>
  <section class="band tone"><div class="cols"><div><h2>毎年4問。風化・氷河・地質年代が3回ずつ</h2><p style="margin-top:10px">化学的風化、氷期の酸素同位体比、地質年代の区分と2つの大量絶滅は、それぞれ2回出た。最優先はこの3題。</p></div>
  <div><table class="trend"><tr><th>テーマ</th>${yrs.map(y => `<th>${y}</th>`).join('')}</tr>${THEMES.map(t => `<tr><td><a href="#t${t.id}">${t.n}</a></td>${yrs.map(y => { const q = QS.find(q => q.i.startsWith(y) && (q.t === t.id)); return q ? `<td class="on"><a href="#q" data-q="${q.i}">問${q.i.slice(5)}</a></td>` : '<td></td>'; }).join('')}</tr>`).join('')}</table><p style="font-size:14px">2022年度は推定。2023年度問4は河川の運搬も問う。2022年度問4は地球の歴史とも重なる。</p></div></div></section>`;
 },
 themes() { main.innerHTML = `<section class="band th-h"><h1>1から学ぶ</h1><p>上から順に進めると、前に学んだことが次で役に立つ。点線のついた言葉は、押すと読み方と意味が出る。</p></section><section class="band"><div class="list" style="margin:0">${ALL.map(t => `<div class="pick"><a href="#l${t.id}"><b>${t.id ? t.id + '. ' : ''}${t.n}</b><span>${t.one}</span><div class="pg"><i style="width:${lp(t.id)}%"></i></div></a><div class="row"><a class="btn ${nextL() === t ? 'pri' : ''}" href="#l${t.id}">${lp(t.id) === 100 ? 'もう一度学ぶ' : ld(t.id) ? '続きを学ぶ' : '1から学ぶ'}</a>${t.id ? `<a class="btn" href="#t${t.id}">まとめ</a>` : ''}</div></div>`).join('')}</div></section>`; },
 theme(n) {
  const t = THEMES[n - 1], tm = TERMS.filter(x => x.t === n);
  main.innerHTML = `<section class="band th-h"><h1>${t.n} <small lang="en">${t.e}</small></h1><p>${t.one}</p>${sw(n, 't')}</section>
  <section class="band"><div class="ix" id="ix"></div></section>
  <section class="band" style="padding-top:0">${t.s.map(([h, b, f]) => `<div class="sec"><h3>${h}</h3><div>${f ? fig(f) : ''}${kw(b)}</div></div>`).join('')}</section>
  <section class="band tone"><h2>このテーマの記述問題</h2><div class="list">${qs(n).sort((a, b) => past(b) - past(a)).map(q => `<a href="#q" data-q="${q.i}"><b style="font-size:16px">${qn(q)} ${q.h}${q.s ? ' <span class="star" style="display:inline">重点</span>' : ''}</b><span>${q.q}</span></a>`).join('')}</div></section>
  ${tm.length ? `<section class="band"><div class="row" style="justify-content:space-between;margin-bottom:10px"><h2>用語と英語</h2><a class="btn" href="#quiz" data-t="${n}">クイズにする</a></div><table class="terms">${tm.map(x => `<tr><td><b class="k">${x.j}</b><small lang="en">${x.e}</small></td><td>${x.d}</td></tr>`).join('')}</table></section>` : ''}
  <section class="band row" style="justify-content:space-between;padding-top:0">${n > 1 ? `<a class="btn" href="#t${n - 1}">前: ${THEMES[n - 2].n}</a>` : '<span></span>'}${n < 9 ? `<a class="btn pri" href="#t${n + 1}">次: ${THEMES[n].n}</a>` : ''}</section>`;
  mount(IX[t.ix], $('#ix')); gloss($$('.sec>div'));
 },
 lesson(n) {
  const t = ALL[n], L = LESSONS[n], N = L.length; let i = Math.min(S.lp[n] || 0, N);
  main.innerHTML = `<section class="band th-h" style="padding-block:22px"><h1 style="font-size:clamp(26px,4.5vw,36px)">${t.n}</h1>${n ? sw(n, 'l') : ''}</section><section class="band" style="padding-top:12px"><div id="ls"></div></section>`;
  const el = $('#ls'), go = k => { i = k; S.lp[n] = k >= N ? 0 : k; save(); step(); scrollTo(0, 0); };
  const dots = () => `<div class="dots">${L.map((x, k) => `<button data-k="${k}" class="${S.l[n]?.[k] ? 'd' : ''}" ${k === i ? 'aria-current="step"' : ''} aria-label="${k + 1}. ${x[0]}"></button>`).join('')}</div>`;
  const bind = () => $$('[data-k]', el).forEach(b => b.onclick = () => go(+b.dataset.k));
  function step() {
   if (i >= N) { const q = qs(n).find(q => q.i === FIRST[n]) || qs(n).find(q => q.s) || qs(n)[0], nx = ALL[n + 1];
    el.innerHTML = dots() + `<h2>「${t.n}」を学び終えた</h2><p style="margin-top:10px">${n ? 'この順番で話せれば大丈夫。言葉に詰まった所は、押して戻れる。' : 'これで9テーマを学ぶ準備ができた。'}</p><ol class="pts">${L.map((x, k) => `<li><button data-k="${k}">${x[0]}</button></li>`).join('')}</ol>${q ? `<div class="ask"><h3>1問だけ書いてみる</h3><p>${q.q}</p><a class="btn" href="#q" data-q="${q.i}">答えを書く</a></div>` : ''}<div class="row" style="margin-top:24px">${nx ? `<a class="btn pri" href="#l${n + 1}">次は「${nx.n}」</a>` : '<a class="btn pri" href="#q" data-f="past">過去問に進む</a>'}${n && n < 9 ? `<a class="btn" href="#quiz" data-t="${n}">用語クイズ</a>` : ''}</div>`; bind(); return; }
   const [h, b, f, qq, op, why] = L[i], o = shuf(op);
   el.innerHTML = dots() + `<div class="les"><h2>${h}</h2><div class="txt">${b}</div>${f === 'ix' ? '<div class="ix" id="ix"></div>' : f ? fig(f) : ''}<div class="ask"><h3>${qq}</h3><div class="opts">${o.map((x, k) => `<button data-o="${k}">${x}</button>`).join('')}</div><div id="fb" aria-live="polite"></div><div class="row">${i ? `<button id="bk">戻る</button>` : ''}<button id="fw">${i < N - 1 ? '次へ' : '終わる'}</button></div></div></div>`;
   bind(); if (f === 'ix') mount(IX[t.ix], $('#ix')); gloss([$('.txt', el)]);
   $$('[data-o]', el).forEach(c => c.onclick = () => { const ok = o[c.dataset.o] === op[0]; $$('[data-o]', el).forEach(d => { d.disabled = true; if (o[d.dataset.o] === op[0]) d.classList.add('good'); }); if (!ok) c.classList.add('bad'); (S.l[n] ||= {})[i] = 1; save(); $(`[data-k="${i}"]`, el).classList.add('d');
    $('#fb').innerHTML = `<p><b class="${ok ? 'ok' : 'ng'}">${ok ? '正解' : 'おしい'}</b> ${why}</p>`; gloss([$('#fb')]); $('#fw').classList.add('pri'); $('#fw').scrollIntoView({ block: 'nearest' }); });
   if ($('#bk')) $('#bk').onclick = () => go(i - 1); $('#fw').onclick = () => go(i + 1);
  }
  step();
 },
 q() { drawQ(); }, quiz() { quizStart(); },
 en() {
  main.innerHTML = `<section class="band th-h"><h1>英文和訳</h1><p>1文ずつ自分で訳してから、訳をタップして確かめる。</p></section><section class="band" style="padding-bottom:0"><div class="row">${ENG.map(e => `<button data-e="${e.no}">${e.no}. ${e.h}</button>`).join('')}</div></section><section class="band en" id="eb"></section>`;
  const show = no => { const e = ENG.find(x => x.no === no); $$('[data-e]').forEach(b => b.classList.toggle('pri', +b.dataset.e === no));
   $('#eb').innerHTML = `<h2>課題${e.no} ${e.h}</h2><div class="row" style="margin:10px 0"><button id="all">訳をすべて出す</button><a class="btn" href="#t${e.t}">解説へ</a></div><div class="voc">${e.v.map(([a, b]) => `<span><span lang="en">${a}</span>: <b class="k">${b}</b></span>`).join('')}</div><ol>${e.s.map(([a, b]) => `<li><p class="e" lang="en">${a}</p><button class="j">訳を見る</button><p class="ja" hidden>${b}</p></li>`).join('')}</ol><p style="font-size:14px">英文の出典: Lutgens et al., <i>Essentials of Geology</i>, Pearson。訳はレポート課題の解答例による。</p>`;
   const open = b => { b.hidden = true; b.nextElementSibling.hidden = false; }; $$('.j').forEach(b => b.onclick = () => open(b)); $('#all').onclick = () => $$('.j').forEach(open); S.en = no; save(); };
  $$('[data-e]').forEach(b => b.onclick = () => show(+b.dataset.e)); show(ENG.some(e => e.no === S.en) ? S.en : 1);
 }
};

function sw(n, k) { return `<div class="sw"><a class="btn" href="#l${n}" ${k === 'l' ? 'aria-current="page"' : ''}>1から学ぶ</a><a class="btn" href="#t${n}" ${k === 't' ? 'aria-current="page"' : ''}>まとめ</a></div>`; }
function mount(x, el) {
 const v = {}; el.innerHTML = `<div id="pic"></div><div><h2>${x.t}</h2>${x.c.map(([k, n, ...r]) => { if (r.length === 1) { v[k] = !!r[0]; return `<label class="c"><input type="checkbox" id="ix-${k}" ${r[0] ? 'checked' : ''}>${n}</label>`; } v[k] = r[3]; return `<label>${n}<output id="o-${k}"></output><input type="range" id="ix-${k}" min="${r[0]}" max="${r[1]}" step="${r[2]}" value="${r[3]}" ${r[5] ? 'style="direction:rtl"' : ''}></label>`; }).join('')}<div class="say" aria-live="polite"></div></div>`;
 const draw = () => { const [s, t] = x.d(v); $('#pic', el).innerHTML = s; $('.say', el).innerHTML = t; x.c.forEach(([k, , ...r]) => { if (r.length > 1) $('#o-' + k).textContent = v[k] + (r[4] || ''); }); };
 x.c.forEach(([k, , ...r]) => $('#ix-' + k).oninput = e => { v[k] = r.length === 1 ? e.target.checked : +e.target.value; draw(); }); draw();
}

// 記述練習
let queue = null;
const FN = { all: 'すべて(92問)', past: '過去問すべて', star: '重点14問', rev: '復習(あやしい・まだ)', new: 'まだ解いていない', mock: '4問模試', y2022: '2022年度(推定)', y2023: '2023年度', y2024: '2024年度', y2025: '2025年度' };
THEMES.forEach(t => FN['t' + t.id] = `${t.id}. ${t.n}`);
const pick = f => f === 'all' ? QS : f === 'past' ? QS.filter(past) : f === 'star' ? QS.filter(q => q.s) : f === 'rev' ? QS.filter(q => S.g[q.i] < 2) : f === 'new' ? QS.filter(q => S.g[q.i] === undefined) : f === 'mock' ? shuf(shuf(THEMES).slice(0, 4).map(t => shuf(qs(t.id))[0])) : f[0] === 'y' ? QS.filter(q => q.i.startsWith(f.slice(1))) : QS.filter(q => q.t === +f.slice(1));
const setF = f => { S.f = f; queue = pick(f); S.cur = queue[0]?.i || ''; S.mock = f === 'mock' ? queue.map(q => q.i) : null; save(); };
function drawQ(open) {
 if (!FN[S.f]) S.f = 'all';
 if (!queue) { queue = S.f === 'mock' && S.mock ? S.mock.map(i => QS.find(q => q.i === i)).filter(Boolean) : pick(S.f); }
 let q = queue.find(q => q.i === S.cur) || queue[0];
 const head = `<section class="band" style="padding-bottom:20px"><div class="row"><select id="qf" aria-label="出題範囲">${Object.entries(FN).map(([k, n]) => `<option value="${k}" ${k === S.f ? 'selected' : ''}>${n}</option>`).join('')}</select><button id="sh">${S.f === 'mock' ? '別の4問にする' : '順番を混ぜる'}</button></div></section>`;
 if (!q) { main.innerHTML = head + `<section class="band" style="padding-top:0"><h2>この範囲の問題はありません</h2><p style="margin-top:10px">${S.f === 'rev' ? '「あやしい」「まだ」にした問題がここに集まる。' : '別の範囲を選んでください。'}</p></section>`; bindHead(); return; }
 S.cur = q.i; save(); const ix = queue.indexOf(q), T = THEMES[q.t - 1];
 main.innerHTML = head + `<section class="band" style="padding-top:0"><div class="card"><div class="qh"><b>${qn(q)}</b><span>${q.h}</span><a href="#l${q.t}">${T.n}を1から学ぶ</a>${q.s ? '<span class="star">重点</span>' : ''}<span>${ix + 1} / ${queue.length}</span></div>
 <p class="qq">${q.q}</p>${q.fq ? fig(q.f === 'basin' ? 'basinQ' : q.f) : ''}
 <textarea id="ta" aria-label="自分の答え" placeholder="ここに答えを書く。紙に書いてもよい。">${esc(S.d[q.i] || '')}</textarea>
 <div class="row"><button class="pri" id="see">答え合わせ</button><button id="hint">ヒント</button><button id="pv" ${ix ? '' : 'disabled'} aria-label="前の問題">前へ</button><button id="nx" ${ix < queue.length - 1 ? '' : 'disabled'} aria-label="次の問題">次へ</button></div><p id="hb" style="margin:12px 0 0" hidden>使う言葉: ${q.k.slice(0, Math.ceil(q.k.length / 2)).map(g => g[0]).join('、')}</p><div id="an"></div></div></section>
 <section class="band tone"><h2>${FN[S.f]}の一覧</h2><p class="key" style="font-size:14px;margin:8px 0 0"><i style="background:var(--ok);margin-left:0"></i>できた<i style="background:var(--sand)"></i>あやしい<i style="background:var(--sheetbg)"></i>まだ</p><div class="nums">${queue.map(x => `<button class="${past(x) ? 'y' : ''} ${x === q ? 'cur' : ''}" data-n="${x.i}" ${S.g[x.i] !== undefined ? `data-g="${S.g[x.i]}"` : ''} aria-label="${qn(x)} ${x.h}">${past(x) ? "'" + x.i.slice(2) : x.i}</button>`).join('')}</div></section>`;
 bindHead(); gloss([$('.qq')]); const go = (i, s = 1) => { S.cur = i; drawQ(); if (s) scrollTo(0, 0); };
 $('#ta').oninput = e => { if (e.target.value) S.d[q.i] = e.target.value; else delete S.d[q.i]; save(); };
 $('#hint').onclick = () => $('#hb').hidden = false; $('#pv').onclick = () => go(queue[ix - 1].i); $('#nx').onclick = () => go(queue[ix + 1].i); $('#see').onclick = ans;
 $$('[data-n]').forEach(b => b.onclick = () => go(b.dataset.n)); if (open) ans();
 function ans() {
  const mine = norm($('#ta').value), hit = g => mine && g.some(a => mine.includes(norm(a))), n = q.k.filter(hit).length;
  const al = [...new Set(q.k.flat())].filter(a => a.length > 1 || /[代紀世谷陸]/.test(a) === false).sort((a, b) => b.length - a.length);
  const re = new RegExp(al.map(a => a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'g'), mark = s => s.replace(re, m => `<b class="k">${m}</b>`);
  const lk = s => s.replace(/予想(\d\d)/g, '<a href="#q" data-q="$1">予想$1</a>').replace('2023年度 問4', '<a href="#q" data-q="2023-4">2023年度 問4</a>');
  $('#an').innerHTML = `<div class="ans"><h3>解答例</h3><p class="m">${mark(q.a)}</p>${q.tb ? `<div style="overflow-x:auto"><table>${q.tb.map((r, i) => `<tr>${r.map(c => i ? `<td>${mark(c)}</td>` : `<th>${c}</th>`).join('')}</tr>`).join('')}</table></div>` : ''}${q.f && !(q.fq && q.f !== 'basin') ? fig(q.f) : ''}
  <h3>入れたい言葉${mine ? ` ${q.k.length}個中${n}個が入っている` : ''}</h3><ul class="chips">${q.k.map(g => `<li class="${hit(g) ? 'hit' : ''}">${g[0]}</li>`).join('')}</ul>${q.n ? `<p>${lk(q.n)}</p>` : ''}${q.b ? `<p style="font-size:14px;color:var(--mut)">板書: テーマ${q.b}</p>` : ''}
  <div class="grade"><button data-s="2">できた</button><button data-s="1">あやしい</button><button data-s="0">まだ</button></div></div>`;
  gloss($$('.ans>p,.ans table'));
  $$('[data-s]').forEach(b => b.onclick = () => { S.g[q.i] = +b.dataset.s; save(); if (ix < queue.length - 1) go(queue[ix + 1].i); else { const r = queue.filter(x => S.g[x.i] === 2).length; drawQ(); $('#an').innerHTML = `<div class="ans"><h3>最後の問題まで終わった</h3><p>${queue.length}問中${r}問が「できた」。</p><div class="row">${queue.length - r ? '<a class="btn pri" href="#q" data-f="rev">復習する</a>' : ''}<a class="btn" href="#home">ホームへ</a></div></div>`; $('#an').scrollIntoView({ block: 'center' }); } });
  $('#an').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
 }
}
function bindHead() { $('#qf').onchange = e => { setF(e.target.value); drawQ(); }; $('#sh').onclick = () => { if (S.f === 'mock') setF('mock'); else { queue = shuf(queue); S.cur = queue[0]?.i; } drawQ(); }; }

// 用語クイズ
let qt = 0, qm = 'ja';
function quizStart() {
 const pool = TERMS.filter(x => !qt || x.t === qt), weak = shuf(pool.filter(x => S.w[x.j])), rest = shuf(pool.filter(x => !S.w[x.j]));
 const list = shuf([...weak.slice(0, 5), ...rest].slice(0, 10)); let i = 0, ok = 0; const miss = [];
 const head = `<section class="band" style="padding-bottom:18px"><h1>用語クイズ</h1><div class="row" style="margin-top:14px"><select id="zt" aria-label="テーマ"><option value="0">全テーマ</option>${THEMES.slice(0, 8).map(t => `<option value="${t.id}" ${t.id === qt ? 'selected' : ''}>${t.id}. ${t.n}</option>`).join('')}</select><select id="zm" aria-label="出題形式"><option value="ja">説明 → 用語</option><option value="en" ${qm === 'en' ? 'selected' : ''}>用語 → 英語</option><option value="je" ${qm === 'je' ? 'selected' : ''}>英語 → 用語</option></select></div></section><section class="band" style="padding-top:0"><div class="card" id="z"></div></section>`;
 main.innerHTML = head; $('#zt').onchange = e => { qt = +e.target.value; quizStart(); }; $('#zm').onchange = e => { qm = e.target.value; quizStart(); };
 const A = x => qm === 'en' ? x.e : x.j, step = () => {
  const z = $('#z');
  if (i >= list.length) { z.innerHTML = `<h2>${list.length}問中${ok}問正解</h2>${miss.length ? `<p style="margin-top:10px">間違えた語は次の回に優先して出る。</p><table class="terms">${miss.map(x => `<tr><td><b>${x.j}</b><small lang="en">${x.e}</small></td><td>${x.d}</td></tr>`).join('')}</table>` : '<p style="margin-top:10px">全問正解。</p>'}<button class="pri" id="ag">次の10問</button>`; $('#ag').onclick = quizStart; return; }
  const x = list[i], near = shuf(TERMS.filter(y => y.t === x.t && y.j !== x.j)), op = shuf([x, ...near.slice(0, 3)]);
  z.innerHTML = `<div>${i + 1} / ${list.length}</div><div class="prog"><i style="width:${i * 10}%"></i></div><p class="qq" ${qm === 'je' ? 'lang="en"' : ''}>${qm === 'ja' ? x.d : qm === 'en' ? x.j + 'を英語で' : x.e}</p><div class="opts">${op.map((o, k) => `<button data-o="${k}">${A(o)}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>`;
  $$('[data-o]').forEach(b => b.onclick = () => { const o = op[b.dataset.o], r = o === x; $$('[data-o]').forEach(c => { c.disabled = true; if (op[c.dataset.o] === x) c.classList.add('good'); }); if (r) { ok++; delete S.w[x.j]; } else { b.classList.add('bad'); miss.push(x); S.w[x.j] = 1; } save();
   $('#fb').innerHTML = `<p><b class="${r ? 'ok' : 'ng'}">${r ? '正解' : '不正解'}</b> ${x.j} <span lang="en">(${x.e})</span>: ${x.d}</p>${r ? '' : `<p>選んだのは ${o.j} (${o.e}): ${o.d}</p>`}<button class="pri" id="zn">次へ</button>`; $('#zn').onclick = () => { i++; step(); }; $('#zn').focus({ preventScroll: true }); $('#zn').scrollIntoView({ block: 'nearest' }); });
 }; step();
}

// 2桁以上の上付き数字はフォントで大きさがそろわないので組み直す
new MutationObserver(() => {
 const w = document.createTreeWalker(main, NodeFilter.SHOW_TEXT), L = []; while (w.nextNode()) if (/[¹²³⁰⁴-⁹]{2}/.test(w.currentNode.data) && !w.currentNode.parentElement.closest('option,textarea')) L.push(w.currentNode);
 L.forEach(n => { const inSvg = n.parentElement.closest('svg'), f = document.createDocumentFragment(); n.data.split(/([¹²³⁰⁴-⁹]{2,})/).forEach((s, i) => { if (!(i % 2)) return f.append(s); const e = inSvg ? document.createElementNS('http://www.w3.org/2000/svg', 'tspan') : document.createElement('sup'); e.setAttribute('class', 'up'); e.textContent = s.normalize('NFKC'); f.append(e); }); n.replaceWith(f); });
}).observe(main, { childList: true, subtree: true });

// 画面の切り替え
document.addEventListener('click', e => { const a = e.target.closest('a[data-f],a[data-q],a[data-t]'); if (!a) return; if (a.dataset.f) setF(a.dataset.f); if (a.dataset.q) { S.f = 'all'; queue = null; S.cur = a.dataset.q; save(); } if (a.dataset.t) qt = +a.dataset.t; if (location.hash === a.hash) { e.preventDefault(); route(); } });
const FOOT = `<footer class="band"><p>授業の板書、過去問と予想問題のまとめ、レポート課題をもとにした学習用サイト。解答例は公式の模範解答ではない。</p><p>図はこのサイト用に描いたもので、縮尺は正確ではない。学習の記録は、使っている端末のブラウザの中だけに残る。</p></footer>`;
function route() {
 const h = location.hash.slice(1) || 'home', m = h.match(/^t([1-9])$/), l = h.match(/^l(\d)$/), k = m || l ? 'themes' : h; POP.hidden = true;
 m ? V.theme(+m[1]) : l ? V.lesson(+l[1]) : (['themes', 'q', 'quiz', 'en'].includes(h) ? V[h] : V.home)();
 $('footer')?.remove(); main.insertAdjacentHTML('afterend', FOOT);
 $$('nav a').forEach(a => a.hash === '#' + k ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
 SHEET.hidden = !(m || h === 'en' || h === 'q'); scrollTo(0, 0);
}
addEventListener('hashchange', route); route();
}
