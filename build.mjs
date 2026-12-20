// No dependencies. Produce one file that also works when opened from disk.
import { readFileSync, mkdirSync, writeFileSync, readdirSync, copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';
process.chdir(dirname(fileURLToPath(import.meta.url)));
const read = path=>readFileSync('src/'+path,'utf8');
let html=read('index.html')
  .replace('<link rel="stylesheet" href="styles.css">',()=>'<style>\n'+read('styles.css')+'\n</style>')
  .replace(/<script src="(gif\.js|mp4\.js|studio\.js)"><\/script>/g,(_,file)=>'<script>\n'+read(file)+'\n</script>');
const mime={webp:'image/webp',woff2:'font/woff2',svg:'image/svg+xml'};
for(const name of readdirSync('src/assets')){
 const content=readFileSync('src/assets/'+name);
 if(name.endsWith('.txt')){
  html+='\n<!-- '+name+'\n'+content.toString().replaceAll('--','—')+' -->';continue;
 }
 const type=mime[name.split('.').at(-1)];
 if(!type)continue;
 html=html.replaceAll('assets/'+name,'data:'+type+';base64,'+content.toString('base64'));
}
if(html.includes('assets/'))throw Error('Missing assets');
mkdirSync('dist',{recursive:true});
writeFileSync('dist/index.html',html);
console.log('Wrote dist/index.html',Buffer.byteLength(html),'bytes');

// Include the AI director in the same static production build.
mkdirSync('dist/studio-hub',{recursive:true});
for (const file of ['index.html','app.js']) copyFileSync('studio-hub/'+file,'dist/studio-hub/'+file);
console.log('Wrote dist/studio-hub');
