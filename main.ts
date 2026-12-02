import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const V='#VALUE!',D='#DIV/0!',U='#NUM!',A='#N/A',R='#REF!',W='#NAME?';
const E=c=>({e:c}),isE=v=>v&&v.e;
const T=/ *(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function ps(s){
 let i=0,m;const t=[];
 while(m=T.exec(s))t.push(m);
 const op=v=>t[i]?.[5]===v;
 const bn=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
 const pr=()=>{
  const x=t[i++];
  if(x[1]||x[2])return['l',x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];
  if(x[3]){const[p,q]=x[3].replaceAll('$','').split(':').map(y=>[y.charCodeAt(0)-64,+y.slice(1)]);return q?['g',Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])]:['r',p[0],p[1]]}
  if(x[4]){const w=x[4].toUpperCase();
   if(op('(')){i++;const a=[];if(!op(')'))do{a.push(cm())}while(op(',')&&i++);i++;return['f',w,a]}
   if(w==='TRUE'||w==='FALSE')return['l',w==='TRUE'];
   return['n',w]}
  const e=cm();i++;return e};
 const un=()=>{let a=op('-')||op('+')?['u',t[i++][5],un()]:pr();while(op('%')){i++;a=['p',a]}return a};
 const cm=bn(bn(bn(bn(bn(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
 return cm()}
function wb(t){
 const K={};
 for(const l of t.split('\n'))if(l){
  const[r,s]=l.split('\t'),c=r.charCodeAt(0)-64,w=+r.slice(1),o={c,r:w,d:r};
  if(s[0]==='=')o.f=ps(s.slice(1));
  else o.v=s[0]==="'"?s.slice(1):s==='TRUE'||s==='FALSE'?s==='TRUE':/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  K[w*32+c]=o}
 const fs=Object.values(K).filter(o=>o.f);
 const rf=n=>{const o=[],st=[n];while(st.length){const x=st.pop(),k=x[0];if(k==='r'){const c=K[x[2]*32+x[1]];if(c?.f)o.push(c)}else if(k==='g'){for(const y of fs)if(y.c>=x[1]&&y.c<=x[3]&&y.r>=x[2]&&y.r<=x[4])o.push(y)}else if(k==='b')st.push(x[2],x[3]);else if(k==='u'||k==='p')st.push(x[k==='p'?1:2]);else if(k==='f')for(const a of x[2])st.push(a)}return o};
 for(const f of fs)f.q=rf(f.f);
 const cc=new Set();
 for(const f of fs){const sn=new Set([f]),st=[f];while(st.length){const v=st.pop();for(const w of v.q){if(w===f){cc.add(f);st.length=0;break}if(!sn.has(w)){sn.add(w);st.push(w)}}}}
 const fn=x=>Number.isFinite(x)?x:E(U);
 const gt=(c,r)=>{const x=K[r*32+c];if(!x)return null;if(!x.f)return x.v;if(cc.has(x))return E('#CIRC!');if(x.v===undefined){try{x.v=ev(x.f)??0}catch(e){x.v=e}}return x.v};
 const NR=/^ *([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?) *(%)? *$/;
 const N=v=>{if(typeof v==='number')return v;if(v===null)return 0;if(isE(v))throw v;if(typeof v==='boolean')return+v;const m=NR.exec(v);if(!m)throw E(V);return m[2]?+m[1]/100:+m[1]};
 const S=v=>{if(typeof v==='string')return v;if(v===null)return'';if(isE(v))throw v;if(typeof v==='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))};
 const B=v=>{if(typeof v==='string'){const t={TRUE:true,FALSE:false}[v.toUpperCase()];if(t===undefined)throw E(V);return t}if(isE(v))throw v;return!!v};
 const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
 const z=v=>typeof v==='number'?0:typeof v==='string'?'':false;
 const od=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1)return a.toLowerCase()<b.toLowerCase()?-1:a.toLowerCase()>b.toLowerCase()?1:0;return a<b?-1:a>b?1:0};
 const rc=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null;
 const al=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gt(c,r));return o};
 const gs=(a,f)=>{const o=[];for(const n of a){const q=rc(n);if(q){for(const v of al(q)){if(isE(v))throw v;if(typeof v==='number')o.push(v)}}else o.push(N(ev(n)))}return f(o,o.reduce((s,v)=>s+v,0))};
 const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||typeof x!==typeof v)continue;const o=od(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
 const wn=a=>Math.trunc(N(ev(a)));
 function sd(a,l){const t=S(ev(a[0]));const n=a[1]?wn(a[1]):1;if(n<0)return E(V);return l?t.slice(0,n):n===0?'':t.slice(-n)}
 function pt(a,k){let n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)return E(U);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
 const vt=a=>{const v=ev(a[0]);if(isE(v))throw v;if(v===null)throw E(A);const q=rc(a[1]);if(!q)throw E(V);return[v,q]};
 const H={__proto__:null,
  SUM:[0,,a=>gs(a,(x,s)=>fn(s))],
  AVERAGE:[0,,a=>gs(a,(x,s)=>x.length?fn(s/x.length):E(D))],
  MIN:[0,,a=>gs(a,x=>x.length?Math.min(...x):0)],
  MAX:[0,,a=>gs(a,x=>x.length?Math.max(...x):0)],
  COUNT:[0,,a=>{let n=0;for(const x of a){const q=rc(x);if(!q)try{const v=ev(x);if(v!==null)N(v),n++}catch(e){}else for(const v of al(q))if(typeof v==='number')n++}return n}],
  IF:[2,3,a=>{const c=B(ev(a[0]));return c?ev(a[1]):a[2]?ev(a[2]):false}],
  VLOOKUP:[3,4,a=>{const[v,q]=vt(a);const c=wn(a[2]);const p=a[3]?B(ev(a[3])):true;if(c<1||c>q[3]-q[1]+1)return E(c<1?V:R);const k=lk(v,al(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return E(A);return gt(q[1]+c-1,q[2]+k)}],
  INDEX:[2,3,a=>{const q=rc(a[0]);if(!q)return E(V);let r=wn(a[1]);let c=1;if(a[2])c=wn(a[2]);else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1||r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E(r<1||c<1?V:R);return gt(q[1]+c-1,q[2]+r-1)}],
  MATCH:[2,3,a=>{const[v,q]=vt(a);let t=1;if(a[2])t=Math.sign(wn(a[2]));if(q[2]!==q[4]&&q[1]!==q[3])return E(A);const k=lk(v,al(q),t);return k<0?E(A):k+1}],
  CONCAT:[0,,a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?al(q):[ev(n)])s+=S(v)}return s}],
  LEFT:[1,2,a=>sd(a,true)],
  RIGHT:[1,2,a=>sd(a,false)],
  LEN:[1,1,a=>S(ev(a[0])).length],
  DATE:[3,3,a=>{const[y,m,d]=a.map(wn);if(y<1900||y>9999)return E(U);const s=Date.UTC(y,m-1,d)/864e5+25569;return s<61||s>2958465?E(U):s}],
  YEAR:[1,1,a=>pt(a,0)],
  MONTH:[1,1,a=>pt(a,1)],
  DAY:[1,1,a=>pt(a,2)]};
 function bn(op,a,b){
  if(op==='&')return S(a)+S(b);
  if('<>='.includes(op[0])){if(isE(a))throw a;if(isE(b))throw b;const o=od(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
  const x=N(a),y=N(b);
  if(op==='/')return y===0?E(D):fn(x/y);
  if(op==='^'){if(x===0)return y===0?E(U):y<0?E(D):0;const p=Math.pow(x,y);return Number.isNaN(p)?E(U):fn(p)}
  return fn({'+':x+y,'-':x-y,'*':x*y}[op])}
 function ev(n){
  switch(n[0]){
   case'l':return n[1];
   case'r':return gt(n[1],n[2]);
   case'g':return E(V);
   case'n':return E(W);
   case'u':{const v=ev(n[2]);return n[1]==='+'?v:-N(v)||0}
   case'p':return N(ev(n[1]))/100;
   case'f':{const h=H[n[1]],a=n[2];return!h?E(W):a.length<h[0]||a.length>h[1]?E(V):h[2](a)}
   default:{const a=ev(n[2]);let b;try{b=ev(n[3])}catch(e){b=e}return bn(n[1],a,b)}}}
 const fm=v=>isE(v)?v.e:typeof v==='boolean'?S(v):typeof v==='string'?JSON.stringify(v):''+(v??0);
 return fs.map(f=>f.d+'\t'+fm(gt(f.c,f.r))+'\n').join('');
}
for(const id of fs.readdirSync(I)){const d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
