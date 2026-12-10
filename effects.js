
(()=>{let audio,on=true;try{on=localStorage.sound!=='off'}catch(e){}
const toggle=document.getElementById('sound'),paint=()=>{toggle.style.opacity=on?1:.4;toggle.setAttribute('aria-pressed',on)};paint();
toggle.addEventListener('click',()=>{on=!on;try{localStorage.sound=on?'on':'off'}catch(e){}paint()});
const PRESS='button,a[href],summary,select,.swatch,input[type=range],input[type=radio],input[type=checkbox]';
function ting(){if(!on)return;try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();audio.resume();
const now=audio.currentTime;[[1760,.05],[2637,.025]].forEach(([f,v])=>{const o=audio.createOscillator(),g=audio.createGain();
o.frequency.value=f;g.gain.setValueAtTime(v,now);g.gain.exponentialRampToValueAtTime(.0001,now+.35);o.connect(g).connect(audio.destination);o.start(now);o.stop(now+.36)})}catch(e){}}
function dot(x,y,cls,dx,dy){const s=document.createElement('span');s.className='spark '+cls;s.style.left=x+'px';s.style.top=y+'px';
s.style.setProperty('--x',dx+'px');s.style.setProperty('--y',dy+'px');document.body.append(s);setTimeout(()=>s.remove(),550)}
function burst(x,y){dot(x,y,'ring',0,0);for(let i=0;i<8;i++){const a=i*Math.PI/4;dot(x,y,'',Math.cos(a)*34,Math.sin(a)*34)}}
let last=0;
function press(el,x,y){if(Date.now()-last<120)return;last=Date.now();
if(x===undefined){const r=el.getBoundingClientRect();x=r.left+r.width/2;y=r.top+r.height/2}burst(x,y);ting()}
document.addEventListener('pointerdown',e=>{const el=e.target.closest(PRESS);if(el&&!el.disabled&&e.button===0)press(el,e.clientX,e.clientY)},true);
document.addEventListener('keydown',e=>{const el=e.target.closest(PRESS);if(el&&!e.repeat&&(e.key==='Enter'||e.key===' '))press(el)},true)})();
