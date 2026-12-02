import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const Er=c=>({e:c}),isE=v=>v!==null&&typeof v=='object'&&'e'in v;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m,u,f;
const TOK=/\s*(?:(\d+(?:\.\d*)?|\.\d+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(src){const ts=[];let q;TOK.lastIndex=0;while(q=TOK.exec(src))ts.push(q);let i=0;const op=v=>ts[i]?.[5]===v;const bin=(nx,ops)=>()=>{let a=nx();while(ts[i]&&ops.includes(ts[i][5]))a=['b',ts[i++][5],a,nx()];return a;};const prim=()=>{const t=ts[i++];if(t[1]||t[2])return['l',t[1]?+t[1]:t[2].slice(1,-1).replaceAll('""','"')];if(t[3]){const[a,b]=t[3].replaceAll('$','').split(':');const p=at(a),r=b?at(b):p;return['g',[Math.min(p[0],r[0]),Math.min(p[1],r[1]),Math.max(p[0],r[0]),Math.max(p[1],r[1])],!b];}if(t[4]){const w=t[4].toUpperCase();if(!op('('))return['l',w==='TRUE'?true:w==='FALSE'?false:Er('#NAME?')];const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return['f',w,a];}const e=cmp();return i++,e;};const pct=()=>{let a=op('-')||op('+')?['n',ts[i++][5],pct()]:prim();while(op('%')){i++;a=['p',a];}return a;};let cmp=pct;for(const o of['^','*/','+-','&','=,<>,<,>,<=,>='.split(',')])cmp=bin(cmp,o);return cmp();}
const D=(y,mo,d)=>Date.UTC(y,mo-1,d)/864e5;
const EP=D(1899,12,30);
function wb(text){
const cells=new Map(),ord=[];
for(const line of text.split('\n')){
if(!line)continue;
const t=line.indexOf('\t'),ref=line.slice(0,t),s=line.slice(t+1),x={ref};
if(s[0]==='='){x.a=parse(s.slice(1));ord.push(x);}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+\.?\d*$/.test(s)?+s:s;
cells.set(+ref.slice(1)*32+ref.charCodeAt(0)-64,x);
}
const fs=[],fi=new Map();
for(const[k,x]of cells)if(x.a){fi.set(k,fs.length);fs.push(x);}
const w=(n,s)=>{if(n[0]==='g'){const q=n[1];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const j=fi.get(r*32+c);if(j!==undefined)s.add(j);}}else if(n[0]!=='l'){for(const a of n[0]==='b'?[n[2],n[3]]:n[0]==='f'?n[2]:n[0]==='n'?[n[2]]:[n[1]])w(a,s);}};
const ds=fs.map(f=>{const s=new Set();w(f.a,s);return s;});
fs.forEach((f,i)=>{const seen=[i],st=[...ds[i]];while(st.length){const j=st.pop();if(j===i){f.c=1;break;}if(seen.includes(j))continue;seen.push(j);st.push(...ds[j]);}});
const toN=v=>typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?+v:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:Er('#VALUE!');
const toT=v=>typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const toB=v=>typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!==0:(u=v.toUpperCase(),u==='TRUE'?!0:u==='FALSE'?!1:Er('#VALUE!'));
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const o2=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const y=rk(a),z=rk(b);if(y!==z)return y<z?-1:1;if(y===1)return(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0);return a<b?-1:a>b?1:0;};
const fin=x=>Number.isFinite(x)?x:Er('#NUM!');
const R=n=>n[0]==='g'?n[1]:null;
const W=a=>{const v=toN(ev(a));return isE(v)?v:Math.trunc(v);};
const get=(c,r)=>{const y=cells.get(r*32+c);return y?val(y):null;};
const val=y=>{if(y.a===undefined)return y.v;if(y.c)return Er('#CIRC!');if(y.v!==undefined)return y.v;const v=ev(y.a);return y.v=v===null?0:v;};
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o;};
const ns=a=>{const o=[];for(const n of a){const q=R(n);if(q){for(const v of cs(q)){if(isE(v))return v;if(typeof v=='number')o.push(v);}}else{const v=toN(ev(n));if(isE(v))return v;o.push(v);}}return o;};
const lk=(v,l,t)=>{let z=-1;for(let k=0;k<l.length;k++){const y=l[k];if(y===null||isE(y)||rk(y)!==rk(v))continue;const o=o2(y,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)z=k;else break;}return z;};
const sm=y=>y.reduce((s,z)=>s+z,0);
const ex=(a,h)=>{const y=ns(a);if(isE(y))return y;let z=y.length?y[0]:0;for(const n of y)if(h?n>z:n<z)z=n;return z;};
const sd=(a,l)=>{const t=toT(ev(a[0]));if(isE(t))return t;const n=a.length===2?W(a[1]):1;if(isE(n))return n;if(n<0)return Er('#VALUE!');return l?t.slice(0,n):n===0?'':t.slice(-n);};
const pt=(a,k)=>{let n=toN(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return Er('#NUM!');return+new Date((n+EP)*864e5).toISOString().slice(k?k-1?8:5:0,k?k-1?10:7:4);};
const F={
SUM:a=>{const y=ns(a);return isE(y)?y:fin(sm(y));},
AVERAGE:a=>{const y=ns(a);if(isE(y))return y;return y.length?fin(sm(y)/y.length):Er('#DIV/0!');},
MIN:a=>ex(a,0),
MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const y of a){const q=R(y);if(q){for(const v of cs(q))if(typeof v=='number')n++;}else{const v=ev(y);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&NT.test(v))n++;}}return n;},
IF:a=>{const c=toB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):!1;},
VLOOKUP:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return Er('#N/A');const q=R(a[1]);if(!q)return Er('#VALUE!');const c=W(a[2]);if(isE(c))return c;const p=a.length===4?toB(ev(a[3])):!0;if(isE(p))return p;if(c<1)return Er('#VALUE!');if(c>q[2]-q[0]+1)return Er('#REF!');const k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?Er('#N/A'):get(q[0]+c-1,q[1]+k);},
INDEX:a=>{const q=R(a[0]);if(!q)return Er('#VALUE!');let r=W(a[1]);if(isE(r))return r;let c=1;if(a.length===3){c=W(a[2]);if(isE(c))return c;}else if(q[1]===q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)return Er('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return Er('#REF!');return get(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return Er('#N/A');const q=R(a[1]);if(!q)return Er('#VALUE!');const t=a.length===3?W(a[2]):1;if(isE(t))return t;if(q[1]!==q[3]&&q[0]!==q[2])return Er('#N/A');const k=lk(v,cs(q),Math.sign(t));return k<0?Er('#N/A'):k+1;},
CONCAT:a=>{let s='';for(const y of a){const q=R(y);for(const v of q?cs(q):[ev(y)]){const t=toT(v);if(isE(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>{const t=toT(ev(a[0]));return isE(t)?t:t.length;},
DATE:a=>{const p=a.map(W);for(const v of p)if(isE(v))return v;const[y,mo,d]=p;if(y<1900||y>9999)return Er('#NUM!');const ms=y*12+(mo-1),yy=Math.floor(ms/12),s=D(yy,ms-yy*12+1,1)+(d-1)-EP;if(!(s>=61&&s<=2958465))return Er('#NUM!');return s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
function ev(n){if(!n)return Er('#VALUE!');const k=n[0];return k==='l'?n[1]:k==='g'?n[2]?get(n[1][0],n[1][1]):Er('#VALUE!'):k==='n'?n[1]==='+'?ev(n[2]):(m=toN(ev(n[2])),isE(m)?m:-m):k==='p'?(m=toN(ev(n[1])),isE(m)?m:m/100):k==='f'?(f=F[n[1]],f?f(n[2]):Er('#NAME?')):bn(n[1],ev(n[2]),ev(n[3]));}
function bn(op,a,b){if(op==='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t;}if('=<>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=o2(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}const y=toN(a);if(isE(y))return y;const z=toN(b);if(isE(z))return z;if(op==='/')return z===0?Er('#DIV/0!'):fin(y/z);if(op==='^'){if(y===0&&z===0)return Er('#NUM!');if(y===0&&z<0)return Er('#DIV/0!');const p=Math.pow(y,z);return p!==p?Er('#NUM!'):fin(p);}return fin({'+':y+z,'-':y-z,'*':y*z}[op]);}
const fmt=v=>v===null?'0':typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):isE(v)?v.e:''+v;
return ord.map(y=>y.ref+'\t'+fmt(val(y))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort()){
fs.mkdirSync(O+'/'+id,{recursive:!0});
fs.writeFileSync(O+'/'+id+'/values.txt',wb(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
