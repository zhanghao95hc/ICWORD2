const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const base=path.resolve(__dirname,'..');
const types={'.webp':'image/webp','.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript'};
const server=http.createServer((req,res)=>{
  const url=req.url.split('?')[0];
  const file=url==='/'?'index.html':url.slice(1);
  if(!/^(?:index\.html|assets\/[a-zA-Z0-9]+\.webp|src\/[a-z]+\.(?:js|css))$/.test(file)){
    res.writeHead(404);return res.end()
  }
  fs.readFile(path.join(base,file),(err,data)=>{
    if(err){res.writeHead(404);return res.end()}
    res.writeHead(200,{'Content-Type':types[path.extname(file)],'Cache-Control':'no-store'});res.end(data);
  });
});
server.listen(5187,'127.0.0.1',()=>console.log('http://127.0.0.1:5187/'));
