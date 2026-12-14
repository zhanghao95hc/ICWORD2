const fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'), read=file=>fs.readFileSync(path.join(root,file),'utf8');
const esbuild=require('esbuild');
esbuild.buildSync({entryPoints:['engine/index.js'],bundle:true,globalName:'HD',format:'iife',minify:true,legalComments:'inline',outfile:'src/engine.js',banner:{js:'/*'+read('docs/three-license.txt')+'*/'}});
const discarded=['quay','lab','pass','spire','arena','castLu','castQi'];
const data=Object.fromEntries(fs.readdirSync(path.join(root,'assets')).filter(f=>f.endsWith('.webp')&&!/^step\d+\.webp$/.test(f)&&!discarded.includes(f.slice(0,-5))).map(f=>[f.slice(0,-5),'data:image/webp;base64,'+fs.readFileSync(path.join(root,'assets',f)).toString('base64')]));
fs.writeFileSync(path.join(root,'src/media.js'),'window.ART='+JSON.stringify(data)+';');
const html=read('index.html').replace('assets/owl.webp',data.owl)
  .replace(/<link rel="stylesheet" href="(src\/[a-z]+\.css)">/g,(_,n)=>'<style>'+read(n)+'</style>')
  .replace(/<script src="(src[\w/.]+)"><\/script>/g,(_,n)=>'<script>\n'+read(n)+'\n</script>');
if(html.includes('src="src/')||html.includes('href="src/')||!html.includes('function boot()'))throw Error('The release is missing scripts or styles.');
fs.mkdirSync(path.join(root,'release'),{recursive:true});
fs.writeFileSync(path.join(root,'release','硅海回声.html'),html);
console.log('Packaged',Object.keys(data).length,'images in',Buffer.byteLength(html),'bytes');
