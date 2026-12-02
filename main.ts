import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
const Q=/\s*(?:([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+)|([A-Za-z]\w*)|([<>=]+|[-+*/^&%(),:]))/gy;
const L=['=<><>>=<=','&','+-','*/','^',''];
let A,G,D=new Set(),q,p;
const k=s=>[...s.matchAll(Q)].map(m=>m[1]??m[2]??(m[3]?'@'+m[3].replaceAll('$',''):m[4]?.toUpperCase()??m[5]));
const P=s=>{let t=k(s),i=0;D=new Set();
const o=v=>t[i]==v,x=v=>{if(!o(v))throw 0;i++},c=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const g=(l=0)=>{let r=l<5?g(l+1):d();while(L[l].includes(t[i])){let p=t[i++],q=r,R=g(l+1);r=()=>Y(p,q,R)}return r};
const f=()=>{let y=t[i++];if(!y)throw 0;
if(y==+y)return()=>+y;
if(y[0]=='"')return()=>y.slice(1,-1);
if(y[0]=='@'){let C=c(y.slice(1));D.add(C[1]*32+C[0]);
if(o(':')){i++;let E=c(t[i++].slice(1));let u=()=>T(0);u.q=[Math.min(C[0],E[0]),Math.min(C[1],E[1]),Math.max(C[0],E[0]),Math.max(C[1],E[1])];for(let a=u.q[1];a<=u.q[3];a++)for(let b=u.q[0];b<=u.q[2];b++)D.add(a*32+b);return u}
let u=()=>V(...C);u.q=[...C,...C];return u}
if(y=='('){let w=g();x(')');return w}
if(o('(')){i++;let L=[];if(!o(')'))do{L.push(g())}while(o(',')&&i++);x(')');return()=>{let H=Z[y];return!H?T(3):H[0]&&(L.length<(H[0]/10|0)||L.length>H[0]%10)?T(0):H[1](L)}}
return()=>H[y]??T(3)};
const d=()=>{if(o('+')||o('-')){let p=t[i++],a=d();return()=>p=='+'?a():-N(a())||0}let w=f();while(o('%')){i++;let a=w;w=()=>N(a())/100}return w};
let y=g();if(t[i])throw 0;return y};
const F=x=>x*0==0?x:T(5),H={TRUE:true,FALSE:false},T=i=>{throw E[i]},W=v=>({number:0,string:1})[typeof v]??2,N=v=>v==null?0:W(v)==2?+v:W(v)?(q=v.trim(),p=/%$/.test(q)?(q=q.slice(0,-1),100):1,q&&+q==+q?+q/p:T(0)):v,X=v=>v==null?'':W(v)==2?v?'TRUE':'FALSE':W(v)?v:+v.toPrecision(15)+'',B=v=>v==null?false:W(v)==2?v:W(v)?H[v.toUpperCase()]??T(0):!!v,K=v=>[0,'',false][W(v)],S=(a,b)=>{a??=K(b);b??=K(a);return W(a)-W(b)||W(a)==1&&(a=a.toLowerCase(),b=b.toLowerCase(),0)||(a>b)-(a<b)},Y=(o,a,c)=>{let x=a();if(o=='&')return X(x)+X(c());if(L[0].includes(o)){let s=S(x,c());return{'=':s==0,'<>':s!=0,'<':s<0,'>':s>0,'<=':s<=0,'>=':s>=0}[o]}x=N(x);let y=N(c());return o=='+'?F(x+y):o=='-'?F(x-y):o=='*'?F(x*y):o=='/'?y==0?T(1):F(x/y):x==0?y==0?T(5):y<0?T(1):0:F(Math.pow(x,y))},V=(c,r)=>{let x=A.get(r*32+c);return x&&(x[2]?G.has(x)?T(6):x[4]??=x[3]()??0:x[4])},VS=(c,r)=>{try{return V(c,r)}catch(e){return{e}}},J=(p,s)=>{let o=[];for(let r=p[1];r<=p[3];r++)for(let c=p[0];c<=p[2];c++)o.push((s?VS:V)(c,r));return o},U=(v,p,t)=>{let l=J(p,1),f=-1;for(let i in l){let x=l[i];if(x==null||x.e||W(x)!=W(v))continue;let o=S(x,v);if(!t){if(!o)return+i}else if(o*t>0)break;else f=+i}return f},W2=v=>N(v)|0,A2=(a,f)=>{let o=[];for(let n of a){let p=n.q;for(let v of p?J(p):[N(n())])W(v)||o.push(v)}return f(o)},C=x=>x.reduce((a,b)=>a+b,0),h=(a,l)=>{let t=X(a[0]()),n=a[1]?W2(a[1]()):1;if(n<0)T(0);return l?t.slice(0,n):n?t.slice(-n):''},j=(a,k)=>{let n=N(a[0]())|0;if(n<61||n>2958465)T(5);let d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},M=m=>[0,a=>A2(a,x=>x.length?Math[m](...x):0)],Z={
SUM:[0,a=>A2(a,x=>F(C(x)))],
AVERAGE:[0,a=>A2(a,x=>x.length?F(C(x)/x.length):T(1))],
MIN:M('min'),
MAX:M('max'),
COUNT:[0,a=>{let n=0;for(let g of a){let p=g.q;if(p)for(let v of J(p,1))v===+v&&n++;else try{let v=g();if(v===+v||v!=null&&W(v)==2||W(v)==1&&(N(v),1))n++}catch(e){}}return n}],
IF:[23,a=>B(a[0]())?a[1]():a[2]?a[2]():false],
VLOOKUP:[34,a=>{let v=a[0]();if(v==null)T(4);let p=a[1].q;if(!p)T(0);let c=W2(a[2]()),t=a[3]?B(a[3]()):true;if(c<1)T(0);if(c>p[2]-p[0]+1)T(2);let k=U(v,[p[0],p[1],p[0],p[3]],t?1:0);return k<0?T(4):V(p[0]+c-1,p[1]+k)}],
INDEX:[23,a=>{let p=a[0].q;if(!p)T(0);let r=W2(a[1]()),c=1;if(a[2])c=W2(a[2]());else if(p[1]==p[3]&&p[2]>p[0])c=r,r=1;if(r<1||c<1)T(0);if(r>p[3]-p[1]+1||c>p[2]-p[0]+1)T(2);return V(p[0]+c-1,p[1]+r-1)}],
MATCH:[23,a=>{let v=a[0]();if(v==null)T(4);let p=a[1].q;if(!p)T(0);let t=a[2]?Math.sign(N(a[2]())):1;if(p[1]!=p[3]&&p[0]!=p[2])T(4);let k=U(v,p,t);return k<0?T(4):k+1}],
CONCAT:[0,a=>{let s='';for(let g of a){let p=g.q;for(let v of p?J(p):[g()])s+=X(v)}return s}],
LEFT:[12,a=>h(a,1)],RIGHT:[12,a=>h(a,0)],
LEN:[11,a=>X(a[0]()).length],
DATE:[33,a=>{let p=a.map(g=>W2(g()));if(p[0]<1900||p[0]>9999)T(5);let s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?T(5):s}],
YEAR:[11,a=>j(a,0)],MONTH:[11,a=>j(a,1)],DAY:[11,a=>j(a,2)]},f=v=>W(v)?W(v)==1?'"'+v+'"':v?'TRUE':'FALSE':v+'';
for(let id of fs.readdirSync(I)){
A=new Map();let W=[];
for(let l of fs.readFileSync(`${I}/${id}/workbook.txt`,'utf8').match(/[^\n]+/g)){let[r,s]=l.split('\t'),c=r.charCodeAt(0)-64,n=+r.slice(1),y=s[0]=='=',t=y?P(s.slice(1)):null,v=y?null:s[0]=="'"?s.slice(1):H[s]??(s&&+s==s?+s:s),x=[c,n,y,t,v,r,D,n*32+c];A.set(x[7],x);if(y)W.push(x)}
G=new Set();
const dp=x=>W.filter(y=>x[6].has(y[7]));
for(let x of W){let s=new Set(),a=dp(x);while(a.length){let y=a.pop();if(y==x)G.add(x);else if(!s.has(y)){s.add(y);a.push(...dp(y))}}}
let d=O+'/'+id,o='';for(let x of W){let v;try{v=f(V(x[0],x[1]))}catch(e){v=e}o+=x[5]+'\t'+v+'\n'}fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',o)}
