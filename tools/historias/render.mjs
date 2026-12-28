// node render.mjs <carpeta> [--fotos 1.2,5,9]   -> video.mp4 (mudo) por tandas en paralelo
import {chromium} from 'playwright-core';import {readFileSync,writeFileSync,mkdirSync,renameSync,existsSync} from 'node:fs';import {join,resolve,dirname} from 'node:path';import {spawn,execFileSync} from 'node:child_process';import {fileURLToPath} from 'node:url';
const here=dirname(fileURLToPath(import.meta.url)),d=resolve(process.argv[2]),fi=process.argv.indexOf('--fotos'),TM=JSON.parse(readFileSync(join(d,'tiempos.json')));
const logo='data:image/png;base64,'+readFileSync(join(here,'../../assets/logo.png')).toString('base64');
const exe=process.env.CHROME_PATH||(existsSync('/usr/bin/google-chrome')?'/usr/bin/google-chrome':undefined);
const b=await chromium.launch({executablePath:exe,args:['--no-sandbox','--font-render-hinting=none']});
async function pg(){const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error('ERROR',e.message);process.exit(1)});await p.goto('file://'+join(here,'pagina.html'));await p.addScriptTag({path:join(d,'escenas.js')});await p.evaluate(([t,l])=>{TM=t;LOGO=l},[TM,logo]);await p.evaluate(()=>document.fonts.ready);await p.evaluate(()=>draw(0));return p}
const tmp=join(d,'.tmp');mkdirSync(tmp,{recursive:true});
const ci=process.argv.indexOf('--portada');if(ci>0){const p=await pg();await p.evaluate(t=>draw(t),+process.argv[ci+1]);await p.screenshot({path:join(d,'cover.jpg'),type:'jpeg',quality:92})}
else if(fi>0){const p=await pg();for(const t of process.argv[fi+1].split(',')){await p.evaluate(t=>draw(t),+t);await p.screenshot({path:join(tmp,`f${(+t).toFixed(2).padStart(5,'0')}.jpg`),type:'jpeg',quality:88})}}
else{const N=Math.round(TM.total*30),K=3,parts=[];await Promise.all([...Array(K)].map(async(_,k)=>{const p=await pg(),a=Math.floor(N*k/K),z=Math.floor(N*(k+1)/K),o=join(tmp,`p${k}.tmp.mp4`);
 const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-r','30',o],{stdio:['pipe','inherit','inherit']});const done=new Promise((r,j)=>ff.on('close',c=>c?j(Error('ffmpeg '+c)):r()));
 for(let f=a;f<z;f++){await p.evaluate(t=>draw(t),f/30);const im=await p.screenshot({type:'jpeg',quality:92});if(!ff.stdin.write(im))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await done;renameSync(o,parts[k]=join(tmp,`p${k}.mp4`))}));
 writeFileSync(join(tmp,'l.txt'),parts.map(x=>`file '${x}'`).join('\n'));execFileSync('ffmpeg',['-y','-v','error','-f','concat','-safe','0','-i',join(tmp,'l.txt'),'-c','copy',join(d,'video.mp4')]);console.log('OK',N,'cuadros')}
await b.close();
