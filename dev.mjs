// Preview rebuilt static output. Avoids platform-specific dependency prebundle
// restrictions while preserving Vite's source watcher and production behavior.
import { build, preview } from 'vite';
const watcher = await build({ configLoader:'native', build:{watch:{}} });
let server;
watcher.on('event',async event=>{
 if(event.code==='ERROR') console.error(event.error);
 if(event.code==='END'&&!server){server=await preview({configLoader:'native',preview:{host:'127.0.0.1',port:5173}});server.printUrls();}
});
process.on('SIGINT',async()=>{await watcher.close();server?.httpServer.close();process.exit(0);});
