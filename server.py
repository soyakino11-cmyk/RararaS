"""Standalone single-process game server. Optional Redis-compatible store."""
import os,json,time,datetime,threading,re,hashlib,unicodedata,sqlite3,socketserver
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit
from chemgrade import equal_graph

ROOT=Path(__file__).resolve().parent
answers=json.loads((ROOT/'keys.json').read_text())
lock=threading.Lock()
url=os.environ.get('REDIS_URL')
if url:
 import redis
 db=redis.Redis.from_url(url,decode_responses=True,socket_timeout=4,socket_connect_timeout=4)
else:
 db=sqlite3.connect(os.environ.get('DATA_FILE',str(ROOT/'scores.sqlite')),check_same_thread=False)
 db.execute('CREATE TABLE IF NOT EXISTS profiles(uid TEXT PRIMARY KEY,record TEXT NOT NULL)')
 db.commit()
def profiles():
 rows=db.hgetall('island:v1').items() if url else db.execute('SELECT uid,record FROM profiles')
 return {k:json.loads(v) for k,v in rows}
def save(k,v):
 if url:db.hset('island:v1',k,json.dumps(v))
 else:
  with db:db.execute('INSERT OR REPLACE INTO profiles VALUES(?,?)',(k,json.dumps(v)))
def rank(token,data):
 today=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date()
 week=str(today-datetime.timedelta(days=today.weekday()))
 uid=hashlib.sha256(token.encode()).hexdigest() if re.fullmatch('[a-f0-9]{64}',token) else None
 with lock:
  records=profiles()
  p=records.get(uid,{'solves':{},'active':0})
  if data is not None:
   if not uid:return 401,{'message':'ブラウザの保存機能を有効にしてください。'}
   if not isinstance(data,dict):return 400,{}
   if data.get('type')=='profile':
    name=' '.join(unicodedata.normalize('NFKC',str(data.get('name',''))).split())
    if not 1<=len(name)<=16 or not any(c.isalnum() for c in name) or not all(c.isalnum() or c in 'ー_.・ -' for c in name):return 400,{'message':'名前は文字か数字を含む1〜16文字で入力してください。'}
    if any(k!=uid and v['name'].casefold()==name.casefold() for k,v in records.items()):return 409,{'message':'その名前は使用中です。'}
    if uid not in records and len(records)>=3000:return 429,{'message':'参加人数の上限に達しました。'}
    p.update(name=name,active=int(data.get('active') is True))
    save(uid,p);records[uid]=p
   elif data.get('type')=='answer':
    q=data.get('q')
    if uid not in records:return 409,{'message':'名前を再登録してください。'}
    if not isinstance(q,str) or q not in answers:return 400,{'message':'解答を確認できませんでした。'}
    expected=answers[q];choice=data.get('choice')
    if not (equal_graph(choice,expected) if isinstance(expected,dict) else choice==expected):return 400,{'message':'解答を確認できませんでした。'}
    added=p['solves'].get(q)!=week
    if added:p['solves'][q]=week;save(uid,p)
    return 200,dict(added=added,week=week)
   else:return 400,{}
  rows=[dict(name=r['name'],active=r['active'],mine=k==uid,total=len(r['solves']),weekly=sum(x==week for x in r['solves'].values())) for k,r in records.items() if r['active'] or k==uid]
  return 200,dict(rows=rows,week=week)

class Handler(SimpleHTTPRequestHandler):
 def __init__(self,*a,**kw):super().__init__(*a,directory=str(ROOT/'public'),**kw)
 def end_headers(self):
  self.send_header('X-Content-Type-Options','nosniff')
  self.send_header('Referrer-Policy','no-referrer')
  self.send_header('Cache-Control','no-store' if self.path.startswith('/api/') else 'no-cache')
  super().end_headers()
 def list_directory(self,path):return self.send_error(404)
 def reply(self,code,data):
  b=json.dumps(data).encode()
  self.send_response(code);self.send_header('Content-Type','application/json');self.send_header('Content-Length',str(len(b)));self.end_headers();self.wfile.write(b)
 def api(self,data=None):
  try:self.reply(*rank(self.headers.get('X-Player',''),data))
  except Exception:self.reply(503,{'message':'ランキングに接続できません。しばらくしてからお試しください。'})
 def do_GET(self):
  if self.path=='/healthz':return self.reply(200,{'ok':True})
  if self.path=='/api/rank':return self.api()
  super().do_GET()
 def do_POST(self):
  if self.path!='/api/rank' or self.headers.get('X-Island')!='play' or self.headers.get('Sec-Fetch-Site')=='cross-site':return self.send_error(403)
  try:
   size=int(self.headers.get('Content-Length','0'))
   if not 1<=size<=4096:raise ValueError
   data=json.loads(self.rfile.read(size))
  except ValueError:return self.send_error(400)
  self.api(data)
class Server(ThreadingHTTPServer):
 daemon_threads=True
 request_queue_size=128
 def server_bind(self):
  # HTTPServer の既定動作はここで DNS の逆引きを待つため、応答がないと公開ポートが開かない
  socketserver.TCPServer.server_bind(self)
  self.server_name,self.server_port=self.server_address[:2]
if __name__=='__main__':
 import mimetypes
 mimetypes.add_type('application/manifest+json','.webmanifest')
 mimetypes.add_type('image/webp','.webp')
 hosted=bool(os.environ.get('PORT') or os.environ.get('RENDER'))
 port=int(os.environ.get('PORT') or ('10000' if hosted else '8080'))
 print(f'starting on port {port}',flush=True)
 server=Server(('0.0.0.0' if hosted else '127.0.0.1',port),Handler)
 print(f'ready: http://localhost:{port}/',flush=True)
 server.serve_forever()

