// Pemeriksaan statis ringan; memakai parser yang sudah dibawa plugin React.
// Tidak menggantikan audit aksesibilitas browser atau pengujian perilaku.
import {parse} from '@babel/parser';
import {readdir,readFile} from 'node:fs/promises';
import {join} from 'node:path';
const failures=[];
async function files(dir){const result=[];for(const entry of await readdir(dir,{withFileTypes:true})){const path=join(dir,entry.name);if(entry.isDirectory())result.push(...await files(path));else if(/\.(js|jsx|mjs)$/.test(path))result.push(path);}return result;}
const targets=[...await files('src'),...await files('scripts'),...await files('tests'),'dev.mjs','serve.mjs','vite.config.js'];
for(const file of targets){
 const source=await readFile(file,'utf8');
 try {
  const ast=parse(source,{sourceType:'module',plugins:['jsx']});
  const fail=(node,message)=>failures.push(`${file}:${node.loc?.start.line||1} ${message}`);
  const walk=node=>{
   if(!node||typeof node!=='object')return;
   if(node.type==='DebuggerStatement')fail(node,'Hapus debugger sebelum rilis.');
   if(node.type==='CallExpression'&&node.callee?.type==='Identifier'&&node.callee.name==='eval')fail(node,'Jangan gunakan eval.');
   if(node.type==='ObjectExpression'){const keys=new Set();for(const p of node.properties){if(p.type!=='ObjectProperty'||p.computed)continue;const key=p.key.name??p.key.value;if(keys.has(key))fail(p,`Properti ganda: ${key}`);keys.add(key);}}
   if(node.type==='JSXOpeningElement'){
    const attrs=node.attributes.filter(a=>a.type==='JSXAttribute');
    if(node.name.name==='img'&&!attrs.some(a=>a.name.name==='alt'))fail(node,'Gambar membutuhkan alt.');
    if(attrs.some(a=>a.name.name==='dangerouslySetInnerHTML'))fail(node,'Gunakan teks JSX yang aman.');
    if(node.name.name==='a'&&attrs.some(a=>a.name.name==='target'&&a.value?.value==='_blank')&&!attrs.some(a=>a.name.name==='rel'&&/noreferrer|noopener/.test(a.value?.value||'')))fail(node,'Tautan tab baru membutuhkan rel yang aman.');
   }
   for(const [key,value] of Object.entries(node))if(!['loc','start','end','comments','tokens'].includes(key)){if(Array.isArray(value))value.forEach(walk);else if(value&&typeof value==='object')walk(value);}
  };
  walk(ast.program);
 }catch(error){failures.push(`${file}: ${error.message}`);}
}
if(failures.length){console.error(failures.join('\n'));process.exitCode=1;}else console.log(`Pemeriksaan statis lulus: ${targets.length} berkas (sintaks JSX/JS, debugger, eval, properti ganda, alt gambar, tautan aman).`);
