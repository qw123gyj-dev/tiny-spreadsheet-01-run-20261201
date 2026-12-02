import*as F from'node:fs';
const{MAKEFUN_INPUT_DIR:u='/input',MAKEFUN_OUTPUT_DIR:v='/output'}=process.env;
const V0=
'#VALUE!',D0='#DIV/0!',R0='#REF!',N0='#NAME?',A0='#N/A',U0='#NUM!',C0='#CIRC!';
const K=v=>v?.[0]=='#';
const R=
/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const fin=
v=>isFinite(v)?v:U0;
let
G,RF;
const N=
v=>{
if(v===+v||v===null)return v||0;
if(K(v))return v;
if(v===!0||v===!1)return v?1:0;
const m=
R.exec(v);
return m?m[2]=='%'?+m[1]/100:+m[1]:V0;
};
const T=
v=>{
if(K(v))return v;
if(v===v+'')return v;
if(v!==+v)return v===null?'':v?'TRUE':'FALSE';
return +v.toPrecision(15)+'';
};
const B=
v=>{
if(v===!0||v===!1||K(v))return v;
if(v===null)return false;
if(v===+v)return v!==0;
return/^true$/i.test(v)?true:/^false$/i.test(v)?false:V0;
};
const rk=v=>v===+v?0:v==null||typeof v=='boolean'?2:1;
const ord=(a,b)=>{const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const z=(v,w)=>v===null?(w===+w?0:w===w+''?'':false):v;
function bo(o,a,b){if(o=='&')return th(T(a))+th(T(b));if('<=>'.includes(o[0])){th(a);th(b);a=z(a,b);b=z(b,a);const r=ord(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o];}const x=th(N(a));const y=th(N(b));if('+-*'.includes(o))return fin(o=='+'?x+y:o=='-'?x-y:x*y);if(o=='/')return y==0?D0:fin(x/y);if(x==0)return y==0?U0:y<0?D0:0;const p=x**y;return p!=p?U0:fin(p);}
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const at=
s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){const t=[...s.matchAll(TK)];let i=0;const op=v=>t[i]?.[5]==v;const LV={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};const ex=m=>{let a;if(op('-')||op('+')){const o=t[i++][5];a=ex(6);if(o!='+'){const x=N(a[0]);a=[K(x)?x:-x];}}else{a=pr();while(op('%')){i++;const x=N(a[0]);a=[K(x)?x:x/100];}}while(t[i]?.[5]&&LV[t[i][5]]>=m){const o=t[i++][5];const b=ex(LV[o]+1);a=[bo(o,a[0],b[0])];}return a;};const pr=()=>{const x=t[i++];if(x[1]||x[2])return[x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];if(x[3]){const p=x[3].replaceAll('$','').split(':').map(at);const q=p.length==1?[...p[0],...p[0]]:[0,1].map(j=>Math.min(p[0][j],p[1][j])).concat([0,1].map(j=>Math.max(p[0][j],p[1][j])));RF.push(q);return[!G?0:p.length==1?G(q[0],q[1]):V0,q];}if(x[4]){const w=x[4].toUpperCase();if(op('(')){i++;const a=[];if(!op(')')){a.push(ex(1));while(op(',')){i++;a.push(ex(1));}}i++;if(!G)return[0];return[FN[w]?FN[w](a):N0];}if(w=='TRUE'||w=='FALSE')return[w=='TRUE'];return[N0];}const e=ex(1);return i++,e;};return ex(1);}
const wh=v=>K(v)?v:Math.trunc(v);
const th=v=>{if(G&&K(v))throw v;return v;};
const qi=(a,i)=>wh(N(a[i][0]));
const al=(q,e=q[2])=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=e;c++)o.push(G(c,r));return o;};
const it=(a,f)=>{
for(const n of
a){
const q=n[1];
if(q!=null)for(const v of
al(q))f(v,0);
else
f(n[0],1);
}
};
const ns=a=>{
const o=[];
it(a,(v,w)=>{
const x=w?N(v):v;
th(x);
if(x===+x)o.push(x);
});
return o;
};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||K(x)||rk(x)!==rk(v))continue;const o=ord(x,v);if(t==0?o==0:t==1?o<=0:o>=0){if(t==0)return k;f=k;}else if(t)break;}return f;};
const ar=(a,l,h,f)=>a.length<l||a.length>h?V0:f(a);
function
sd(a,l){
return ar(a,1,2,a=>{
const t=th(T(a[0][0]));
const n=th(a.length==2?qi(a,1):1);
if(n<0)return V0;
return l?t.slice(0,n):n==0?'':t.slice(-n);
});
}
function
pt(a,k){
return ar(a,1,1,a=>{
let
n=Math.floor(th(N(a[0][0])));
if(n<61||n>2958465)return U0;
return new Date((n-25569)*864e5).toISOString().slice(0,10).split('-').map(Number)[k];
});
}
const ex=(a,h)=>{
const x=ns(a);
return x.length?Math[h?'max':'min'](...x):0;
};
const FN={
SUM:a=>fin(ns(a).reduce((s,v)=>s+v,0)),
AVERAGE:a=>{
const x=ns(a);
return x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):D0;
},
MIN:a=>ex(a,0),
MAX:a=>ex(a,1),
COUNT:a=>{let n=0;it(a,(v,w)=>{if(v===+v)n++;else if(w&&(v===!0||v===!1||v===v+''&&!K(N(v))))n++;});return n;},
IF:a=>ar(a,2,3,a=>th(B(a[0][0]))?a[1][0]:a.length==3?a[2][0]:false),
VLOOKUP:a=>ar(a,3,4,a=>{
const v=a[0][0];
th(v);
if(v===null)return A0;
const q=a[1][1];
if(!q)return V0;
const c=th(qi(a,2));
const p=th(a.length==4?B(a[3][0]):true);
if(c<1)return V0;
if(c>q[2]-q[0]+1)return R0;
const k=lk(v,al(q,q[0]),p?1:0);
if(k<0)return A0;
return G(q[0]+c-1,q[1]+k);
}),
INDEX:a=>ar(a,2,3,a=>{
const q=a[0][1];
if(!q)return V0;
let
r=th(qi(a,1));
let
c=1;
if(a.length==3){
c=th(qi(a,2));
}else
if(q[1]==q[3]&&q[2]>q[0]){
c=r;
r=1;
}
if(r<1||c<1)return V0;
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R0;
return G(q[0]+c-1,q[1]+r-1);
}),
MATCH:a=>ar(a,2,3,a=>{
const v=a[0][0];
th(v);
if(v===null)return A0;
const q=a[1][1];
if(!q)return V0;
let
t=a.length==3?Math.sign(th(qi(a,2))):1;
if(q[1]!=q[3]&&q[0]!=q[2])return A0;
const k=lk(v,al(q),t);
return k<0?A0:k+1;
}),
CONCAT:a=>{
let
s='';
it(a,v=>{
s+=th(T(v));
});
return s;
},
LEFT:a=>sd(a,1),
RIGHT:a=>sd(a,0),
LEN:a=>ar(a,1,1,a=>th(T(a[0][0])).length),
DATE:a=>ar(a,3,3,a=>{
const p=[0,1,2].map(i=>th(qi(a,i)));
if(p[0]<1900||p[0]>9999)return U0;
const s=Math.round(Date.UTC(p[0],p[1]-1,p[2])/864e5)+25569;
if(!(s>=61&&s<=2958465))return U0;
return s;
}),
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2),
};
let
M,Fs;
function wb(text){G=undefined;M=[];Fs=[];const O=[];for(const ln of text.split('\n')){if(!ln)continue;const[rf,ct]=ln.split('\t');const[c,r]=at(rf);const x={c,r};if(ct[0]=='='){x.s=ct.slice(1);Fs.push(x);O.push([rf,c,r]);}else x.v=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d*\.?\d+$/.test(ct)?+ct:ct;M[r*32+c]=x;}for(const x of Fs){RF=[];ps(x.s);x.rf=RF;}for(const x of Fs){const seen=[x];const st=[x];let hit=false;while(st.length&&!hit){const y=st.pop();for(const q of y.rf)for(const g of Fs)if(g.c>=q[0]&&g.c<=q[2]&&g.r>=q[1]&&g.r<=q[3]){if(g==x){hit=true;break;}if(!seen.includes(g)){seen.push(g);st.push(g);}}}if(hit)x.y=1;}const get=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(x.s===undefined)return x.v;if(x.y)return C0;if(x.v==null){RF=[];try{const v=ps(x.s)[0];x.v=v??0;}catch(e){x.v=e[0]=='#'?e:V0;}}return x.v;};G=get;const fm=v=>K(v)?v:v===!0||v===!1?(v?'TRUE':'FALSE'):v===v+''?JSON.stringify(v):''+(v||0);return O.map(([rf,c,r])=>rf+'\t'+fm(get(c,r))).join('\n')+'\n';}
for(const id of
F.readdirSync(u)){
const p=v+'/'+id;
F.mkdirSync(p,{recursive:!0});
F.writeFileSync(p+'/values.txt',wb(F.readFileSync(u+'/'+id+'/workbook.txt')+''));
}
