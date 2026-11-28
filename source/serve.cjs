const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const file=path.join(__dirname,'dist','index.html'),port=Number(process.env.PORT||8080);
if(!fs.existsSync(file))throw Error('先に node build.cjs を実行してください。');
http.createServer((req,res)=>{
 if(!['GET','HEAD'].includes(req.method)||!['/','/index.html'].includes(req.url.split('?')[0])){res.writeHead(404);return res.end()}
 res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache'});
 if(req.method==='HEAD')return res.end();
 fs.createReadStream(file).pipe(res);
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));
