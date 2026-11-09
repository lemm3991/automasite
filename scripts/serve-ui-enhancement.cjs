const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {ROOT,confine}=require('./lib/ui-enhancement.cjs');
const args=process.argv.slice(2);
if(args.length && (args.length!==2||args[0]!=='--port'))throw Error('Use --port 4327.');
const port=Number(args[1]||4327);
if(!Number.isInteger(port)||port<1024||port>65535)throw Error('Port must be 1024..65535.');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.json':'application/json; charset=utf-8','.md':'text/plain; charset=utf-8'};
http.createServer((req,res)=>{
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);res.end();return;}
 if(req.url==='/'){res.writeHead(302,{Location:'/previews/index.html'});res.end();return;}
 try{
  const relative=decodeURIComponent(req.url.split('?')[0]).replace(/^\//,'');
  const file=confine(ROOT,relative),type=mime[path.extname(file)];
  if(!type)throw Error('Unsupported file.');
  res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
  if(req.method==='HEAD')res.end();else fs.createReadStream(file).pipe(res);
 }catch(_){res.writeHead(404);res.end('Local resource not found.');}
}).listen(port,'127.0.0.1',()=>console.log('UI Enhancement local: http://127.0.0.1:'+port+'/previews/index.html'));
