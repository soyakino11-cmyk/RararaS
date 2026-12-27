function backup(){
 const a=document.createElement('a')
 a.download='island-progress.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify(s)],{type:'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
async function restore(el){
 const f=el.files[0];if(!f)return
 try{
 if(f.size>6000000)throw Error()
 const d=JSON.parse(await f.text()),ids=new Set(all.map(q=>q.id)),valid=n=>Number.isSafeInteger(n)&&n>=0
 if(!Array.isArray(d.won)||!Array.isArray(d.miss)||!valid(d.xp)||!valid(d.best))throw Error()
 const clean={won:[...new Set(d.won.filter(id=>ids.has(id)))],miss:[...new Set(d.miss.filter(id=>ids.has(id)))],xp:d.xp,best:d.best,notes:{},errors:{}}
 for(const [k,v] of Object.entries(d.errors||{}))if(ids.has(k)&&valid(v.count)&&valid(v.last))clean.errors[k]={count:v.count,last:v.last,legacy:!!v.legacy}
 for(const [k,v] of Object.entries(d.notes||{}))if(/^(\d{1,2}-)?[012]$/.test(k)&&Array.isArray(v)&&v.every(l=>Array.isArray(l)&&l.length&&l.every(pt=>Array.isArray(pt)&&pt.length===2&&pt.every(Number.isFinite))))clean.notes[k]=v
 if(!confirm(clean.won.length+'問正解・'+clean.xp+' XP の記録で、このブラウザの学習履歴とメモを置き換えますか？'))return
 localStorage.reef3=JSON.stringify(clean);location.reload()
 }catch{alert('学習記録を読み込めません。保存したJSONファイルと空き容量を確認してください。')}finally{el.value=''}
}
function settings(){
 $('title').textContent='アプリと学習記録'
 $('pages').innerHTML='<h3>ホーム画面に追加</h3><p>iPhoneではSafariの共有ボタンから「ホーム画面に追加」を選び、表示される場合は「Webアプリとして開く」をオンにします。AndroidではChromeのメニューから「ホーム画面に追加」を選びます。</p><small id="offlineState"></small><hr><h3>学習記録の引き継ぎ</h3><p>XP、復習履歴、手書きメモをファイルで移せます。引き継ぎ先でファイルを読み込むと、その端末の記録が置き換わります。順位表の記録は別です。</p><div class=tools><button class=dark onclick="backup()">記録を保存</button><button class=mini onclick="document.getElementById(\'readFile\').click()">記録を読み込む</button><input hidden id=readFile type=file accept=".json,application/json" onchange="restore(this)"></div><hr><button class=primary onclick="shareGame()">友達に共有</button><p id="shareStatus"></p>'
 viewer.showModal()
 if('serviceWorker' in navigator){$('offlineState').textContent='オフライン教材を準備中…';navigator.serviceWorker.ready.then(()=>{if($('offlineState'))$('offlineState').textContent='オフライン学習の準備完了。ランキングは通信時のみ利用できます。'})}
}
async function shareGame(){
 const url=location.origin+'/'
 try{if(navigator.share)await navigator.share({title:'反応の島',url});else{await navigator.clipboard.writeText(url);$('shareStatus').textContent='URLをコピーしました。'}}catch(e){if(e.name!=='AbortError')$('shareStatus').textContent=url}
}
if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js').catch(()=>{})
