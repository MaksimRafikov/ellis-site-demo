const fs=require('fs'),path=require('path');
function walk(d){return fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)])}
for(const f of walk('src').filter(f=>f.endsWith('.tsx'))){
  const src=fs.readFileSync(f,'utf8'); const m=src.match(/import styles from "\.\/(.+?\.module\.css)"/); if(!m) continue;
  const css=fs.readFileSync(path.join(path.dirname(f),m[1]),'utf8');
  const defined=new Set([...css.matchAll(/\.([a-zA-Z][\w-]*)/g)].map(x=>x[1]));
  const used=new Set([...src.matchAll(/styles\.(\w+)/g)].map(x=>x[1]).concat([...src.matchAll(/styles\[(?:"|')(\w+)/g)].map(x=>x[1])));
  const missing=[...used].filter(u=>!defined.has(u)); if(missing.length) console.log(f, missing.join(','));
}
