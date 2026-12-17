import fs from 'node:fs';
import path from 'node:path';
const out=path.resolve('out');
const sitemap=fs.readFileSync(path.join(out,'sitemap.xml'),'utf8');
const urls=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]));
let errors=[];
for(const url of urls){
  const file=path.join(out,url.pathname,'index.html');
  if(!fs.existsSync(file)){errors.push('Missing '+file);continue}
  const html=fs.readFileSync(file,'utf8');
  for(const [test,name] of [[/<title>[^<]+<\/title>/,'title'],[/<meta name="description" content="[^"]+"/,'description'],[/<link rel="canonical" href="[^"]+"/,'canonical']])if(!test.test(html))errors.push('Missing '+name+' in '+url.pathname);
  if((html.match(/<h1(?:\s|>)/g)||[]).length!==1)errors.push('Expected one H1: '+url.pathname);
  for(const [,href] of html.matchAll(/(?:href|src)="(\/(?!\/)[^"]*)"/g)){
    const dest=path.join(out,new URL(href,url).pathname);
    if(!fs.existsSync(dest)&&!fs.existsSync(path.join(dest,'index.html')))errors.push('Missing local asset: '+href+' on '+url.pathname)
  }
}
if(urls.length!==17)errors.push('Unexpected page count: '+urls.length);
if(errors.length){console.error(errors.join('\n'));process.exitCode=1}else console.log('Verified '+urls.length+' static content pages with unique page headings, metadata and local assets.');
