import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
const T=i=>{throw E[i]};
const Q=/\s*(?:([\d.]+)|("[^"]*")|(\$?[A-Z]\$?\d+)|([A-Za-z]\w*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/gy;
const H={TRUE:true,FALSE:false};
const W=v=>({number:0,string:1})[typeof v]??2;
let q,p;
const N=v=>v==null?0:W(v)==2?+v:W(v)?(q=v.trim(),p=/%$/.test(q)?(q=q.slice(0,-1),100):1,q&&+q==+q?+q/p:T(0)):v;
const X=v=>v==null?'':W(v)==2?v?'TRUE':'FALSE':W(v)?v:+v.toPrecision(15)+'';
const B=v=>v==null?false:W(v)==2?v:W(v)?H[v.toUpperCase()]??T(0):!!v;
const K=v=>[0,'',false][W(v)];
const S=(a,b)=>{a??=K(b);b??=K(a);return W(a)-W(b)||W(a)==1&&(a=a.toLowerCase(),b=b.toLowerCase(),0)||(a>b)-(a<b)};
const F=x=>x*0==0?x:T(5);
const L=['=<><>>=<=','&','+-','*/','^',''];
let A,D;
const c=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const Y=(o,a,b)=>{let x=a();if(o=='&')return X(x)+X(b());if(L[0].includes(o)){let s=S(x,b());return{'=':s==0,'<>':s!=0,'<':s<0,'>':s>0,'<=':s<=0,'>=':s>=0}[o]}x=N(x);let y=N(b());return o=='+'?F(x+y):o=='-'?F(x-y):o=='*'?F(x*y):o=='/'?y==0?T(1):F(x/y):x==0?y==0?T(5):y<0?T(1):0:F(Math.pow(x,y))};
const V=(c,r)=>{let x=A.get(r*32+c);return x&&(x[2]?x[9]?T(6):x[4]??=x[3]()??0:x[4])};
const VS=(c,r)=>{try{return V(c,r)}catch(e){return{e}}};
const R=(p,f,s)=>{let i=0;for(let r=p[1];r<=p[3];r++)for(let c=p[0];c<=p[2];c++)if(f((s?VS:V)(c,r),i++))return};
const P=s=>{let t=[...s.matchAll(Q)].map(m=>m[1]??m[2]??(m[3]?'@'+m[3].replaceAll('$',''):m[4]?.toLowerCase()??m[5])),i=0;D=new Set();
const o=v=>t[i]==v,x=v=>{if(!o(v))throw 0;i++};
const g=(l=0)=>{let r=l<5?g(l+1):d();while(L[l].includes(t[i])){let p=t[i++],q=r,R=g(l+1);r=()=>Y(p,q,R)}return r};
const f=()=>{let y=t[i++];if(!y)throw 0;
if(y==+y)return()=>+y;
if(y[0]=='"')return()=>y.slice(1,-1);
if(y[0]=='@'){let C=c(y.slice(1)),u=()=>V(...C);u.q=[...C,...C];
if(o(':')){i++;let J=c(t[i++].slice(1));u=()=>T(0);u.q=[Math.min(C[0],J[0]),Math.min(C[1],J[1]),Math.max(C[0],J[0]),Math.max(C[1],J[1])]}
for(let r=u.q[1];r<=u.q[3];r++)for(let b=u.q[0];b<=u.q[2];b++)D.add(r*32+b);return u}
if(y=='('){let w=g();x(')');return w}
if(o('(')){i++;let a=[];if(!o(')')){a.push(g());while(o(',')){i++;a.push(g())}}x(')');return()=>{let h=Z[y];return h?h(a):T(3)}}
return()=>H[y.toUpperCase()]??T(3)};
const d=()=>{if(o('+')||o('-')){let p=t[i++],a=d();return()=>p=='+'?a():-N(a())}let w=f();while(o('%')){i++;let a=w;w=()=>N(a())/100}return w};
let y=g();if(t[i])throw 0;return y};
const C=x=>x.reduce((a,b)=>a+b,0);
const M=m=>a=>A2(a,x=>x.length?Math[m](...x):0);
const A2=(a,f)=>{let o=[];for(let g of a){let p=g.q;if(p)R(p,v=>{if(v===+v)o.push(v)});else{let v=N(g());if(v===+v)o.push(v)}}return f(o)};
const U=(v,p,t)=>{let f=-1;R(p,(x,i)=>{if(x==null||x.e||W(x)!=W(v))return;let o=S(x,v);if(!t){if(!o){f=i;return 1}}else if(o*t>0)return 1;else f=i},1);return f};
const h=(a,l)=>{let t=X(a[0]()),n=a[1]?N(a[1]())|0:1;if(n<0)T(0);return l?t.slice(0,n):n?t.slice(-n):''};
const j=(a,k)=>{let n=N(a[0]())|0;if(n<61||n>2958465)T(5);let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const G2=a=>{let v=a[0]();if(v==null)T(4);let p=a[1].q;if(!p)T(0);return[v,p]};
const Z={
sum:a=>A2(a,x=>F(C(x))),
average:a=>A2(a,x=>x.length?F(C(x)/x.length):T(1)),
min:M('min'),max:M('max'),
count:a=>{let n=0;for(let g of a){let p=g.q;if(p)R(p,v=>{if(v===+v)n++},1);else try{let v=g();if(v!=null&&(v===+v||W(v)==2||(N(v),1)))n++}catch(e){}}return n},
if:a=>B(a[0]())?a[1]():a[2]?a[2]():false,
vlookup:a=>{let[v,p]=G2(a),c=N(a[2]())|0,t=a[3]?B(a[3]()):true;if(c<1)T(0);if(c>p[2]-p[0]+1)T(2);let k=U(v,[p[0],p[1],p[0],p[3]],t?1:0);return k<0?T(4):V(p[0]+c-1,p[1]+k)},
index:a=>{let p=a[0].q;if(!p)T(0);let r=N(a[1]())|0,c=1;if(a[2])c=N(a[2]())|0;else if(p[1]==p[3]&&p[2]>p[0])c=r,r=1;if(r<1||c<1)T(0);if(r>p[3]-p[1]+1||c>p[2]-p[0]+1)T(2);return V(p[0]+c-1,p[1]+r-1)},
match:a=>{let[v,p]=G2(a),t=a[2]?Math.sign(N(a[2]())):1;if(p[1]!=p[3]&&p[0]!=p[2])T(4);let k=U(v,p,t);return k<0?T(4):k+1},
concat:a=>{let s='';for(let g of a){let p=g.q;if(p)R(p,v=>{s+=X(v)});else s+=X(g())}return s},
left:a=>h(a,1),right:a=>h(a,0),
len:a=>X(a[0]()).length,
date:a=>{let p=a.map(g=>N(g())|0);if(p[0]<1900||p[0]>9999)T(5);let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s>=61&&s<=2958465?s:T(5)},
year:a=>j(a,0),month:a=>j(a,1),day:a=>j(a,2)};
for(let id of fs.readdirSync(I)){
A=new Map();let Fd=[];
for(let l of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').match(/[^\n]+/g)){let[r,s]=l.split('\t'),c=r.charCodeAt(0)-64,n=+r.slice(1),y=s[0]=='=';
let th=y?P(s.slice(1)):null,v=y?null:s[0]=="'"?s.slice(1):H[s]??(s&&+s==s?+s:s);
let x=[c,n,y,th,v,r,D,n*32+c];A.set(x[7],x);if(y)Fd.push(x)}
for(const x of Fd)x[8]=Fd.filter(z=>x[6].has(z[7]));
for(const x of Fd){let s=new Set(),a=[...x[8]];while(a.length){let y=a.pop();if(y==x){x[9]=1;break}else if(!s.has(y)){s.add(y);a.push(...y[8])}}}
let o='';for(let x of Fd){let v;try{v=V(x[0],x[1]);v=W(v)?W(v)==1?JSON.stringify(v):v?'TRUE':'FALSE':v+''}catch(e){v=e}o+=x[5]+'\t'+v+'\n'}
fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',o)}
