import{readdirSync,readFileSync,writeFileSync,mkdirSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const E1={e:'#VALUE!'},E2={e:'#DIV/0!'},E3={e:'#REF!'},E4={e:'#NAME?'},E5={e:'#N/A'},E6={e:'#NUM!'},E7={e:'#CIRC!'},z=v=>v?.e!==undefined,_=Math.floor;
const R=/^\s*([+-]?(\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const T=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
let q;
function k(s){let o=[],a=0;while(a<s.length){T.lastIndex=a;let m=T.exec(s);if(!m)break;a=T.lastIndex;o.push(m[1]?[0,+m[1]]:m[2]?[0,m[2].slice(1,-1).replace(/""/g,'"')]:m[3]?[1,m[3].replace(/\$/g,'')]:m[4]?[2,m[4].toUpperCase()]:[3,m[5]])}return o}
function P(s){let t=k(s),i=0;const o=v=>t[i]&&t[i][0]==3&&t[i][1]==v,x=v=>{if(!o(v))throw 0;i++},c=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const b=(n,a)=>()=>{let r=n();while(t[i]&&a.includes(t[i][1])){r=[5,t[i++][1],r,n()]}return r};
const f=()=>{let z=t[i++];if(!z)throw 0;if(z[0]==0)return[0,z[1]];if(z[0]==1){let A=c(z[1]);if(o(':')){i++;let B=c(t[i++][1]);return[2,Math.min(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[0],B[0]),Math.max(A[1],B[1])]}return[1,A[0],A[1]]}if(z[0]==2){if(o('(')){i++;let A=[];if(!o(')'))do{A.push(g())}while(o(',')&&i++);x(')');return[4,z[1],A]}let w=z[1];return w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[3,w];}if(z[1]=='('){let q=g();x(')');return q}throw 0};
const d=()=>{let q;if(o('-')||o('+')){q=t[i++][1];return[6,q,d()]}q=f();while(o('%')){i++;q=[7,q]}return q};
const w=b(d,'^'),m=b(w,'*/'),a=b(m,'+-'),n=b(a,'&'),g=b(n,'=<><=>=');
let y=g();if(t[i])throw 0;return y}
for(let id of readdirSync(I)){
let A=new Map(),W=[];
for(let l of readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!l)continue;let p=l.split('\t'),r=p[0],s=p[1],c=r.charCodeAt(0)-64,n=+r.slice(1),q=s[0]=='=',x=[c,n,q,q?P(s.slice(1)):null,q?undefined:s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s,r];A.set(n*32+c,x);if(q)W.push(x)}
const g=(n,o)=>{if(n[0]==1){let x=A.get(n[2]*32+n[1]);if(x&&x[2])o.add(x)}else if(n[0]==2){for(let x of W)if(x[0]>=n[1]&&x[0]<=n[3]&&x[1]>=n[2]&&x[1]<=n[4])o.add(x)}else if(n[0]==5){g(n[2],o);g(n[3],o)}else if(n[0]>5)g(n[8-n[0]],o);else if(n[0]==4)for(let a of n[2])g(a,o);return o};
const D2=y=>[...g(y[3],new Set())];
const G=new Set();
for(let x of W){let s=new Set(),a=D2(x);while(a.length){let y=a.pop();if(y==x){G.add(x);break}if(!s.has(y)){s.add(y);a.push(...D2(y))}}}
const r2=(a,l,h)=>a.length<l||a.length>h;
const F=x=>isFinite(x)?x:E6;
const N=v=>w(v)==0?v:v==null?0:z(v)?v:w(v)==2?(v?1:0):(q=R.exec(v))?q[3]?+q[1]/100:+q[1]:E1;
const X=v=>w(v)==1?v:v==null?'':z(v)?v:w(v)==2?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const B=v=>z(v)?v:v==null?false:w(v)==2?v:w(v)==0?v!=0:(q=v.toUpperCase())=='TRUE'?true:q=='FALSE'?false:E1;
const w=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const S=(a,b)=>{a??=(q=w(b))==0?0:q==1?'':false;b??=(q=w(a))==0?0:q==1?'':false;let x=w(a),y=w(b);if(x!=y)return x<y?-1:1;if(x==1)return(a=a.toLowerCase(),b=b.toLowerCase(),a<b?-1:a>b?1:0);return a<b?-1:a>b?1:0};
const V=(c,r)=>{let x=A.get(r*32+c);if(!x||!x[2])return x&&x[4];if(G.has(x))return E7;if(x[4]===undefined)x[4]=Y(x[3])??0;return x[4]};
const Q=n=>n[0]==2?n:n[0]==1?[2,n[1],n[2],n[1],n[2]]:null;
const J=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
const M=a=>{let o=[];for(let n of a){let q=Q(n);for(let v of q?J(q):[N(Y(n))]){if(z(v))return v;if(w(v)==0)o.push(v)}}return o};
const U=(v,l,t)=>{let f=-1;for(let i=0;i<l.length;i++){let x=l[i];if(x==null||v==null||z(x)||z(v)||w(x)!=w(v))continue;let o=S(x,v);if(t==0){if(!o)return i}else if(t==1?o<=0:o>=0)f=i;else break}return f};
const W2=v=>z(v)?v:Math.trunc(v);
const A2=(a,f)=>{let x=M(a);if(z(x))return x;return f(x)};
const Z={
SUM:a=>A2(a,x=>F(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>A2(a,x=>x.length?F(x.reduce((s,v)=>s+v,0)/x.length):E2),
MIN:a=>A2(a,x=>x.length?Math.min(...x):0),
MAX:a=>A2(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(let g of a){let q=Q(g);for(let v of q?J(q):[Y(g)]){if(w(v)==0||!q&&(v===true||v===false||w(v)==1&&!z(N(v))))n++}}return n},
IF:a=>{if(r2(a,2,3))return E1;let c=B(Y(a[0]));if(z(c))return c;return c?Y(a[1]):a.length==3?Y(a[2]):false},
VLOOKUP:a=>{if(r2(a,3,4))return E1;let v=Y(a[0]);if(z(v))return v;if(v==null)return E5;let q=Q(a[1]);if(!q)return E1;let c=W2(N(Y(a[2])));if(z(c))return c;let p=a.length==4?B(Y(a[3])):true;if(z(p))return p;if(c<1)return E1;if(c>q[3]-q[1]+1)return E3;let k=U(v,J([2,q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return E5;return V(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(r2(a,2,3))return E1;let q=Q(a[0]);if(!q)return E1;let r=W2(N(Y(a[1])));if(z(r))return r;let c=1;if(a.length==3){c=W2(N(Y(a[2])));if(z(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return E1;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E3;return V(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(r2(a,2,3))return E1;let v=Y(a[0]);if(z(v))return v;if(v==null)return E5;let q=Q(a[1]);if(!q)return E1;let t=1;if(a.length==3){t=W2(N(Y(a[2])));if(z(t))return t;t=Math.sign(t)}if(q[2]!=q[4]&&q[1]!=q[3])return E5;let k=U(v,J(q),t);return k<0?E5:k+1},
CONCAT:a=>{let s='';for(let g of a){let q=Q(g);for(let v of q?J(q):[Y(g)]){let t=X(v);if(z(t))return t;s+=t}}return s},
LEFT:a=>h(a,1),RIGHT:a=>h(a,0),
LEN:a=>{if(r2(a,1,1))return E1;let t=X(Y(a[0]));return z(t)?t:t.length},
DATE:a=>{if(r2(a,3,3))return E1;let p=a.map(g=>W2(N(Y(g))));for(let x of p)if(z(x))return x;if(p[0]<1900||p[0]>9999)return E6;let m=p[0]*12+p[1]-1,y=_(m/12),s=Date.UTC(y,m-y*12,1)/864e5+p[2]+25568;if(s<61||s>2958465)return E6;return s},
YEAR:a=>j(a,0),MONTH:a=>j(a,1),DAY:a=>j(a,2)};
function h(a,l){if(r2(a,1,2))return E1;let t=X(Y(a[0]));if(z(t))return t;let n=a.length==2?W2(N(Y(a[1]))):1;if(z(n))return n;if(n<0)return E1;return l?t.slice(0,n):n==0?'':t.slice(-n)}
function j(a,k){if(r2(a,1,1))return E1;let n=N(Y(a[0]));if(z(n))return n;n=_(n);if(n<61||n>2958465)return E6;let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const Y=n=>n[0]==0?n[1]:n[0]==1?V(n[1],n[2]):n[0]==2?E1:n[0]==3?E4:n[0]==4?(q=Z[n[1]])?q(n[2]):E4:n[0]==5?b(n[1],Y(n[2]),Y(n[3])):n[0]==6?n[1]=='+'?Y(n[2]):(q=N(Y(n[2])),z(q)?q:q==0?0:-q):(q=N(Y(n[1])),z(q)?q:q/100);
const b=(o,a,c)=>{if(o=='&'){let s=X(a);return z(s)?s:(q=X(c),z(q)?q:s+q)}if(!'+-*/^&'.includes(o)){if(z(a))return a;if(z(c))return c;let x=S(a,c);return{'=':x==0,'<>':x!=0,'<':x<0,'>':x>0,'<=':x<=0,'>=':x>=0}[o]}let x=N(a),y=N(c);if(z(x))return x;if(z(y))return y;let r={'+':x+y,'-':x-y,'*':x*y,'/':y==0?E2:F(x/y)}[o];if(r!=null)return r;if(x==0)return y==0?E6:y<0?E2:0;let p=Math.pow(x,y);return p!=p?E6:F(p)};
const f=v=>z(v)?v.e:w(v)==2?v?'TRUE':'FALSE':w(v)==1?JSON.stringify(v):v+'';
let d=O+'/'+id,o='';for(let x of W)o+=x[5]+'\t'+f(V(x[0],x[1]))+'\n';
mkdirSync(d,{recursive:true});writeFileSync(d+'/values.txt',o)}
