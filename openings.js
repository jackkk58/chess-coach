// The Openings section: lessons, challenges, quizzes, practice and spaced review.
import { OPS as OPS1, X as X1, GEN } from './openings-data.js';
import { OPS2, X2, SHOW2 } from './openings-more.js';
import { OPS3, X3, SHOW3 } from './openings-extra.js';
import { OPS4, X4, SHOW4 } from './openings-fourth.js';
import { OPS5, X5, SHOW5 } from './openings-fifth.js';
import { OPS6, X6, SHOW6 } from './openings-sixth.js';
import { MARKUP } from './openings-markup.js';
const both=[...OPS1,...OPS2,...OPS3,...OPS4,...OPS5,...OPS6],OPS=[...both.filter(o=>o.side==='w'),...both.filter(o=>o.side==='b')],X={...X1,...X2,...X3,...X4,...X5,...X6};
const host=document.getElementById('openings'),root=host.attachShadow({mode:'open'});
root.innerHTML='<link rel="stylesheet" href="openings.css">'+MARKUP;
// The app fills these in: Stockfish for judging and replies, a place to play on, and saving.
export const hooks={judge:async()=>null,reply:async()=>null,play(){},saved(){}};
const uci=m=>sq(m.f)+sq(m.t)+(m.pr||'');
const fen=s=>{const rows=[];for(let r=0;r<8;r++)rows.push(s.b.slice(r*8,r*8+8).join('').replace(/\.+/g,x=>x.length));return rows.join('/')+` ${s.t} ${s.c||'-'} ${s.e<0?'-':sq(s.e)} 0 1`};
/*ENGINE*/
const START='rnbqkbnrpppppppp................................PPPPPPPPRNBQKBNR';
const init=()=>({b:[...START],t:'w',c:'KQkq',e:-1});
const col=p=>p==='.'?'':p<'a'?'w':'b',sq=i=>'abcdefgh'[i%8]+(8-(i>>3));
const N=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],D=[[1,1],[1,-1],[-1,1],[-1,-1]],R=[[1,0],[-1,0],[0,1],[0,-1]];
const step=(i,x,y)=>{const f=i%8+x,r=(i>>3)+y;return f<0||f>7||r<0||r>7?-1:r*8+f};
function attacked(b,i,by){
  const is=(j,k)=>j>=0&&col(b[j])===by&&k.includes(b[j].toLowerCase());
  const dy=by==='w'?1:-1;
  if(is(step(i,1,dy),'p')||is(step(i,-1,dy),'p'))return true;
  if(N.some(([x,y])=>is(step(i,x,y),'n'))||[...D,...R].some(([x,y])=>is(step(i,x,y),'k')))return true;
  for(const [dirs,k] of [[D,'bq'],[R,'rq']])for(const [x,y] of dirs){let j=step(i,x,y);while(j>=0&&b[j]==='.')j=step(j,x,y);if(is(j,k))return true}
  return false}
const other=t=>t==='w'?'b':'w';
const check=(s,t)=>attacked(s.b,s.b.indexOf(t==='w'?'K':'k'),other(t));
function make(s,m){
  const b=[...s.b],p=b[m.f],l=p.toLowerCase();b[m.f]='.';b[m.t]=m.pr?(s.t==='w'?m.pr.toUpperCase():m.pr):p;
  if(l==='p'&&m.t===s.e)b[m.t+(s.t==='w'?8:-8)]='.';
  if(l==='k'&&Math.abs(m.t-m.f)===2){const k=m.t>m.f;b[k?m.t-1:m.t+1]=b[k?m.t+1:m.t-2];b[k?m.t+1:m.t-2]='.'}
  let c=s.c;for(const [i,x] of [[60,'KQ'],[4,'kq'],[63,'K'],[56,'Q'],[7,'k'],[0,'q']])if(m.f===i||m.t===i)for(const y of x)c=c.replace(y,'');
  return{b,t:other(s.t),c,e:l==='p'&&Math.abs(m.t-m.f)===16?(m.t+m.f)/2:-1}}
function legal(s,caps){
  const o=[],add=(f,t)=>{if(s.b[f].toLowerCase()==='p'&&(t<8||t>55))for(const pr of 'qrbn')o.push({f,t,pr});else o.push({f,t})};
  s.b.forEach((p,i)=>{if(col(p)!==s.t)return;const l=p.toLowerCase();
    if(l==='p'){const d=s.t==='w'?-1:1,a=step(i,0,d);
      if(s.b[a]==='.'){add(i,a);const a2=step(a,0,d);if((i>>3)===(s.t==='w'?6:1)&&s.b[a2]==='.')add(i,a2)}
      for(const x of[-1,1]){const j=step(i,x,d);if(j>=0&&(col(s.b[j])===other(s.t)||j===s.e))add(i,j)}}
    else{for(const [x,y] of l==='n'?N:l==='b'?D:l==='r'?R:[...D,...R]){let j=step(i,x,y);
        while(j>=0&&col(s.b[j])!==s.t){add(i,j);if(s.b[j]!=='.'||l==='n'||l==='k')break;j=step(j,x,y)}}
      if(l==='k'&&!check(s,s.t)){const K=s.t==='w'?'KQ':'kq',en=other(s.t);
        if(s.c.includes(K[0])&&s.b[i+1]==='.'&&s.b[i+2]==='.'&&!attacked(s.b,i+1,en))add(i,i+2);
        if(s.c.includes(K[1])&&s.b[i-1]==='.'&&s.b[i-2]==='.'&&s.b[i-3]==='.'&&!attacked(s.b,i-1,en))add(i,i-2)}}});
  return o.filter(m=>(!caps||s.b[m.t]!=='.')&&!check(make(s,m),s.t))}
function san(s,m,all=legal(s)){
  const p=s.b[m.f].toUpperCase(),x=s.b[m.t]!=='.'||(p==='P'&&m.t===s.e);let r;
  if(p==='K'&&Math.abs(m.t-m.f)===2)r=m.t>m.f?'O-O':'O-O-O';
  else if(p==='P')r=(x?sq(m.f)[0]+'x':'')+sq(m.t)+(m.pr?'='+m.pr.toUpperCase():'');
  else{const o=all.filter(n=>n.t===m.t&&n.f!==m.f&&s.b[n.f]===s.b[m.f]);let d='';
    if(o.length)d=o.every(n=>n.f%8!==m.f%8)?sq(m.f)[0]:o.every(n=>n.f>>3!==m.f>>3)?sq(m.f)[1]:sq(m.f);
    r=p+d+(x?'x':'')+sq(m.t)}
  const n=make(s,m);if(check(n,n.t))r+=legal(n).length?'+':'#';return r}
const fromSan=(s,t)=>{const all=legal(s);return all.find(m=>san(s,m,all).replace(/[+#]/,'')===t.replace(/[+#]/,''))};
const key=s=>s.b.join('')+s.t+s.c;
const PC='pnrq';
const icon=k=>`<svg class="ic" viewBox="0 0 45 45" aria-hidden="true"><use href="#${PC[k]}"/></svg>`;
const LEV=[{n:'Beginner',e:'0–800',f:'Basic moves and opening principles',c:'#2e9e5b'},{n:'Intermediate',e:'800–1200',f:'Main lines, development and common traps',c:'#e8b93a'},{n:'Advanced',e:'1200–1800',f:'Variations, tactics and strategic plans',c:'#d93a32'},{n:'Expert',e:'1800+',f:'Deep theory, preparation and rare variations',c:'#8b4fd1'}];
/*BUILD*/
const book=new Map(),addBook=(s,sn,o,l,ply)=>{const k=key(s);if(!book.has(k))book.set(k,new Map());const m=book.get(k);if(!m.has(sn))m.set(sn,[]);m.get(sn).push(o.n+', '+l.n)};
// Every book move with its note, for the rest of the app: position -> move -> [{o, l, note}]
const notes=new Map(),addNote=(s,sn,o,l)=>{const k=key(s);if(!notes.has(k))notes.set(k,new Map());const m=notes.get(k);if(!m.has(sn))m.set(sn,[]);m.get(sn).push({o,l,note:l.mv[l.pos.length-1][1]})};
for(const o of OPS){let main;const x=X[o.id],m0=o.L[0][2].split('\n'),all=o.L.map(([n,f,t],i)=>[n,f,t,i?2:1,i]);
  all.push(['First moves',0,m0.slice(0,o.side==='w'?9:10).join('\n'),0,'first']);
  for(const [k,v] of [['t',1],['v',2],['d',3],['r',3]])if(x[k])all.push([...x[k],v,k]);
  o.lines=all.map(([n,from,txt,lv,k],i)=>{
  const own=txt.split('\n').map(r=>{const k=r.indexOf(' ');return[r.slice(0,k),r.slice(k+1)]});
  const l={n,i,lv,k,from,id:o.id+'/'+k,mv:from?[...main.slice(0,from),...own]:own};if(!i)main=l.mv;
  let s=init();l.pos=[s];l.m=[];
  for(const [t] of l.mv){const m=fromSan(s,t);if(!m)throw Error('Illegal '+t+' in '+o.n+', '+n);const sn=san(s,m);if(sn!==t)console.error('SAN',o.n,n,t,sn);if(k!=='t'&&k!=='first'){addBook(s,sn,o,l);addNote(s,sn,o,l)}s=make(s,m);l.pos.push(s);l.m.push(m)}
  return l})}
/*UI*/
const $=i=>root.getElementById(i),esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const GOAL=3;let LV={},me=null,openLv=false,Q=null;try{LV=JSON.parse(localStorage.getItem('openings-levels'))||{};me=JSON.parse(localStorage.getItem('openings-me'))}catch{}
if(!(me>=0&&me<4))me=null;
let prog={};try{prog=JSON.parse(localStorage.getItem('openings-progress'))||{}}catch{}
// Moves stepped through in lessons not finished yet: {line id: [move numbers from 0]}
let walk={};try{walk=JSON.parse(localStorage.getItem('openings-steps'))||{}}catch{}
const save=()=>{try{localStorage.setItem('openings-progress',JSON.stringify(prog));localStorage.setItem('openings-levels',JSON.stringify(LV));localStorage.setItem('openings-steps',JSON.stringify(walk));localStorage.setItem('openings-me',JSON.stringify(me));localStorage.setItem('openings-last',JSON.stringify(snap()))}catch{}hooks.saved()};
let O=OPS[0],L=O.lines[0],mode='learn',ply=5,flip=false,H=null,sel=-1,miss=0,helped=0,hint=0,msg=null,tick=0,filt='all',side='w',auto=true,arrow=true,wrong=null;
// H is the free-play history in Explore: {pos:[],m:[],s:[]}
const snap=()=>({o:O.id,l:L.i,mode,ply,flip,miss,helped,side,auto,arrow,q:Q,k:L.k,h:H&&H.s});
const cur=()=>H?H.pos[ply]:L.pos[ply],mine=()=>cur().t===side,done=()=>ply>=L.mv.length;
/*REVIEW: a saved line may also hold at = when it was mastered or last passed a review, and s = its place in GAPS (-1 after a slip). Older saves have neither, so those lines count as due now.*/
const GAPS=[1,3,7,14,30,60],now=()=>Date.now(),day0=(t,n=0)=>{const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()+n);return+d};
const known=l=>(prog[l.id]?.clean||0)>=GOAL,dueAt=l=>{const {at,s}=prog[l.id]||{};return at&&s>=0?day0(at,GAPS[Math.min(s,GAPS.length-1)]):0};
const isDue=l=>known(l)&&now()>=dueAt(l),dues=(os=OPS)=>os.flatMap(o=>o.lines.filter(isDue).map(l=>[o,l])).sort((a,b)=>dueAt(a[1])-dueAt(b[1]));
const when=l=>{const t=dueAt(l),n=Math.round((t-day0(now()))/864e5);return n<2?'tomorrow':'in '+n+' days, on '+new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short'})};
const review=(o,l)=>{side=o.side;pick(o,l.i,'drill');view('study')};
/*LEVEL PROGRESS*/
const PASS=80,rec=(o,v)=>LV[o.id+'/'+v]||{},lvl=(o,v)=>o.lines.filter(l=>l.lv===v).sort((a,b)=>(a.k==='t')-(b.k==='t'));
const seen=(o,v)=>lvl(o,v).filter(l=>rec(o,v).seen?.[l.k]).length;
const todo=(o,v)=>seen(o,v)<lvl(o,v).length?'learn':(rec(o,v).ch||0)<PASS?'chal':(rec(o,v).qz||0)<PASS?'quiz':null;
/*LESSON CREDIT: only for moves reached one at a time in Learn. Jumps do not count.*/
let won=null;
const got=()=>!!rec(O,L.lv).seen?.[L.k],left=()=>got()?[]:L.mv.map((_,i)=>i).filter(i=>!walk[L.id]?.includes(i));
const mark=()=>{if(mode==='learn'&&!H&&ply&&!got()&&!walk[L.id]?.includes(ply-1))(walk[L.id]=walk[L.id]||[]).push(ply-1)};
const begun=(o,v)=>!!LV[o.id+'/'+v];
const put=(o,v,f)=>{const k=o.id+'/'+v;f(LV[k]=LV[k]||{});levels()};
const STEP={learn:'lesson',chal:'board challenge',quiz:'quiz'};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const lock=()=>mode==='drill'||mode==='chal'||mode==='quiz';
const begin=(o,v,step)=>{const ls=lvl(o,v),l=step==='learn'?ls.find(l=>!rec(o,v).seen?.[l.k])||ls[0]:ls[0];pick(o,l.i,step);view('study')};
const spots=(o,v,back=0)=>lvl(o,v).flatMap(l=>l.mv.map((_,p)=>({l:l.i,p})).filter(({p})=>l.pos[p].t===o.side&&p>=Math.max(0,(l.k===0?8:l.from)-back)));
function makeQ(m){const o=O,v=L.lv;side=o.side;flip=side==='b';H=null;
  if(m==='chal'){let a=spots(o,v);for(let b=2;a.length<5&&b<9;b+=2)a=spots(o,v,b);const tr=shuf(a.filter(x=>o.lines[x.l].k==='t')).slice(0,2);
    return{m,k:0,sc:0,ans:0,tr:0,list:shuf([...tr,...shuf(a.filter(x=>!tr.includes(x))).slice(0,5-tr.length)])}}
  const list=[],ls=lvl(o,v),add=(l,p,q,ok,bad,why)=>{const op=shuf([ok,...bad]);list.push({l,p,q,op,a:op.indexOf(ok),why})};
  const w=(t,p)=>{const [q,ok,...bad]=t.split('|');add(ls[0].i,p,q,ok,bad,'')};
  w(X[o.id].q[v],ls[0].mv.length);if(!v)w(shuf(GEN)[0],0);
  // Questions about which move comes next, up to n in all
  const pos=shuf(spots(o,v,3)),moveQs=n=>{while(pos.length&&list.length<n){const {l,p}=pos.pop();const z=o.lines[l],s=z.pos[p],bk=book.get(key(s)),bad=shuf(legal(s).map(m=>san(s,m)).filter(t=>t!==z.mv[p][0]&&!bk?.has(t)&&!/[+#x]/.test(t))).slice(0,3);if(bad.length<2)continue;
    add(l,p,`${s.t==='w'?'White':'Black'} to move. What does this line play?`,z.mv[p][0],bad,z.mv[p][1])}};moveQs(3);
  const dest=t=>t.replace(/[+#]/g,'').slice(-2),good=n=>n.length>21&&n.length<140;
  const pool=o.lines.flatMap(l=>l.mv.map(([t,n],p)=>({l:l.i,p,t,n}))).filter(x=>good(x.n));
  const ask=shuf(pool.filter(x=>o.lines[x.l].lv===v&&(v===0||x.p>=(o.lines[x.l].k===0?6:o.lines[x.l].from)))),used=new Set();
  for(const x of ask){if(list.length>=5)break;if(used.has(x.t))continue;used.add(x.t);const same=new Set(pool.filter(y=>y.t===x.t).map(y=>y.n)),bad=[];
    for(const y of shuf(pool))if(bad.length<2&&dest(y.t)!==dest(x.t)&&!same.has(y.n)&&!bad.includes(y.n)&&y.t[0]!==x.t[0])bad.push(y.n);
    add(x.l,x.p+1,`What is the idea behind ${num(x.p)} ${x.t}?`,x.n,bad,'')}
  moveQs(5); // top up when a level has few notes long enough to ask about
  return{m,k:0,sc:0,ans:0,pk:-1,list:shuf(list)}}
function show(){const x=Q.list[Q.k];sel=-1;hint=0;tick++;if(x){L=O.lines[x.l];ply=x.p;$('line').value=L.i}draw()}
function nextQ(){Q.k++;Q.ans=0;Q.tr=0;Q.pk=-1;
  if(Q.k>=Q.list.length){const pc=Math.round(Q.sc/Q.list.length*100),f=Q.m==='chal'?'ch':'qz';put(O,L.lv,r=>{r[f]=Math.max(r[f]||0,pc)});tick++;draw()}else show()}
const lab=t=>`<div class="lab" style="--c:${LEV[L.lv].c}">${icon(L.lv)}${LEV[L.lv].n}: ${t}</div>`;
function drawQ(){const n=Q.list.length,v=L.lv,ch=Q.m==='chal',x=Q.list[Q.k];
  if(!x){const ok=Q.sc/n*100>=PASS,t=todo(O,v);
    $('say').innerHTML=lab(ch?'board challenge':'quiz')+`<h2 class="${ok?'ok':'no'}">${Q.sc} of ${n} right</h2><p>${ok?(t?'Passed. Next up is the '+STEP[t]+'.':'You have finished '+esc(O.n)+' at '+LEV[v].n+' level.'):'You need '+Math.ceil(n*PASS/100)+' right to pass. Go over the lesson, or try again.'}</p>`;
    const a=[];if(ok&&t)a.push(['Start the '+STEP[t],()=>begin(O,v,t),1]);else if(ok&&v<3)a.push([LEV[v+1].n+' level',()=>begin(O,v+1,todo(O,v+1)||'learn'),1]);
    a.push(['Try again',()=>setMode(Q.m),!ok]);if(!ok)a.push(['Back to the lesson',()=>pick(O,lvl(O,v)[0].i)]);if(ok&&!t)a.push(['My plan',()=>view('plan')]);return acts(a)}
  if(ch){const nm=side==='w'?'White':'Black';
    if(Q.ans){$('say').innerHTML=lab(`position ${Q.k+1} of ${n}`)+`<h2 class="ok">${L.mv[ply-1][0]} is right</h2><p>${esc(L.mv[ply-1][1])}</p>`;return acts([[Q.k+1<n?'Next position':'See result',nextQ,1]])}
    $('say').innerHTML=lab(`position ${Q.k+1} of ${n}`)+`<h2>Find the move for ${nm}</h2><p>${ply?`${ply%2?'White':'Black'} just played ${L.mv[ply-1][0]}. `:''}${Q.tr||hint?'Keep trying; this one no longer scores.':'You score if you get it on the first try.'}</p>`;
    return acts([[hint?'Show the move':'Hint',()=>{hint=Math.min(2,hint+1);Q.tr++;draw()}]])}
  $('say').innerHTML=lab(`question ${Q.k+1} of ${n}`)+`<h2 style="font-size:23px;line-height:1.200">${esc(x.q)}</h2>`+(Q.ans?`<p class="${Q.pk===x.a?'ok':'no'}"><b>${Q.pk===x.a?'Right.':'Not quite.'}</b></p>${x.why?`<p>${esc(x.op[x.a])}: ${esc(x.why)}</p>`:''}`:'');
  $('acts').innerHTML=`<div class="opts">${x.op.map((t,i)=>`<button data-k="${i}" ${Q.ans?'disabled':''} class="${Q.ans?i===x.a?'yes':i===Q.pk?'nope':'':''}">${esc(t)}</button>`).join('')}</div>`+(Q.ans?`<button class="btn main" data-n="1">${Q.k+1<n?'Next question':'See result'}</button>`:'');
  $('acts').onclick=e=>{if(e.target.closest('[data-n]'))return nextQ();const b=e.target.closest('[data-k]');if(b&&!Q.ans){Q.ans=1;Q.pk=+b.dataset.k;if(Q.pk===x.a)Q.sc++;draw()}}}
const num=i=>(i>>1)+1+(i%2?'...':'.');
const pieceSvg=p=>`<svg class="pf" viewBox="0 0 45 45" aria-hidden="true"><use href="#${col(p)}${p.toLowerCase()}"/></svg>`;
const NAMES={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
const may=()=>!wrong&&mode!=='quiz'&&(mode==='chal'?Q&&!Q.ans&&Q.k<Q.list.length:mode!=='drill'||(mine()&&!done()));
function drawBoard(anim){
  const s=wrong?wrong.pos:cur(),ms=H?H.m:L.m,last=wrong?wrong.m:ply?ms[ply-1]:null,can=may(),lg=can?legal(s):[];
  const tg=sel>=0?lg.filter(m=>m.f===sel).map(m=>m.t):[],hm=hint&&!wrong&&!done()&&(mode!=='chal'||!Q.ans)?L.m[ply]:null;
  let h='';for(let v=0;v<64;v++){const i=flip?63-v:v,p=s.b[i],f=v%8,r=v>>3;
    const c=[(i+(i>>3))%2?'dk':'',last&&(last.f===i||last.t===i)?(wrong?'bad'+(last.t===i?' hit':''):'last'):'',sel===i?'sel':'',hm&&hm.f===i?'hint':'',tg.includes(i)?'to'+(p!=='.'?' cap':''):'',lg.some(m=>m.f===i)?'mv':''].join(' ');
    h+=`<button data-i="${i}" class="${c}" tabindex="${v?-1:0}" aria-label="${sq(i)}${p==='.'?'':(col(p)==='w'?' white ':' black ')+NAMES[p.toLowerCase()]}">${f?'':`<small>${sq(i)[1]}</small>`}${r===7?`<small class="f">${sq(i)[0]}</small>`:''}${p==='.'?'':pieceSvg(p)}</button>`}
  let ar=[];if(wrong)ar=wrong.r&&arrow?[wrong.r]:[];else if(hint>1&&hm)ar=[hm];else if(arrow&&mode==='learn'&&!done()&&(mine()||!auto))ar=[L.m[ply]];else if(arrow&&mode==='free'){const b=book.get(key(s));if(b)ar=[...b.keys()].map(t=>fromSan(s,t))}
  const xy=i=>{const v=flip?63-i:i;return[v%8*10+5,(v>>3)*10+5]};
  h+=`<svg id="arrows" viewBox="0 0 80 80" aria-hidden="true"><defs><marker id="hd" viewBox="0 0 4 4" refX="2.200" refY="2" markerWidth="3" markerHeight="3" orient="auto"><path d="M0 0l4 2-4 2z" fill="#3ddc68"/></marker></defs>${ar.map(m=>{const [a,b]=xy(m.f),[c,d]=xy(m.t);return`<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#3ddc68" stroke-width="1.500" opacity=".8" marker-end="url(#hd)"/>`}).join('')}</svg>`;
  const foc=root.activeElement?.dataset?.i;$('board').innerHTML=h;
  if(foc!=null)at(foc)?.focus({preventScroll:true});
  if(anim&&last&&!calm.matches){const go=(f,t)=>{const el=at(t)?.querySelector('.pf');if(!el)return;const [a,b]=xy(f),[c,d]=xy(t),w=$('board').clientWidth/80;el.parentNode.style.zIndex=4;el.animate([{transform:`translate(${(a-c)*w}px,${(b-d)*w}px)`},{transform:'none'}],{duration:180,easing:'ease-out'}).onfinish=()=>{if(el.parentNode)el.parentNode.style.zIndex=''}};
    go(last.f,last.t);if(s.b[last.t].toLowerCase()==='k'&&Math.abs(last.t-last.f)===2){const k=last.t>last.f;go(k?last.t+1:last.t-2,k?last.t-1:last.t+1)}}
}
const at=i=>$('board').querySelector(`button[data-i="${i}"]`);
const acts=a=>{$('acts').innerHTML=a.map(([t,,m],i)=>`<button class="btn ${m?'main':''}" data-a="${i}">${t}</button>`).join('');$('acts').onclick=e=>{const b=e.target.closest('[data-a]');if(b)a[b.dataset.a][1]()}};
const say=(h,p,c='')=>$('say').innerHTML=`<h2 class="${c}">${h}</h2><p>${p}</p>`;
const pk=()=>L.id+(side===O.side?'':'/x');
const st=l=>prog[l===L?pk():l.id]||{runs:0,clean:0};
function draw(anim,keep){
  if(!keep)wrong=null;
  drawBoard(anim);
  root.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));
  const len=H?H.m.length:L.mv.length,dr=lock();
  $('first').disabled=$('prev').disabled=!ply||dr;$('next').disabled=$('end').disabled=ply>=len||dr;
  const nm=side==='w'?'White':'Black',opp=side==='w'?'Black':'White';
  root.querySelectorAll('[data-side]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.side===side));$('auto').checked=auto;$('autoL').style.display=dr?'none':'';$('arr').style.display=dr&&!wrong?'none':'';$('playon').style.display=(dr&&!(mode==='drill'&&done()))||!legal(cur()).length?'none':'';$('arr').textContent=arrow?'Hide arrows':'Show arrows';
  $('sideL').style.display=mode==='chal'||mode==='quiz'?'none':'';
  if(mode==='learn'&&!H&&!got()&&!left().length){delete walk[L.id];won=L;put(O,L.lv,r=>{(r.seen=r.seen||{})[L.k]=1})}
  if(done()&&won===L)won=null;
  if(Q&&(mode==='chal'||mode==='quiz'))drawQ();
  else if(mode==='learn'){
    if(ply>1&&auto&&mine()){const [a,b]=[L.mv[ply-2],L.mv[ply-1]];$('say').innerHTML=`<h2>${num(ply-2)} ${a[0]}</h2><p>${esc(a[1])}</p><h3>${opp} replies ${num(ply-1)} ${b[0]}</h3><p>${esc(b[1])}</p>`}
    else if(ply)say(num(ply-1)+' '+L.mv[ply-1][0],esc(L.mv[ply-1][1]));else say(esc(L.n),[O.about,O.trap,O.plans.join(' '),'Learn the critical moves, then the rare line that opponents use as a surprise.'][L.lv]);
    $('say').insertAdjacentHTML('afterbegin',lab('lesson'));
    if(arrow&&!done()&&(mine()||!auto))$('say').insertAdjacentHTML('beforeend',`<p class="nxt">Follow the arrow: ${L.mv[ply][0]}</p>`);
    const sk=done()?left():[],late=won===L;
    if(sk.length)$('say').insertAdjacentHTML('beforeend',`<p class="nxt">${sk.length===1?'1 move was':sk.length+' moves were'} skipped. Step through ${sk.length===1?'it':'them'} to finish this lesson.</p>`);
    if(late)$('say').insertAdjacentHTML('beforeend','<p class="ok"><b>Lesson done.</b> You have now seen every move.</p>');
    const nx=lvl(O,L.lv).find(l=>!rec(O,L.lv).seen?.[l.k]);
    const on=nx?['Next: '+nx.n,()=>pick(O,nx.i),1]:['Start the challenge',()=>setMode('chal'),1];
    acts(done()?[sk.length?['Go to the skipped '+(sk.length===1?'move':'moves'),()=>go(sk[0]),1]:on,['Practise this line',()=>setMode('drill')]]:late?[on,['Next move',()=>go(ply+1)]]:[[ply?'Next move':'Start',()=>go(ply+1),1]]);
  }else if(dr){
    if(msg)say(...msg);else if(done())say(miss||helped?'Line finished':'Perfect run',miss||helped?`You reached the end with ${miss} wrong ${miss===1?'try':'tries'}${helped?' and '+helped+(helped===1?' hint':' hints'):''}. ${pk()===L.id&&isDue(L)?'This line stays due until you run it clean.':'Run it again to make it stick.'}`:pk()===L.id&&known(L)?`Every move from memory. This line is mastered and comes back for review ${when(L)}.`:`Every move from memory. That is ${Math.min(st(L).clean,GOAL)} of ${GOAL} clean runs needed to master this line.`,'ok');
    else if(mine())say(`Your move as ${nm}`,ply?`${opp} played ${L.mv[ply-1][0]}. What does the line play now?`:'Play the first move of the line.');
    else say('Good',ply?esc(L.mv[ply-1][1]):'White moves first.','ok');
    acts(done()?[['Try again',restart,1],[dues().some(x=>x[1]!==L)?'Next due line':'Weakest line',weakest]]:mine()?[[hint?'Show the move':'Hint',()=>{hint=Math.min(2,hint+1);helped++;draw()}],['Restart',restart]]:[]);
  }else{
    const b=book.get(key(cur()));let nmz='';for(let i=ply;i>=(ply?1:0)&&!nmz;i--){const k=book.get(key(H.pos[i]));if(k){const s=[...new Set([...k.values()].flat().map(x=>x.split(', ')[0]))];nmz=s.length>3?'Many openings possible':s.join(' / ')}}
    if(!b&&L.pos.length&&ply){for(const o of OPS)for(const l of o.lines)if(key(l.pos.at(-1))===key(cur()))nmz=o.n+', '+l.n}
    say(esc(nmz||'Off the book'),b?''+(arrow?'The arrows show the book moves from here.':'There are book moves from here.')+' Pick one below or play anything.':'This position is past the lines in this library. '+(auto?'Keep playing and '+opp+' will answer, or step back.':'Keep playing both sides, or step back.'));
    if(!legal(cur()).length)say(check(cur(),cur().t)?'Checkmate':'Stalemate','The game is over. Step back or start again.');
    $('acts').onclick=e=>{if(e.target.closest('[data-r]'))return reply();const k=e.target.closest('[data-s]');if(k)play(fromSan(cur(),k.dataset.s))};
    $('acts').innerHTML=(auto&&!mine()&&legal(cur()).length?`<button class="btn main" data-r="1">Let ${opp} reply</button>`:'')+(b?`<div class="book">${[...b].map(([s,n])=>`<button data-s="${s}"><b>${s}</b><span>${esc([...new Set(n.map(x=>x.split(', ')[0]))].slice(0,3).join(', '))}${new Set(n.map(x=>x.split(', ')[0])).size>3?' and more':''}</span></button>`).join('')}</div>`:'');
  }
  if(wrong){say(wrong.t+' is not the move',wrong.why+(wrong.r&&arrow?' The arrow shows it.':''),'no');
    acts([['Try again',()=>draw(),1],...(mode!=='learn'?[]:[['Explore this move',()=>{const m=wrong.m;setMode('free');tick++;push(m);draw();reply()}]])])}
  const list=H?H.s:L.mv.map(x=>x[0]),show=dr?ply:list.length;
  $('moves').innerHTML=list.slice(0,show).map((t,i)=>(i%2?'':`<div><span>${(i>>1)+1}</span>`)+`<button data-p="${i+1}" ${dr?'disabled style="opacity:1"':''} ${i+1===ply?'aria-current="true"':''}>${t}</button>`+(i%2||i===Math.min(show,list.length)-1?'</div>':'')).join('');$('moves').hidden=!show;$('moves').style.display=show?'':'none';
  const all=OPS.flatMap(o=>o.lines),ms=all.filter(l=>(prog[l.id]?.clean||0)>=GOAL).length;
  $('stat').textContent=`This line: ${Math.min(st(L).clean,GOAL)} of ${GOAL} clean runs${pk()!==L.id||!known(L)?'':isDue(L)?', due for review now':', next review '+when(L)}. Mastered: ${ms} of ${all.length} lines, ${dues().length} due for review.`;
  save()}
function go(p){if(lock())return;tick++;const n=H?H.m.length:L.mv.length;p=Math.max(0,Math.min(n,p));const a=p===ply+1,back=p===ply-1;ply=p;if(a)mark();if(back&&auto&&ply&&!mine())ply--;sel=-1;draw(a);if((a&&ply===n)||(a&&!H)||!ply)reply()}
function restart(){tick++;ply=0;miss=helped=hint=0;msg=null;sel=-1;draw();reply()}
function reply(){
  if(mode==='chal'||mode==='quiz'||mine()||(mode==='drill'?done():!auto||(!H&&done())))return;
  const t=++tick;setTimeout(()=>{if(t!==tick)return;
    if(H){choose(cur()).then(m=>{if(t===tick&&m){push(m);draw(true)}});return}
    ply++;mark();if(mode==='drill')finish();draw(true)},mode==='learn'?1100:650)}
function push(m){const s=cur(),t=san(s,m);H.pos.length=ply+1;H.m.length=H.s.length=ply;H.pos.push(make(s,m));H.m.push(m);H.s.push(t);ply++}
// Replies in Explore: a random book move if there is one, then Stockfish. The shallow search below only stands in until Stockfish has loaded.
const VAL={p:100,n:320,b:330,r:500,q:900,k:0};
function score(s){let v=0;s.b.forEach((p,i)=>{if(p==='.')return;const l=p.toLowerCase(),w=p!==l,f=i%8,r=w?7-(i>>3):i>>3,c=3.5-Math.max(Math.abs(f-3.5),Math.abs((i>>3)-3.5));
  let x=VAL[l];if(l==='p')x+=r*4+(f>2&&f<5?r*7:0);else if(l==='n')x+=c*14;else if(l==='b')x+=c*7+(r?8:0);else if(l==='k')x+=r?-25:(f===6||f===2)?35:0;else if(l==='q')x+=c;v+=w?x:-x});return s.t==='w'?v:-v}
function search(s,d,a,b){
  if(d<=0){const v=score(s);if(v>=b||d<-5)return v;a=Math.max(a,v)}
  let ms=legal(s,d<=0);if(d>0&&!ms.length)return check(s,s.t)?-1e5-d:0;
  ms.sort((x,y)=>(VAL[s.b[y.t].toLowerCase()]||0)-(VAL[s.b[x.t].toLowerCase()]||0));
  for(const m of ms){const v=-search(make(s,m),d-1,-b,-a);if(v>=b)return v;if(v>a)a=v}return a}
function best(s,d){let m=null,v=-1e9;for(const x of legal(s)){const w=-search(make(s,x),d,-1e9,-v);if(w>v){v=w;m=x}}return[m,v]}
// Show a wrong move on the board, and the reply that punishes it when it clearly loses something.
function mistake(m,t){
  const s=cur(),opp=s.t==='w'?'Black':'White',pos=make(s,m),bk=book.get(key(s))?.get(t),right=L.m[ply];
  const me=wrong={m,t,pos,r:null,why:'Checking what it allows…'};draw(!dragged,true);B.classList.remove('shake');void B.offsetWidth;B.classList.add('shake');
  setTimeout(async()=>{if(wrong!==me)return;let r=null,why;const j=bk?null:await hooks.judge(fen(s),uci(m));if(wrong!==me)return;
  if(bk)why=`It is a known move, but it belongs to another line: ${esc(bk[0])}.`;
  else if(j){r=j.loss>=5&&j.reply?legal(pos).find(x=>uci(x)===j.reply):null;
    why=j.loss<5?'Stockfish thinks it is perfectly playable, but this line teaches a different move here.':j.why.includes(j.bestSan)?'Stockfish says there is clearly better here.'+(r?` ${opp} would answer ${san(pos,r)}.`:''):esc(j.why)}
  else{const [a,v]=best(pos,1),[,g]=best(make(s,right),1);
    if(a&&v-g>=150){r=a;const q=san(pos,a),x=pos.b[a.t];why=q.endsWith('#')?`It allows checkmate: ${opp} plays ${q}.`:v>5e4?`It leads to a forced checkmate, starting with ${q}.`:`${opp} can answer ${q}${x!=='.'?', taking your '+NAMES[x.toLowerCase()]:''}, and you come out worse.`}
    else why='It loses nothing at once that this quick check can see, but this line teaches a different move here.'}
  me.r=r;me.why=why;draw(false,true)},bk?0:260)}
async function choose(s){const k=book.get(key(s));if(k){const a=[...k.keys()];return fromSan(s,a[Math.random()*a.length|0])}
  const u=await hooks.reply(fen(s));return u&&legal(s).find(m=>uci(m)===u)||best(s,1)[0]}
function finish(){if(!done())return;const s=st(L),ok=!miss&&!helped,own=pk()===L.id,was=own&&isDue(L),n=prog[pk()]={...s,runs:s.runs+1,clean:s.clean+(ok?1:0)};
  if(own&&ok&&known(L)&&(was||s.clean<GOAL)){n.at=now();n.s=Math.min((s.s??-1)+1,GAPS.length-1)}else if(was&&!ok)n.s=-1;
  selects();levels()}
function weakest(){const d=dues().find(x=>x[1]!==L);if(d)return review(...d);
  const all=OPS.flatMap(o=>o.lines.map(l=>[o,l])).filter(([o,l])=>st(l).runs&&l!==L&&st(l).clean<GOAL).sort((a,b)=>st(a[1]).clean-st(b[1]).clean);
  const c=all[0]||[O,O.lines[(L.i+1)%O.lines.length]];pick(c[0],c[1].i,'drill')}
function setMode(m){tick++;msg=null;sel=-1;hint=0;
  if(m==='chal'||m==='quiz'){mode=m;Q=makeQ(m);return show()}
  if(Q){Q=null;const l=lvl(O,L.lv)[0];L=l;ply=0;$('line').value=L.i;if(m==='learn'){mode=m;draw();return reply()}}
  if(m==='free'){if(mode!=='free')H={pos:L.pos.slice(0,ply+1),m:L.m.slice(0,ply),s:L.mv.slice(0,ply).map(x=>x[0])};mode=m;draw();return reply()}
  if(H){let k=0;while(k<ply&&k<L.mv.length&&H.s[k]===L.mv[k][0])k++;ply=k;H=null}
  mode=m;if(m==='drill')return restart();draw();reply()}
function pick(o,i,m='learn'){i??=(lvl(o,me??0).find(l=>!rec(o,me??0).seen?.[l.k])||lvl(o,me??0)[0]).i;tick++;if(o!==O)side=o.side;O=o;L=o.lines[i];H=null;Q=null;flip=side==='b';ply=0;msg=null;sel=-1;hint=0;mode=m;selects();about();
  m==='chal'||m==='quiz'?setMode(m):m==='drill'?restart():(draw(),reply())}
function play(m){
  if(!m)return;const s=cur(),t=san(s,m);sel=-1;
  if(mode==='quiz')return;
  if(mode==='chal'){if(!may())return;
    if(t===L.mv[ply][0]){if(!Q.tr)Q.sc++;Q.ans=1;hint=0;ply++;draw(!dragged)}else{Q.tr++;mistake(m,t)}return}
  if(mode==='drill'){if(!mine()||done())return;
    if(t===L.mv[ply][0]){msg=null;hint=0;ply++;finish();draw(!dragged);reply()}
    else{miss++;mistake(m,t)}
    return}
  if(mode==='learn'){if(!done()&&t===L.mv[ply][0]){tick++;ply++;mark();draw(!dragged);return reply()}if(!done())return mistake(m,t);setMode('free')}
  tick++;push(m);draw(!dragged);reply()}
/*INPUT*/
let drag=null,dragged=false;const B=$('board');
const tryMove=(f,t)=>{const m=legal(cur()).find(m=>m.f===f&&m.t===t);if(m)play(m);return!!m};
const can=()=>may();
function tap(i){dragged=false;if(wrong)return draw();if(!can())return;if(sel>=0&&sel!==i&&tryMove(sel,i))return;sel=sel===i?-1:col(cur().b[i])===cur().t?i:-1;drawBoard()}
B.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(!b||e.button||!can())return;const i=+b.dataset.i;if(col(cur().b[i])!==cur().t)return;
  drag={i,x:e.clientX,y:e.clientY,id:e.pointerId,on:false,was:sel===i}});
addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const x=e.clientX-drag.x,y=e.clientY-drag.y;
  if(!drag.on&&Math.hypot(x,y)>6){drag.on=true;sel=drag.i;drawBoard()}
  if(drag.on){const p=at(drag.i)?.querySelector('.pf');if(p){p.parentNode.style.zIndex=5;p.style.transform=`translate(${x}px,${y}px) scale(1.150)`}}});
let skip=0;
addEventListener('pointerup',e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;if(!d.on)return;skip=Date.now();
  const r=B.getBoundingClientRect(),f=Math.floor((e.clientX-r.left)/r.width*8),k=Math.floor((e.clientY-r.top)/r.height*8);
  dragged=true;sel=-1;const v=k*8+f,i=flip?63-v:v;if(f<0||f>7||k<0||k>7||!tryMove(d.i,i))drawBoard();dragged=false});
addEventListener('pointercancel',()=>{if(drag){drag=null;sel=-1;drawBoard()}});
B.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&Date.now()-skip>80)tap(+b.dataset.i)});
B.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1,ArrowUp:-8,ArrowDown:8}[e.key],i=root.activeElement?.dataset?.i;if(!d||i==null)return;e.preventDefault();e.stopPropagation();const v=(flip?63-i:+i)+d;if(v>=0&&v<64)at(flip?63-v:v).focus()});
addEventListener('keydown',e=>{if(host.hidden||/SELECT|INPUT/.test(e.composedPath()[0].tagName)||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='ArrowRight')go(ply+1);if(e.key==='ArrowLeft')go(ply-1)});
$('first').onclick=()=>go(0);$('prev').onclick=()=>go(ply-1);$('next').onclick=()=>go(ply+1);$('end').onclick=()=>go(999);$('flip').onclick=()=>{flip=!flip;drawBoard();save()};
$('moves').onclick=e=>{const b=e.target.closest('[data-p]');if(b)go(+b.dataset.p)};
root.querySelectorAll('[data-side]').forEach(b=>b.onclick=()=>{if(side===b.dataset.side)return;tick++;side=b.dataset.side;flip=side==='b';sel=-1;hint=0;mode==='drill'?restart():(draw(),reply())});
$('arr').onclick=()=>{arrow=!arrow;draw(false,true)};
$('auto').onchange=e=>{auto=e.target.checked;tick++;draw();reply()};
root.querySelector('.tabs').onclick=e=>{const b=e.target.closest('[data-m]');if(b)setMode(b.dataset.m)};
$('open').onchange=e=>pick(OPS.find(o=>o.id===e.target.value),undefined,lock()?mode:'learn');$('line').onchange=e=>pick(O,+e.target.value,lock()?mode:'learn');
function selects(){$('open').innerHTML=['w','b'].map(c=>`<optgroup label="${c==='w'?'Play as White':'Play as Black'}">${OPS.filter(o=>o.side===c).map(o=>`<option value="${o.id}">${o.n}</option>`).join('')}</optgroup>`).join('');$('open').value=O.id;
  $('line').innerHTML=LEV.map((v,k)=>`<optgroup label="${v.n}">${lvl(O,k).map(l=>`<option value="${l.i}">${esc(l.n)}${isDue(l)?' (due)':''}</option>`).join('')}</optgroup>`).join('');$('line').value=L.i}
function about(){$('about').innerHTML=`<div class="who">${O.svg}<div><h2>${O.n}</h2><p>${O.about}</p><p id="mine"></p></div></div><div><h3>Your plans as ${O.side==='w'?'White':'Black'}</h3><ul>${O.plans.map(p=>`<li>${p}</li>`).join('')}</ul><div class="trap"><h3>Watch out</h3>${O.trap}</div></div><div id="levels"></div>`;levels()}
function levels(){
  const mk=(o,v)=>{const r=rec(o,v),n=lvl(o,v).length,a=seen(o,v),p=(x)=>x==null?'Not started':x>=PASS?x+'% ✓':x+'%, need '+PASS+'%';
    return[['learn','Lesson',a===n?'Done ✓':a+' of '+n+(n>1?' lines':' line'),a===n],['chal','Board challenge',p(r.ch),r.ch>=PASS],['quiz','Quiz',p(r.qz),r.qz>=PASS]].map(([s,t,x,d])=>`<button data-go="${v}/${s}" class="${d?'dn':''}">${t}<span>${x}</span></button>`).join('')};
  if($('levels'))$('levels').innerHTML=LEV.map((v,k)=>`<div style="--c:${v.c}"><h3>${icon(k)}${v.n}</h3><p>Elo ${v.e}. ${v.f}.</p><div class="steps">${mk(O,k)}</div></div>`).join('');
  if($('mine')){const p=pct(mastery(O));$('mine').innerHTML=`<b>${p}% mastered.</b> Rank: ${rank(p)}.`}
  plan()}
$('about').onclick=e=>{const b=e.target.closest('[data-go]');if(b){const [v,s]=b.dataset.go.split('/');begin(O,+v,s)}};
const FIT={Beginner:0,Improver:1,Adventurous:1,Advanced:2};
function recs(v){const a=OPS.filter(o=>todo(o,v)).map((o,i)=>[o,(begun(o,v)?0:10)+Math.abs(FIT[o.lv]-Math.min(v,2))*2+i/100]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);
  const f=a[0],g=a.find(o=>f&&o.side!==f.side);return[...new Set([f,g,...a].filter(Boolean))].slice(0,3)}
const fin=v=>OPS.filter(o=>begun(o,v)&&!todo(o,v)).length;
const what=(o,v)=>{const t=todo(o,v);return(t==='learn'&&!begun(o,v)?'Start':'Continue')+' the '+STEP[t]};
// Mastery: 0 to 1 for one level, then the average of the four levels
const part=(o,v)=>{const n=lvl(o,v),x=rec(o,v),run=n.reduce((a,l)=>a+Math.min(prog[l.id]?.clean||0,GOAL),0)/(n.length*GOAL);
  return .3*seen(o,v)/n.length+.3*Math.min(1,(x.ch||0)/PASS)+.2*Math.min(1,(x.qz||0)/PASS)+.2*run};
const pct=x=>x>=.9999?100:Math.min(99,x>0?Math.max(1,Math.round(x*100)):0);
const mastery=o=>[0,1,2,3].reduce((a,v)=>a+part(o,v),0)/4;
const rank=p=>p>=100?'Master':p>=75?'Strong':p>=50?'Skilled':p>=25?'Student':p>0?'Novice':'New';
// What to do next: finish the steps from your own level up, then lower levels, then clean runs
const after=o=>{const vs=[0,1,2,3],m=me??0,ord=[...vs.slice(m),...vs.slice(0,m)];
  for(const v of ord){const t=todo(o,v);if(t)return{v,t,x:LEV[v].n+' '+STEP[t]}}
  const d=dues([o])[0];if(d)return{l:d[1],x:'Review '+d[1].n};
  const l=ord.flatMap(v=>lvl(o,v)).find(l=>(prog[l.id]?.clean||0)<GOAL);return l?{l,x:'Practise '+l.n}:{l:o.lines[0],x:'Review'}};
function mast(){$('mall').textContent=pct(OPS.reduce((t,o)=>t+mastery(o),0)/OPS.length)+'%';$('mallt').textContent='overall mastery';cards()}
function due(){const d=dues(),n=d.length,up=OPS.flatMap(o=>o.lines.filter(l=>known(l)&&!isDue(l)).map(l=>[o,l])).sort((a,b)=>dueAt(a[1])-dueAt(b[1]))[0];
  $('due').innerHTML=!n&&!up?'':`<h2>${n?n+(n===1?' line':' lines')+' due for review':'Nothing due for review today'}</h2><p>${n?'You mastered '+(n===1?'this line':'these lines')+' earlier. One clean run each keeps them fresh.':''}${up?` Next to come back: ${esc(up[1].n)} (${up[0].n}), ${when(up[1])}.`:''}</p>`+(n?`<div class="dl">${d.slice(0,6).map(([o,l])=>`<button data-d="${l.id}"><b>${esc(l.n)}</b><span>${o.n}, as ${o.side==='w'?'White':'Black'}</span></button>`).join('')}</div>${n>6?`<p>${n-6} more will show here as you clear these.</p>`:''}`:'')}
$('due').onclick=e=>{const b=e.target.closest('[data-d]'),d=b&&dues().find(x=>x[1].id===b.dataset.d);if(d)review(...d)};
addEventListener('visibilitychange',()=>{if(!document.hidden){due();cards()}});
function plan(){mast();due();const v=me??0,rs=recs(v),V=LEV[v];
  $('lev').innerHTML=me===null||openLv?`<h2>What is your Elo level?</h2><div class="lvs">${LEV.map((x,k)=>`<button data-l="${k}" style="--c:${x.c}">${icon(k)}<b>${x.n}</b><span>Elo ${x.e}</span><span>${x.f}</span></button>`).join('')}</div><form class="elo" id="eloF"><label for="elo">Or type your rating</label><input id="elo" type="number" min="0" max="3500" inputmode="numeric" placeholder="1000"><button aria-label="Set level">Set</button></form>`
    :`<div class="now"><span style="--c:#fff"><i class="chip" style="--b:${V.c}">${icon(v)}</i><span class="nm"><b>${V.n}</b>Elo ${V.e}</span></span>${rs[0]?`<button class="go" data-r="0">Next: ${rs[0].n}, ${STEP[todo(rs[0],v)]}</button>`:''}${dues().length?`<button data-rv="1">Review ${dues().length} due</button>`:''}<button data-ch="1">Change level</button></div>`;
  $('planh').textContent=me===null?'Good places to start':'Recommended for '+V.n;
  $('plans').textContent=(me===null?'Pick your Elo level above to get lessons that suit you.':'Your focus: '+V.f.toLowerCase()+'.')+(v<3&&fin(v)>=3?` You have finished ${fin(v)} openings here, so you could try ${LEV[v+1].n}.`:'')+(rs.length?'':' You have finished every opening at this level.');
  $('recs').innerHTML=rs.map((o,i)=>`<button data-r="${i}">${o.svg}<div><b>${o.n}</b><span>As ${o.side==='w'?'White':'Black'}, ${V.n} level</span><em>${what(o,v)}</em></div></button>`).join('');
  $('tot').innerHTML=LEV.map((x,k)=>`<div style="--c:${x.c}"><strong>${fin(k)} of ${OPS.length}</strong><span>${icon(k)}${x.n} openings finished</span><div class="bar"><i style="width:${fin(k)/OPS.length*100}%"></i></div></div>`).join('')}
const setMe=v=>{me=v;openLv=false;const o=recs(v)[0]||O;begin(o,v,todo(o,v)||'learn')};
$('lev').onclick=e=>{const l=e.target.closest('[data-l]');if(l)return setMe(+l.dataset.l);if(e.target.closest('[data-rv]')){const d=dues()[0];return d?review(...d):plan()}if(e.target.closest('[data-ch]')){openLv=true;return plan()}if(e.target.closest('[data-r]')){const o=recs(me)[0];begin(o,me,todo(o,me))}};
$('lev').addEventListener('submit',e=>{e.preventDefault();const n=parseInt($('elo').value,10);if(n>=0)setMe(n<800?0:n<1200?1:n<1800?2:3);else $('elo').focus()});
$('recs').onclick=e=>{const b=e.target.closest('[data-r]');if(b){const v=me??0,o=recs(v)[+b.dataset.r];begin(o,v,todo(o,v))}};
let dk='';for(let i=0;i<64;i++)if((i+(i>>3))%2)dk+=`M${i%8*45} ${(i>>3)*45}h45v45h-45z`;
const SHOW={'italian-game':5,'ruy-lopez':5,'scotch-game':5,'vienna-game':5,'kings-gambit':3,'london-system':7,'queens-gambit':3,catalan:7,'english-opening':1,'sicilian-defence':2,'french-defence':4,'caro-kann':4,scandinavian:4,'petrov-defence':4,'slav-defence':4,'nimzo-indian':6,'kings-indian':10,grunfeld:6,...SHOW2,...SHOW3,...SHOW4,...SHOW5,...SHOW6};
const mini=o=>{const b=o.lines[0].pos[SHOW[o.id]].b,f=o.side==='b';return`<svg class="mini" viewBox="0 0 360 360" aria-hidden="true"><path fill="#b5aac7" d="M0 0h360v360H0z"/><path fill="#613f9b" d="${dk}"/>${b.map((p,i)=>{const v=f?63-i:i;return p==='.'?'':`<use href="#${col(p)}${p.toLowerCase()}" x="${v%8*45}" y="${(v>>3)*45}" width="45" height="45"/>`}).join('')}</svg>`};
for(const o of OPS)o.svg=mini(o);
const plain=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g,'').replace(/defense/g,'defence').replace(/[^a-z0-9]+/g,' ').trim();
function cards(){root.querySelectorAll('[data-f]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===filt));
  const q=plain($('find').value).split(' ').filter(Boolean),hits=o=>{const t=plain(o.n),u=t+' '+plain(o.lines.map(l=>l.n).join(' '));return q.every(w=>u.includes(w))},named=o=>+q.every(w=>plain(o.n).includes(w));
  $('cards').innerHTML=OPS.filter(hits).sort((a,b)=>q.length?named(b)-named(a):0).filter(o=>filt==='all'||o.side===filt||(filt==='go'&&mastery(o)>0&&mastery(o)<.9999)).map(o=>{const p=pct(mastery(o));
    return`<div class="card ${o===O?'here':''} ${p&&p<100?'going':''}" style="--e:${LEV[Math.max(0,LEV.findIndex((x,v)=>part(o,v)<1))].c}"><button class="open" data-o="${o.id}">${o.svg}<b>${o.n}</b><div class="nmr"><span>${o.side==='w'?'White':'Black'}, ${rank(p)}${dues([o]).length?`, <span class="du">${dues([o]).length} due</span>`:''}</span><strong>${p}%</strong></div><div class="mb" role="img" aria-label="${LEV.map((x,v)=>x.n+' '+pct(part(o,v))+'%').join(', ')}">${LEV.map((x,v)=>`<i style="--c:${x.c};--w:${pct(part(o,v))}%"></i>`).join('')}</div></button><button class="nxt" data-x="${o.id}">${esc(after(o).x)}</button></div>`}).join('')||`<p class="none">${q.length?'No opening here matches that. Try a shorter word, or tap All.':'Nothing in progress yet. Start any lesson and it will show up here.'}</p>`}
$('find').oninput=cards;
// "Pick an opening for me": carry on with one already started, else the best fit for the player's level. Each press of Another one moves down the list.
const ASK=[['w','I play White'],['e','Black against e4'],['d','Black against d4']],FAV=['italian-game','caro-kann','queens-gambit-declined'];let ask='w',nth=0;
function choice(){const v=me??0,first=o=>o.lines[0].mv[0][0],all=OPS.filter(o=>ask==='w'?o.side==='w':o.side==='b'&&first(o)===ask+'4'),score=o=>(begun(o,v)&&todo(o,v)?-20:todo(o,v)?0:20)+Math.abs(FIT[o.lv]-Math.min(v,2))*2-FAV.includes(o.id);
  const a=all.map((o,i)=>[o,score(o)+i/100]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);return a[nth%a.length]}
function chosen(){const o=choice(),v=me??0,t=todo(o,v),l=o.lines[0].mv.slice(0,Math.max(4,Math.min(SHOW[o.id],8))).map((m,i)=>(i%2?'':i/2+1+'. ')+m[0]).join(' ');
  $('chosen').innerHTML=`<div class="fil" role="group" aria-label="What is it for?">${ASK.map(([k,n])=>`<button class="btn" data-ask="${k}" aria-pressed="${k===ask}">${n}</button>`).join('')}</div>
<div class="res">${o.svg}<div><h3>${esc(o.n)}</h3><p>${begun(o,v)&&t?'You have already started this one, so carry on with it.':!t?`You have finished its ${LEV[v].n} level. Play it to keep it fresh.`:{Beginner:'Good for beginners. ',Improver:'A step up from the beginner openings. ',Adventurous:'Sharp and tricky. ',Advanced:'Best for experienced players. '}[o.lv]+esc(o.about)}</p><p class="mv">${l}</p></div></div>
<div class="acts">${t?`<button class="btn main" data-do="learn">${what(o,v)}</button>`:''}<button class="btn${t?'':' main'}" data-do="play">Play it against the AI</button><button class="btn" data-do="next">Another one</button></div>`}
const ask_=on=>{$('chosen').hidden=!on;$('choose').setAttribute('aria-expanded',on);if(on)chosen()};
$('choose').onclick=()=>{const on=$('chosen').hidden;nth=0;ask_(on)};
$('chosen').onclick=e=>{const b=e.target.closest('button');if(!b)return;const {ask:a,do:d}=b.dataset;if(a||d==='next'){if(a){ask=a;nth=0}else nth++;chosen();$('chosen').querySelector(a?`[data-ask=${a}]`:'[data-do=next]').focus({preventScroll:true});return}
  const o=choice(),v=me??0;ask_(false);if(d==='learn')begin(o,v,todo(o,v));else hooks.play([],o.side,o.id)};
export const decide=c=>{view('library');nth=0;ask=c==='b'?'e':'w';ask_(true);$('chosen').scrollIntoView({block:'center'});$('chosen').focus({preventScroll:true})};
root.querySelector('.fil').onclick=e=>{const b=e.target.closest('[data-f]');if(b){filt=b.dataset.f;cards()}};
$('cards').onclick=e=>{const g=e.target.closest('[data-x]');if(g){const o=OPS.find(o=>o.id===g.dataset.x),n=after(o);
  if(n.t)return begin(o,n.v,n.t);side=o.side;pick(o,n.l.i,'drill');return view('study')}
  const b=e.target.closest('[data-o]');if(b){pick(OPS.find(o=>o.id===b.dataset.o));view('study')}};
export function start(d){let s=d&&d.o?d:null;if(!s)try{s=JSON.parse(localStorage.getItem('openings-last'))}catch{}
  const o=s&&OPS.find(o=>o.id===s.o);side=s?.side||(o||O).side;auto=s?.auto!==false;arrow=s?.arrow!==false;
  if(o){O=o;L=o.lines[s.l]||lvl(o,me??0)[0];mode=['learn','drill','free'].includes(s.mode)?s.mode:'learn';
    if((s.mode==='chal'||s.mode==='quiz')&&s.q?.list?.every(x=>o.lines[x.l]?.pos[x.p])){Q=s.q;mode=s.mode}flip=!!s.flip;miss=s.miss|0;helped=s.helped|0;
    if(mode==='free'){H={pos:[init()],m:[],s:[]};for(const t of s.h||[]){const m=fromSan(H.pos.at(-1),t);if(!m)break;H.pos.push(make(H.pos.at(-1),m));H.m.push(m);H.s.push(t)}}
    ply=Math.max(0,Math.min(s.ply|0,H?H.m.length:L.mv.length))}
  selects();about();draw();reply()}

/*SHARED WITH THE REST OF THE APP*/
// The section is split into sub-pages; this shows one of them from the top.
function view(v){root.querySelectorAll('[data-v]').forEach(x=>x.hidden=x.dataset.v!==v);
  root.querySelectorAll('[data-to]').forEach(b=>b.dataset.to===v?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));if(!host.hidden)scrollTo(0,0)}
view(me===null?'plan':'study');
root.querySelector('.top nav').onclick=e=>{const b=e.target.closest('[data-to]');if(b)view(b.dataset.to)};
$('playon').onclick=()=>hooks.play((H?H.m:L.m).slice(0,ply).map(uci),side,O.id);
const fenKey=f=>{const [b,t,c]=f.split(' ');return b.replace(/\//g,'').replace(/\d/g,n=>'.'.repeat(n))+t+(c==='-'?'':c)};
export const openings=OPS.map(o=>({id:o.id,name:o.n,side:o.side,main:o.lines[0].mv.map(m=>m[0]),intro:Math.max(2,SHOW[o.id])}));
export const known_moves=(f,id)=>[...(notes.get(fenKey(f))||[])].filter(([,a])=>!id||a.some(x=>x.o.id===id)).map(([san])=>san);
// The note for a book move played by the side that the opening belongs to.
export const bookMove=(f,san,by)=>{const a=notes.get(fenKey(f))?.get(san)?.filter(x=>x.o.side===by);return a?.length?{note:a[0].note,names:[...new Set(a.map(x=>x.o.n))]}:null};
// Which opening a game followed, and where it left the library.
export function theory(moves){
  let last=-1,hit=null;moves.forEach((m,i)=>{const a=notes.get(fenKey(m.before))?.get(m.san);if(a){last=i;hit=a}});
  if(!hit)return null;
  // When openings share a position, name the ones that begin the way this game did
  const same=hit.filter(x=>x.l.mv[0][0]===moves[0].san);if(same.length)hit=same;const os=[...new Set(hit.map(x=>x.o))],out=moves[last+1];
  return{name:os.length>3?'':os.map(o=>o.n).join(' or ')+(hit.length===1?', '+hit[0].l.n:''),id:os.length>3?null:os[0].id,left:out?last+1:-1,usual:out?known_moves(out.before):[]}}
export const study=id=>{const o=OPS.find(o=>o.id===id);if(o&&o!==O)pick(o);view('study')};
export const next=go=>{const v=me??0,o=recs(v)[0]||OPS[0],t=todo(o,v)||'learn';return go?begin(o,v,t):{name:o.n,what:todo(o,v)?what(o,v):'Practise it again'}};
export const reviewDue=()=>{const d=dues()[0];if(d)review(...d)};
export const stats=()=>({due:dues().length,mastery:pct(OPS.reduce((t,o)=>t+mastery(o),0)/OPS.length),top:OPS.map(o=>[o.n,pct(mastery(o))]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,6)});
export const snapshot=()=>snap();
export const progress=()=>JSON.stringify({prog,LV,walk,me});
// Keep only known lines and plain numbers, since this text can come from a paste.
function clean(text){
  let d;try{d=JSON.parse(text)}catch{return null}
  if(!d||typeof d!=='object'||(!d.prog&&!d.LV))return null;
  const n=(x,hi=1e6)=>Math.max(0,Math.min(hi,Math.round(+x)||0)),out={prog:{},LV:{},walk:{},me:[0,1,2,3].includes(d.me)?d.me:null};
  for(const o of OPS){
    for(const l of o.lines){for(const k of [l.id,l.id+'/x']){const x=d.prog?.[k];if(x){const y=out.prog[k]={runs:n(x.runs),clean:n(x.clean)};if(+x.at>0)y.at=+x.at;if(x.s!=null)y.s=Math.max(-1,Math.min(GAPS.length-1,Math.round(+x.s)||0))}}
      const w=d.walk?.[l.id];if(Array.isArray(w))out.walk[l.id]=w.filter(i=>Number.isInteger(i)&&i>=0&&i<l.mv.length)}
    for(let v=0;v<4;v++){const k=o.id+'/'+v,x=d.LV?.[k];if(!x)continue;const y=out.LV[k]={};
      if(x.seen){y.seen={};for(const l of lvl(o,v))if(x.seen[l.k])y.seen[l.k]=1}
      for(const f of['ch','qz'])if(x[f]!=null)y[f]=n(x[f],100)}}
  return out}
// Combine progress saved on another device with what is here, keeping the best of both.
export function merge(text){
  const d=clean(text);if(!d)return false;
  for(const [k,x] of Object.entries(d.prog||{})){const y=prog[k];if(!y||x.clean>y.clean||(x.clean===y.clean&&((x.at||0)>(y.at||0)||x.runs>y.runs)))prog[k]=x}
  for(const [k,x] of Object.entries(d.LV||{})){const y=LV[k]=LV[k]||{};if(x.seen)y.seen={...x.seen,...y.seen};for(const f of['ch','qz'])if(x[f]!=null)y[f]=Math.max(y[f]||0,x[f])}
  for(const [k,x] of Object.entries(d.walk||{}))walk[k]=[...new Set([...(walk[k]||[]),...x])];
  for(const o of OPS)for(const l of o.lines)if(rec(o,l.lv).seen?.[l.k])delete walk[l.id];
  if(me===null&&d.me>=0&&d.me<4)me=d.me;
  selects();levels();save();return true}
$('bring').onsubmit=e=>{e.preventDefault();const t=$('bringT').value.trim(),before=progress(),ok=t&&merge(t);
  $('bringM').textContent=!ok?'That is not progress from the trainer. Press Copy my progress there, then paste everything here.':before===progress()?'Nothing new to add. You already have all of it.':'Added. Your scores here are now '+pct(OPS.reduce((a,o)=>a+mastery(o),0)/OPS.length)+'% mastered overall. Where both had a score, the better one was kept.';if(ok)$('bringT').value=''};
