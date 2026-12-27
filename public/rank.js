let boardData=null,period='weekly',rankQueue=Promise.resolve()
const myRow=()=>boardData?.rows.find(x=>x.mine)
const escName=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const totalQs=all.length
function renderBadge(){
 const el=$('badge'),me=myRow()
 if(el)el.textContent=me?me.name+'　✎':'名前を設定'
}
function playerKey(){
 let key=localStorage.reefPlayer
 if(!key){key=[...crypto.getRandomValues(new Uint8Array(32))].map(x=>x.toString(16).padStart(2,'0')).join('');localStorage.reefPlayer=key}
 return key
}
async function rankApi(data){
 const res=await fetch('/api/rank',{method:data?'POST':'GET',headers:{'Content-Type':'application/json','X-Island':'play','X-Player':playerKey()},body:data?JSON.stringify(data):undefined,cache:'no-store',signal:AbortSignal.timeout(12000)})
 const obj=await res.json().catch(()=>({}))
 if(!res.ok||(!obj.rows&&data?.type!=='answer'))throw Error(obj.message||'通信に失敗しました。')
 return obj
}
function rankFail(e){
 $('rankBody').innerHTML='<h2>接続できませんでした</h2><p>'+escName(e.message)+'</p><button class=dark onclick="rankOpen()">再接続</button>'
}
function rankOpen(edit=false){
 if(!$('rankBox').open)$('rankBox').showModal()
 $('rankBody').innerHTML='<p>成績を読み込んでいます…</p>'
 rankQueue=rankQueue.then(async()=>{
  boardData=await rankApi()
  renderBadge()
  if(edit)profileForm();else drawBoard()
 }).catch(rankFail)
}
function profileForm(){
 const me=myRow()
 $('rankBody').innerHTML=`<form id="profileForm"><small>PLAYER PROFILE</small><h2>アカウント名</h2>
 <label for="nick">ゲームで使う名前</label><input id="nick" placeholder="例　ベンゼン先生" required autocomplete="off" value="${escName(me?.name||'')}">
 <small>1〜16文字。日本語・英数字、空白、記号（ _ . ・ - ）が使えます。他の人と同じ名前は使えません。</small>
 <label class="join"><input type="checkbox" id="join" ${me?.active?'checked':''}>ランキングに参加する</label>
 <small>参加すると、このゲームにアクセスできる人に名前と週間・通算の成績が表示されます。チェックを外して保存すると順位表から非表示になります。</small>
 <p class=tiny>このブラウザの選手として登録します。サイトデータを消すと同じ選手として続けられません。参加すると名前が公開されるのでニックネームがおすすめです。</p>
 <p role=alert id="nickError"></p><div class=tools><button type=button class=mini onclick="drawBoard()">順位表へ</button><button id="storeNick" class=primary>保存する</button></div></form>`
 $('profileForm').onsubmit=async e=>{
  e.preventDefault();$('storeNick').disabled=true
  const payload={type:'profile',name:$('nick').value,active:$('join').checked}
  rankQueue=rankQueue.then(async()=>{
   boardData=await rankApi(payload);renderBadge();drawBoard()
  }).catch(err=>{if($('nickError')){$('nickError').textContent=err.message;$('storeNick').disabled=false}})
 }
}
function drawBoard(){
 let me=myRow(),rows=boardData.rows.filter(r=>r.active).sort((a,b)=>b[period]-a[period])
 const rank=r=>rows.findIndex(a=>a[period]===r[period])+1
 const tile=(r,i)=>`<div class="player ${r.mine?'mine':''}"><span class="place">${['🥇','🥈','🥉'][rank(r)-1]||rank(r)+'位'}</span><div><b>${escName(r.name)}${r.mine?'（自分）':''}</b><progress max="${totalQs}" value="${r[period]}"></progress></div><strong>${r[period]} <small>/ ${totalQs}</small></strong></div>`
 $('rankBody').innerHTML=`<div class="self"><small>YOUR RECORD</small><div class=row><b>${me?escName(me.name):'ゲスト'}</b><button class=mini onclick="profileForm()">${me?'名前・参加設定':'名前を設定'}</button></div><div class="record"><b>${me?.active?rank(me)+' 位':'未参加'}</b>　${me?.[period]||0} 問正解</div></div>
 <div class=segments>${['weekly','total'].map((k,i)=>`<button class="${period===k?'dark':''}" onclick="period='${k}';drawBoard()">${i?'通算':'今週'}</button>`).join('')}</div>
 <div class=row><small>${period==='weekly'?boardData.week+' 〜（月曜 0時・日本時間）':'登録後の全期間'}　${rows.length}名</small><button class=mini onclick="rankOpen()">更新 ↻</button></div>
 ${rows.map(tile).join('')||'<p class=empty>まだ参加者はいません。<br>名前の設定から参加できます。</p>'}
 <small>登録後に正解した三択・構造式問題を、期間ごとに１問１点で集計します。復習や総合テストも対象です。同点は同順位です。XPと採点なしの手書き原題演習は順位に影響しません。</small>
 <div class=tools><button class=mini onclick="$('rankBox').close()">学習に戻る</button>${me?.active?'<button class=primary onclick="$(\'rankBox\').close();mix()">10問に挑戦 ▶</button>':'<button class=primary onclick="profileForm()">参加設定へ</button>'}</div>`
}
function recordAnswer(q,choice){
 if(!myRow())return
 rankQueue=rankQueue.then(async()=>{
  const result=await rankApi({type:'answer',q,choice})
  if($('rankFeedback')?.dataset.q===q)$('rankFeedback').textContent=result.added?'今週の記録 ＋1 問':'今週は正解済み'
 }).catch(()=>{if($('rankFeedback'))$('rankFeedback').textContent='記録を送信できませんでした。再度正解すると登録できます。'})
}
rankQueue=rankApi().then(data=>{boardData=data;renderBadge()}).catch(()=>{})

