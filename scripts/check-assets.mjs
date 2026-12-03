import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const assets=['landscape.png','scenes.png','process-v2.png','objects.png'];
for(const name of assets){
 const bytes=await readFile(new URL('../public/images/'+name,import.meta.url));
 if(bytes.subarray(0,8).toString('hex')!=='89504e470d0a1a0a')throw new Error(name+': bukan PNG yang valid');
 const width=bytes.readUInt32BE(16),height=bytes.readUInt32BE(20);
 if(width<600||height<600)throw new Error(name+': resolusi terlalu kecil');
 if((name==='scenes.png'||name==='process-v2.png')&&width!==height)throw new Error(name+': atlas 2×2 harus persegi');
 if(name==='objects.png'&&width*2!==height*3)throw new Error(name+': atlas 3×2 memiliki rasio yang tidak sesuai');
 console.log(JSON.stringify({name,width,height,bytes:bytes.length,sha256:createHash('sha256').update(bytes).digest('hex')}));
}
