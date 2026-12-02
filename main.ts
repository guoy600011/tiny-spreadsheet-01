import*as fs from'fs';
const{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:P}=process.env;
let C,Y,M;
const e=c=>{throw{e:c}},E=v=>v&&typeof v==='object',RR=/^\$?([A-Z])\$?(\d+)$/,NE=['e','#NAME?'];
function Z(s){return[...s.matchAll(/(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|([A-Za-z$][A-Za-z0-9$]*)|(<=|>=|<>|[^\s])/g)].map(m=>m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?['w',m[3]]:['o',m[4]])}
function R(s){const T=Z(s);let p=0;const k=()=>T[p],n=()=>T[p++];
const P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function q(){const t=n();if(!t)return NE;if(t[0]==='n'||t[0]==='s')return t;if(t[0]==='o'&&(t[1]==='-'||t[1]==='+'))return t[1]==='-'?['u','-',q()]:q();if(t[0]==='o'&&t[1]==='('){const x=e(1);n();return x}if(t[0]==='w'){const W=t[1].toUpperCase();if(k()?.[1]==='('){n();const a=[];if(k()?.[1]!==')')for(;;){a.push(e(1));if(k()?.[1]!==',')break;n()}n();return['f',W,a]}if(W==='TRUE'||W==='FALSE')return['b',W==='TRUE'];const m=RR.exec(t[1]);if(m){const u=m[1].charCodeAt()-64,r=+m[2];if(k()?.[1]===':'){n();const t2=n(),m2=t2?.[0]==='w'?RR.exec(t2[1]):0;if(!m2)return NE;const v=m2[1].charCodeAt()-64,w=+m2[2];return['g',r<w?r:w,u<v?u:v,r<w?w:r,u<v?v:u]}return['r',r*32+u]}return NE}return NE}
function e(m){let l=q(),r;for(;k()?.[1]==='%';n())l=['u','%',l];for(;;){const t=k();if(!t||!(r=P[t[1]])||r<m)break;n();l=['o',t[1],l,e(r+1)]}return l}
return e(1)}
const U=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%)?\s*$/;
function X(v){if(typeof v!=='string')return typeof v==='number'?v:v==null?0:v?1:0;const m=U.exec(v);if(!m)return e('#VALUE!');return+m[1]/(m[2]?100:1)}
function T(v){return typeof v==='string'?v:v==null?'':typeof v==='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+''}
function B(v){if(typeof v!=='string')return typeof v==='boolean'?v:v==null?false:v!==0;v=v.toUpperCase();return{TRUE:true,FALSE:false}[v]??e('#VALUE!')}
function G(k){const x=C.get(k);if(!x?.f)return x?.v??null;if(Y.has(k))e('#CIRC!');let v=M.get(k);if(v===undefined){v=V(x.a);M.set(k,v)}return v}
function S(n){let r,c;return n[0]==='g'?n.slice(1):n[0]==='r'?[r=n[1]/32|0,c=n[1]%32,r,c]:null}
function F2(n){if(n[0]!=='g')return n[0]==='r'?[Tc(G,n[1])]:null;const R=S(n),o=[];for(let r=R[0],c;r<=R[2];r++)for(c=R[1];c<=R[3];c++)o.push(Tc(G,r*32+c));return o}
function K(a,b){const q=v=>typeof v==='number'?[0,0]:typeof v==='string'?[1,'']:[2,false];a=a??q(b)[1];b=b??q(a)[1];const x=q(a),y=q(b);if(x[0]!==y[0])return x[0]-y[0];if(typeof a==='number')return a-b;if(typeof a==='string')return(a=a.toLowerCase(),b=b.toLowerCase(),(a>b)-(a<b));return a===b?0:a?1:-1}
function L(v,l,t){let f=-1;for(let i=0;i<l.length;i++){const c=l[i];if(E(c)||typeof c!==typeof v)continue;const d=K(v,c);if(!t){if(!d)return i}else{if(t>0?d<0:d>0)break;f=i}}return f}
function V(n){switch(n[0]){case'n':case's':case'b':return n[1];case'e':return e(n[1]);case'g':return e('#VALUE!');case'r':return G(n[1]);case'u':{const x=X(V(n[2]));return n[1]==='-'?-x:x/100}case'o':return O(n[1],V(n[2]),()=>V(n[3]));case'f':return f[n[1]]?f[n[1]](n[2]):e('#NAME?')}return e('#VALUE!')}
function O(o,l,R){if(o==='&')return T(l)+T(R());if('<=>'.includes(o[0])){const c=K(l,R());return{'=':c===0,'<>':c!==0,'<':c<0,'>':c>0,'<=':c<=0,'>=':c>=0}[o]}const x=X(l),y=X(R());let v;if(o==='/'){if(!y)return e('#DIV/0!');v=x/y}else if(o==='^'){v=Math.pow(x,y);if(Number.isNaN(v)||x===0&&y<=0)return e(x===0&&y<0?'#DIV/0!':'#NUM!')}else v=o==='+'?x+y:o==='-'?x-y:x*y;if(!Number.isFinite(v))return e('#NUM!');return v}
function N(x){return Math.trunc(X(V(x)))}
function A(a,m){let t=0,c=0,r;for(const n of a){const cs=F2(n);for(const v of cs||[V(n)]){if(E(v))throw v;const x=cs?typeof v==='number'?v:null:X(v);if(x===null)continue;t+=x;c++;r=r===undefined?x:m===2?(r<x?r:x):(r>x?r:x);if(!Number.isFinite(t))return e('#NUM!')}}return m===0?t:m===1?c?t/c:e('#DIV/0!'):c?r:0}
function u(a,s){if(R2(a,1,2))return e('#VALUE!');const x=T(V(a[0])),n=a[1]?N(a[1]):1;return n<0?e('#VALUE!'):s===0?x.slice(0,n):n===0?'':x.slice(-n)}
function d(a,w){if(R2(a,1,1))return e('#VALUE!');const n=N(a[0]);if(n<61|n>2958465)return e('#NUM!');return+new Date((n-25569)*864e5).toISOString().slice(0,10).split('-')[w]}
function h(a,m){if(a.length<3-m|a.length>4-m)return e('#VALUE!');const v=V(a[0]);if(v==null)return e('#N/A');const R=S(a[1]);if(!R)return e('#VALUE!');let y=1,c;if(m&&a.length===3)y=Math.sign(N(a[2]));else if(!m){c=N(a[2]);let p=true;if(a.length===4)p=B(V(a[3]));if(c<1)return e('#VALUE!');if(c>R[3]-R[1]+1)return e('#REF!');y=p?1:0}if(m&&R[2]>R[0]&&R[3]>R[1])return e('#N/A');const q=L(v,F2(['g',...R.slice(0,3),m?R[3]:R[1]]),y);if(q<0)return e('#N/A');return m?q+1:G((R[0]+q)*32+R[1]+c-1)}
const R2=(a,n,m)=>a.length<n||a.length>m,Tc=(f,x)=>{try{return f(x)}catch(e){return e}};
const f={SUM:a=>A(a,0),AVERAGE:a=>A(a,1),MIN:a=>A(a,2),MAX:a=>A(a,3),
COUNT(a){let n=0;for(const x of a){const cs=F2(x);for(const v of cs||[Tc(V,x)]){if(typeof v==='number'||!cs&&(typeof v==='boolean'||U.test(v)))n++}}return n},
IF(a){if(R2(a,2,3))return e('#VALUE!');return B(V(a[0]))?V(a[1]):a.length===3?V(a[2]):false},
VLOOKUP:a=>h(a,0),
INDEX(a){if(R2(a,2,3))return e('#VALUE!');const R=S(a[0]);if(!R)return e('#VALUE!');const r0=N(a[1]);let r=r0,c=1;if(a.length===3)c=N(a[2]);else if(R[2]===R[0]&&R[3]>R[1]){r=1;c=r0}if(r<1|c<1)return e('#VALUE!');if(r>R[2]-R[0]+1||c>R[3]-R[1]+1)return e('#REF!');return G((R[0]+r-1)*32+R[1]+c-1)},
MATCH:a=>h(a,1),
CONCAT(a){let s='';for(const x of a)for(const v of F2(x)||[V(x)]){if(E(v))throw v;s+=T(v)}return s},
LEFT:a=>u(a,0),RIGHT:a=>u(a,1),
LEN(a){if(R2(a,1,1))return e('#VALUE!');return T(V(a[0])).length},
DATE(a){if(R2(a,3,3))return e('#VALUE!');const[y,m,p]=a.map(N);if(y<1900|y>9999)return e('#NUM!');const s=Date.UTC(y,m-1,p)/864e5+25569;return s>=61&&s<=2958465?s:e('#NUM!')},
YEAR:a=>d(a,0),MONTH:a=>d(a,1),DAY:a=>d(a,2)};
function W(v){return E(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':typeof v==='string'?JSON.stringify(v):v==null?'0':''+(v||0)}
function Q(t){C=new Map();const o=[];for(const l of t.split('\n')){if(!l)continue;const[r,x]=l.split('\t'),k=+r.slice(1)*32+r.charCodeAt(0)-64;const z=x[0]==='='?{f:1,a:R(x.slice(1))}:x[0]==="'"?{v:x.slice(1)}:x==='TRUE'||x==='FALSE'?{v:x==='TRUE'}:/^-?\d+(\.\d+)?$/.test(x)?{v:+x}:{v:x};C.set(k,z);z.f&&o.push([r,k,z])}const s=new Map();for(const[,k,zz]of o){const g=new Set(),j=JSON.stringify(zz.a);for(const m of j.matchAll(/"r",(\d+)/g))if(C.get(+m[1])?.f)g.add(+m[1]);for(const m of j.matchAll(/"g",(\d+),(\d+),(\d+),(\d+)/g))for(let r=+m[1];r<=+m[3];r++)for(let c=+m[2];c<=+m[4];c++)if(C.get(r*32+c)?.f)g.add(r*32+c);s.set(k,g)}Y=new Set();for(const[,k]of o){const q=new Set(),t=[...s.get(k)];for(;t.length;){const j=t.pop();if(j===k){Y.add(k);break}if(!q.has(j))q.add(j),t.push(...s.get(j))}}M=new Map();return o.map(([r,k])=>r+'\t'+W(Tc(G,k))+'\n').join('')}
for(const i of fs.readdirSync(I)){fs.mkdirSync(P+'/'+i,{recursive:true});fs.writeFileSync(P+'/'+i+'/values.txt',Q(fs.readFileSync(I+'/'+i+'/workbook.txt','utf8')))}
