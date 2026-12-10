const http=require('http'),fs=require('fs'),path=require('path');
const {WebSocketServer}=require('ws');
const srv=http.createServer((req,res)=>{res.writeHead(200,{'Content-Type':'text/html'});res.end(fs.readFileSync(path.join(__dirname,'index.html')))});
const wss=new WebSocketServer({server:srv,maxPayload:2048});
let next=1;const players=new Map();
wss.on('connection',ws=>{
  const p={id:next++,room:'forest',n:'Player',c:'#e0884a',d:null,t:0};players.set(ws,p);
  ws.on('message',raw=>{
    let m;try{m=JSON.parse(raw)}catch{return}
    if(m.t==='u'&&Array.isArray(m.d)&&m.d.length===13&&m.d.every(Number.isFinite)){
      p.d=m.d;p.n=String(m.n||'').slice(0,16)||'Player';
      p.c=/^#[0-9a-f]{6}$/i.test(m.c)?m.c:'#e0884a';p.room='forest';
    }
  });
  ws.on('close',()=>players.delete(ws));ws.on('error',()=>{});
});
setInterval(()=>{
  for(const [ws,me] of players){
    if(ws.readyState!==1)continue;
    const o={};
    for(const p of players.values())if(p!==me&&p.room===me.room&&p.d)o[p.id]={n:p.n,c:p.c,d:p.d};
    ws.send(JSON.stringify({t:'st',p:o}));
  }
},66);
srv.listen(process.env.PORT||3000,()=>console.log('Canopy Climbers on port '+(process.env.PORT||3000)));
