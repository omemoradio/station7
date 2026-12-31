const fs=require('fs');const src=fs.readFileSync(__dirname+'/engine.js','utf8');
const E=new Function(src+';return{G,makeQ,checkPart,partShow,TY,strip,SYS,readNum}')();
let bad=0,n=0;const seen={};const R=(m,q)=>{if((seen[m]=(seen[m]||0)+1)<4)console.log('BAD',m,q&&q.plain);bad++};
for(const ty in E.TY){for(let i=0;i<4000;i++){const q=E.makeQ(ty);n++;
  const all=JSON.stringify(q,(k,v)=>typeof v==='function'?undefined:v);if(/NaN|undefined|Infinity/.test(all))R(ty+' nan',q);
  if(q.fig===''||(['third','kind','base','apex','bis','four'].includes(ty)&&!q.fig))R(ty+' nofig',q);
  for(const p of q.parts){let v;
    if(p.kind==='num'){if(!Number.isInteger(p.ans))R(ty+' nonint '+p.ans,q);v=String(p.ans);const m={};p.mis.forEach(x=>{if(x[0]===p.ans)R(ty+' mis=ans',q)});if(Object.is(p.ans,-0))R(ty+' -0',q)}
    if(p.kind==='word')v=E.partShow(p);
    if(p.kind==='plot'){v={};p.pts.forEach(a=>{v[a[0]]=[a[1],a[2]];if(Math.abs(a[1])>5||Math.abs(a[2])>5)R(ty+' off grid',q)})}
    if(p.kind==='ex'){v=[];String(p.sample).replace(/−/g,'-').replace(/[+-]?\d+/g,x=>v.push(x))}
    if(p.kind==='text')v=p.model;
    const r=E.checkPart(p,v);if(r.st!=='ok')R(ty+' own answer rejected '+p.label+' '+JSON.stringify(v)+' '+r.msg,q)}
}}
// בדיקה בלתי תלויה של הנוסחאות מתוך הטקסט
const ev=t=>{t=t.replace(/−/g,'-').replace(/·/g,'*').replace(/\[/g,'(').replace(/\]/g,')').replace(/ : (\d+)\/(\d+)/g,'/($1/$2)').replace(/:/g,'/').replace(/\(\+/g,'(');return Function('return '+t)()};
for(const ty of['brack','triple','frac'])for(let i=0;i<3000;i++){const q=E.makeQ(ty),l=q.parts[q.parts.length-1].ans;if(Math.abs(ev(q.plain)-l)>1e-9)R(ty+' independent '+q.plain+' '+l,q)}
for(const ty of['mul','quot'])for(let i=0;i<3000;i++){const q=E.makeQ(ty);q.plain.split(' ; ').forEach((t,j)=>{if(ev(t)!==q.parts[j].ans)R(ty+' ind '+t,q)})}
for(const ty of['two','many','div'])for(let i=0;i<3000;i++){const q=E.makeQ(ty);q.parts.slice(0,-1).forEach(p=>{const r=ev(E.strip(p.label));const w=r>0?'pos':r<0?'neg':'zero';if(w!==p.ans)R('sign '+E.strip(p.label),q)})}
const t=(p,v,st)=>{const r=E.checkPart(p,v);if(r.st!==st)R('parse '+JSON.stringify(v)+' '+r.st)};
const Wd=(dict,ans)=>({kind:'word',dict,ans,mis:[]});t(Wd('axis','x'),'ס','ok');t(Wd('axis','y'),'ט','ok');t(Wd('sign','neg'),'-','ok');t(Wd('sign','neg'),'−','ok');t(Wd('sign','pos'),'+','ok');t(Wd('tri','right'),'ישר-זווית','ok');t(Wd('quad','2'),'השני','ok');t(Wd('sign','pos'),'אולי','bad');t({kind:'num',ans:-5,mis:[]},'5-','ok');t({kind:'num',ans:-5,mis:[]},'(-5)','ok');t({kind:'num',ans:-5,mis:[]},'','empty');
console.log('questions',n,'bad',bad);
for(const ty in E.TY){const q=E.makeQ(ty);console.log('\n#',ty,E.strip(q.p));q.parts.forEach(p=>console.log('  -',E.strip(p.label),'=>',E.partShow(p),'| רמז:',E.strip(p.h)))}
