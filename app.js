(() => {
"use strict";
const $ = id => document.getElementById(id);
const all = (node,selector) => Array.from(node.querySelectorAll(selector));
const db = JSON.parse($("catalog").textContent);
const {papers,guides,states} = db;
const pages = new Map(), index = new Map();
const lastBatch = Math.max(...papers.map(p=>p.batch));
const storageKey = "paper-shelf.public.v1";
const book = $("book"), menu = $("menu"), slot = $("articleSlot"), shelf = $("shelf");

let range = "all", shown = "", currentPaper = null, toc = [], homeScroll=0, frame=0;
let canSave=true, data={version:1, entries:{}, last:"", size:18};
function make(parent,tag,text,css="") {
  const el=document.createElement(tag);
  if(text!==null) el.textContent=text;
  if(css) el.className=css;
  parent.append(el);
  return el;
}
function link(parent,text,href,css=""){
  const e=make(parent,"a",text,css);
  e.href=href;
  if(!href.startsWith("#")){e.target="_blank"; e.rel="noopener noreferrer"}
  return e;
}
function setStatus(text){ $("feedback").textContent=text }
for(const p of papers){
  for(const ch of p.chapters)pages.set(ch.route,{p,ch});
  const text=p.chapters.map(ch=>{
    const body=$("tpl-"+ch.route).content;
    return (body.textContent+" "+all(body,"img").map(img=>img.alt).join(" ")).replace(/\s+/g," ").trim();
  });
  index.set(p.id,{text, plain:[p.name,p.key,p.title,p.venue,p.topic,p.question,p.edition,...text].join(" ").toLowerCase()});
}
for(const g of guides)pages.set(g.id,{guide:g});
function readRecords(raw){
  if(!raw||raw.version!==1||typeof raw.entries!=="object"||!raw.entries||Array.isArray(raw.entries))throw Error("不是书架的第 1 版记录文件");
  const entries={};
  for(const p of papers){
    if(!Object.prototype.hasOwnProperty.call(raw.entries,p.id))continue;
    const row=raw.entries[p.id];
    if(!row||!states.includes(row.state)||row.key!==p.key)throw Error("论文编号或进度不匹配，请检查 "+p.name);
    const tab=p.chapters.find(t=>t.route===row.route);
    const r=tab?tab.route:p.chapters[0].route;
    const anchor=typeof row.anchor==="string"&&row.anchor.startsWith(r+"-")&&row.anchor.length<512?row.anchor:"";
    entries[p.id]={key:p.key,state:row.state,star:!!row.star,route:r,anchor};
  }
  return {version:1,entries,last:papers.some(p=>p.id===raw.last)?raw.last:"",size:Number.isInteger(raw.size)?Math.min(26,Math.max(15,raw.size)):18};
}
function save(){
  try {localStorage.setItem(storageKey,JSON.stringify(data))}
  catch(e){canSave=false}
}
try {
  const saved=localStorage.getItem(storageKey);
  if(saved)data=readRecords(JSON.parse(saved));
  localStorage.setItem(storageKey,JSON.stringify(data));
} catch(e){canSave=false}
function record(p){
  return data.entries[p.id]||{key:p.key,state:states[0],star:false,route:p.chapters[0].route,anchor:""};
}
function setRecord(p,props){
  const next={...record(p),...props};
  if(!states.includes(next.state))throw Error("阅读进度值无效");
  data.entries[p.id]=next;save();
  window.dispatchEvent(new CustomEvent("bookshelf:progress",{detail:{id:p.id,...next}}));
}
function status(){
  const read=papers.filter(p=>states.indexOf(record(p).state)>=2);
  $("doneCount").textContent="已精读 "+read.length+" / "+papers.length;
  const last=papers.find(p=>p.id===data.last), resume=$("continue");
  resume.replaceChildren();resume.hidden=!last;
  if(last){
    const r=record(last);
    const name=last.chapters.find(a=>a.route===r.route).label;
    link(resume,"接着读　"+last.name+"　/　"+name+"","#"+r.route+(r.anchor?"/"+encodeURIComponent(r.anchor):""));
  }
}
function setFont(n){
  data.size=Math.min(26,Math.max(15,n));document.documentElement.style.setProperty("--body",data.size+"px");
  save();schedule();
}
document.documentElement.style.setProperty("--body",data.size+"px");
for(const topic of db.topics)$("topic").add(new Option(topic,topic));
for(const label of states){
  $("state").add(new Option(label,label));
  $("progress").add(new Option(label,label));
}
$("summary").textContent="论文精读　 /　 空间与视频推理　 /　 "+papers.length+" 篇";
$("origin").textContent="每篇包含精读、实现和组会自测。文中的图表链接指向原论文或作者资料，页码按 PDF 文件计算。";
for(const g of [...guides].reverse()){
  const a=link($("guides"),g.title+"","#"+g.id);
  a.title=g.detail||g.title;
}
const filters=[["all","全部"],["recent","最新一批"],["conference","会议"],["journal","期刊"],["star","收藏"]];
for(const [key,label] of filters){
  const b=make($("filters"),"button",label);
  b.dataset.value=key;b.onclick=()=>{setRange(key);filter()};
}
function setRange(key){
  range=key;
  const hash=key==="recent"?"#batch-"+lastBatch:"#home";
  if(hash!==location.hash)history.replaceState(null,"",hash);
}
function starButton(parent,p){
  const star=make(parent,"button","","favorite");
  function paint(){
    const active=record(p).star;
    star.textContent=active?"★ 已收藏":"☆ 收藏";
    star.setAttribute("aria-pressed",String(active));
    star.setAttribute("aria-label",(active?"取消收藏 ":"收藏 ")+p.name);
  }
  star.onclick=()=>{setRecord(p,{star:!record(p).star});paint();if(!shelf.hidden)filter()};
  paint();return star;
}
function card(p,query){
  const item=make($("list"),"li",null);item.dataset.id=p.id;
  make(item,"span",String(p.order).padStart(2,"0"),"num");
  const box=make(item,"div",null), header=make(box,"h2",null), url="#"+p.chapters[0].route;
  link(header,p.name,url);
  make(header,"small",p.venue+"　·　"+p.topic);
  make(box,"p",p.question);
  const links=make(box,"div",null,"chapterLinks");
  for(const ch of p.chapters)link(links,ch.label,"#"+ch.route);
  starButton(links,p);
  if(record(p).state!==states[0])make(links,"span",record(p).state,"badge");
  if(query.length){
    const idx=index.get(p.id).text;
    const si=idx.findIndex(s=>query.every(q=>s.toLowerCase().includes(q)));
    if(si>=0){
      const text=idx[si],at=text.toLowerCase().indexOf(query[0]);
      const snippet=(at>18?"…":"")+text.slice(Math.max(0,at-18),at+56)+(text.length>at+56?"…":"");
      link(box,p.chapters[si].label+"　"+snippet,"#"+p.chapters[si].route,"snippet");
    }
  }
  const cover=link(item,"",url,"cover");
  const picture=make(cover,"img",null);
  picture.alt=p.coverAlt;picture.loading="lazy";picture.decoding="async";picture.src=p.cover;
}
function filter(){
  const words=$("search").value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const state=$("state").value,topic=$("topic").value;
  const match=p=>(range==="all"||range===p.kind||range==="batch-"+p.batch||(range==="recent"&&p.batch===lastBatch)||(range==="star"&&record(p).star))
    &&(!state||state===record(p).state)&&(!topic||p.topic===topic)&&words.every(w=>index.get(p.id).plain.includes(w));
  const subset=papers.filter(match);
  $("list").replaceChildren();
  subset.forEach(p=>card(p,words));
  all($("filters"),"button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.value===range)));
  const scope=range.startsWith("batch-")?"第 "+range.slice(6)+" 批　/　":"";
  $("count").textContent=scope+"按推荐顺序　/　"+subset.length+" 篇";
  $("empty").hidden=!!subset.length;
  $("reset").hidden=!words.length&&!topic&&!state&&range==="all";
  status();
}
$("reset").onclick=()=>{$("search").value=$("topic").value=$("state").value="";setRange("all");filter()};
$("search").addEventListener("input",filter);
$("state").onchange=$("topic").onchange=filter;
$("progress").onchange=()=>{if(currentPaper)setRecord(currentPaper,{state:$("progress").value})};
$("manage").onclick=()=>{
  $("persistence").textContent=canSave?"进度、收藏和上次阅读位置保存在当前浏览器。来源地址或浏览器改变后，请导入此前的备份。":"此环境无法持久保存，关闭页面前请导出记录。";
  setStatus("");$("records").showModal()
};
$("closeRecords").onclick=()=>$("records").close();
$("exportBtn").onclick=()=>{
  const file=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(file),a=document.createElement("a");
  a.href=url;a.download="我的精读记录.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);
};
$("importBtn").onclick=()=>$("importFile").click();
$("importFile").onchange=async ev=>{
  const file=ev.target.files[0];if(!file)return;
  try{
    if(file.size>2e6)throw Error("记录文件过大");
    const incoming=readRecords(JSON.parse(await file.text()));
    const n=Object.keys(incoming.entries).length;
    data.entries={...data.entries,...incoming.entries};
    if(incoming.last)data.last=incoming.last;
    setFont(incoming.size);filter();setStatus("已导入 "+n+" 篇的阅读记录。");
  }catch(e){setStatus("导入失败。"+e.message)}
  ev.target.value="";
};
function picker(){
  const open=menu.classList.toggle("show");$("tocToggle").setAttribute("aria-expanded",String(open));
  if(open)window.scrollTo(0,0);
}
$("tocToggle").onclick=picker;
$("inc").onclick=()=>setFont(data.size+1);$("dec").onclick=()=>setFont(data.size-1);
function update(){
  frame=0;
  const height=document.documentElement.scrollHeight-innerHeight;
  $("readProgress").style.width=(shown&&height>0?Math.min(100,Math.max(0,scrollY/height*100)):0)+"%";
  if(!shown)return;
  let active=null;
  for(const [node] of toc)if(node.getBoundingClientRect().top<innerHeight*.23)active=node;
  for(const [node,a] of toc)a.classList.toggle("active",node===active);
  if(currentPaper){
    const anchor=active?active.id:"";
    if(record(currentPaper).anchor!==anchor)setRecord(currentPaper,{anchor});
  }
}
function schedule(){if(!frame)frame=requestAnimationFrame(update)}
function renderEntry(key,entry){
  shown=key;currentPaper=entry.p||null;
  const p=entry.p, g=entry.guide, title=g?g.title:p.name+"　/　"+entry.ch.label;
  document.title=title+" · 组会书架";$("topline").textContent=title;
  for(const id of ["tabs","external","nav","headings","prev","next"])$(id).replaceChildren();
  $("progressBox").hidden=!p;
  if(p){
    data.last=p.id;setRecord(p,{route:key,anchor:""});
    for(const ch of p.chapters)link($("tabs"),ch.label,"#"+ch.route,ch.route===key?"active":"");
    link($("external"),"原文 PDF　"+p.edition,p.pdf);
    for(const extra of p.extra)link($("external"),extra.label+"",extra.path);
    link($("external"),"发表页",p.publication);
    starButton($("external"),p);
    $("progress").value=record(p).state;
  }else{
    link($("tabs"),"回到书架","#home","active");
  }
  for(const a of guides)link($("nav"),a.title,"#"+a.id,a===g?"active":"");
  for(const a of papers)link($("nav"),String(a.order).padStart(2,"0")+"　"+a.name,"#"+a.chapters[0].route,a===p?"active":"");
  const routeList=[...pages.keys()],i=routeList.indexOf(key);
  const neighbor=(holder,dir)=>{
    const dest=routeList[i+dir],n=pages.get(dest);
    const text=!n?"书架":n.guide?n.guide.title:n.p===p?n.ch.label:n.p.name;
    link($(holder),dir===1?text+"":"← "+text,"#"+(dest||"home"));
  };
  neighbor("next",1);neighbor("prev",-1);
  slot.replaceChildren($("tpl-"+key).content.cloneNode(true));

  toc=all(slot,"h2").map(h=>[h,link($("headings"),h.textContent,"#"+key+"/"+encodeURIComponent(h.id))]);
  if($("desk")){
 const desk=$("desk"),floor=$("floor"), show=()=>{
  const d=Number(desk.value), f=Number(floor.value);
  const a=(6*d+2*f)/3,w=(d+.1)/(d+.1+2*(f+.1)),b=1+5*w;
  [d,f,a,b].forEach((s,i)=>$(["val1","val2","score1","score2"][i]).textContent=s.toFixed(2));
  [a,b].forEach((s,i)=>$("bar"+(i+1)).style.width=(100*s/6)+"%");
  $("ratio").textContent="缩放内容时，桌沿的注意力份额仍为 33.3%。调整权重后，桌沿的份额为 "+(100*w).toFixed(1)+"%。"+(d===f?"两格的权重分子同时乘上相同的系数，归一化把它抵消了。":"")
 };
 const preset=(d,f)=>{desk.value=d;floor.value=f;show()};
 desk.oninput=show;floor.oninput=show;
 $("halves").onclick=()=>preset(.5,.5);$("swap").onclick=()=>preset(floor.value,desk.value);$("again").onclick=()=>preset(.8,.2);show()
}
if($("effectTitle")){
 // Despa, Table 5, Dataset enabled. Order is baseline, GPE, DoPE, both.
 const cases=[[56.1,58.4,58.8,61.8],[62.4,64.9,63.9,66.0]];
 let bench=0, effect=2;
 const fmt=x=>(x>0?"+":"")+x.toFixed(1);
 const row=(key,from,to)=>{
   $("pair"+key).textContent=from.toFixed(1)+" "+to.toFixed(1);
   $("gain"+key).textContent=fmt(to-from);
   return to-from;
 };
 const draw=()=>{
   const values=cases[bench],held=3-effect;
   const other=held===1?"GPE":"DoPE",name=effect===1?"GPE":"DoPE";
   const pressed={singleBench:bench===0,videoBench:bench===1,addRotation:effect===2,addEmbedding:effect===1};
   for(const [id,on] of Object.entries(pressed))$(id).setAttribute("aria-pressed",String(on));
   $("without").textContent="没有 "+other;
   $("with").textContent="已有 "+other;
   const a=row("A",values[0],values[effect]),b=row("B",values[held],values[3]);
   $("interaction").textContent="有了 "+other+"，再加 "+name+" 的收益"+(b>a?"增加":"减少")+"了 "+Math.abs(b-a).toFixed(1)+" 分。两次增量相减为 "+b.toFixed(1)+" − "+a.toFixed(1)+" = "+fmt(b-a)+"。";
 };
 $("singleBench").onclick=()=>{bench=0;draw()};
 $("videoBench").onclick=()=>{bench=1;draw()};
 $("addEmbedding").onclick=()=>{effect=1;draw()};
 $("addRotation").onclick=()=>{effect=2;draw()};
 draw();
}
if($("viewPhoto")){
 const tasks=JSON.parse($("viewCases").textContent);
 let task=0,observer="camera";
 const origin=()=>observer==="camera"?"相机":"画中人";
 const pressed=(id,on)=>$(id).setAttribute("aria-pressed",String(on));
 const show=()=>{
   const d=tasks[task], keys=["camera","person","obj","ref"];
   const xs=keys.map(k=>d[k][0]),ys=keys.map(k=>d[k][1]);
   const dx=Math.max(...xs)-Math.min(...xs),dy=Math.max(...ys)-Math.min(...ys);
   const scale=Math.min(217/dx,156/dy),pos={};
   for (const k of keys) {
     const x=156+scale*(d[k][0]-Math.min(...xs)-dx/2);
     const y=129-scale*(d[k][1]-Math.min(...ys)-dy/2);
     pos[k]=[x,y].join(" ");
     const group=$("map-"+k);
     group.setAttribute("transform","translate("+x+" "+y+")");
     group.setAttribute("opacity",k==="person"||k==="camera"?(k===observer?1:0.45):1);
     group.querySelector("text").setAttribute("y",y>=130?24:-15);
   }
   $("sight").setAttribute("d","M"+pos[observer]+" L"+pos.ref);
   $("viewQuestion").textContent="从"+origin()+"的位置面向仙人掌。骆驼在仙人掌哪边？";
   $("viewResult").textContent="先选一侧，再看俯视图。";
   $("viewSolution").hidden=true;
   for(const [id,on] of Object.entries({viewFirst:!task,viewSecond:!!task,viewCamera:observer==="camera",viewPerson:observer==="person",viewLeft:false,viewRight:false}))pressed(id,on);
 };
 const place=(tag,x,y)=>$(tag).setAttribute("transform","translate("+x+" "+y+")");
 const answer=guess=>{
   const d=tasks[task],a=d[observer],b=d.ref,c=d.obj;
   const fx=b[0]-a[0],fy=b[1]-a[1],dx=c[0]-b[0],dy=c[1]-b[1];
   const det=fx*dy-fy*dx,dot=fx*dx+fy*dy,n=Math.hypot(fx,fy);
   const deg=Math.atan2(det,dot)*180/Math.PI, correct=deg>0?"左":"右";
   const s=Math.min(112*n/Math.abs(det),144/n);
   const bx=correct==="左"?200:94,by=57,ay=by+n*s,cx=bx-s*det/n,cy=by-s*dot/n;
   place("pinA",bx,ay);place("pinB",bx,by);place("pinC",cx,cy);
   $("observerName").textContent=origin();
   $("viewGaze").setAttribute("d","M"+bx+" "+ay+" V"+by+" m-5 13 l5 -9 l5 9");
   $("viewDelta").setAttribute("d","M"+bx+" "+by+" L"+cx+" "+cy);
   pressed("viewLeft",guess==="左");pressed("viewRight",guess==="右");
   $("viewResult").textContent=(guess===correct?"答对了。":"再看箭头。")+"面对仙人掌，向"+correct+"转约 "+Math.abs(deg).toFixed(1)+"°，就是从仙人掌指向骆驼的方向。";
   $("viewSolution").hidden=false;
 };
 $("viewFirst").onclick=()=>{task=0;show()};
 $("viewSecond").onclick=()=>{task=1;show()};
 $("viewCamera").onclick=()=>{observer="camera";show()};
 $("viewPerson").onclick=()=>{observer="person";show()};
 $("viewLeft").onclick=()=>answer("左");
 $("viewRight").onclick=()=>answer("右");
 show();
}

  window.dispatchEvent(new CustomEvent("bookshelf:open",{detail:{route:key,id:p?p.id:g.id}}));
}
function page(){
  const [key,raw]=location.hash.slice(1).split("/"),entry=pages.get(key);

  menu.classList.remove("show");$("tocToggle").setAttribute("aria-expanded","false");
  if(!entry){
    if(papers.some(p=>key==="batch-"+p.batch))range=key==="batch-"+lastBatch?"recent":key;
    document.title="组会书架 · 空间与视频推理";$("topline").textContent="空间与视频推理";
    shown="";currentPaper=null;toc=[];slot.replaceChildren();book.hidden=true;$("controls").hidden=true;shelf.hidden=false;
    filter();window.scrollTo(0,homeScroll);schedule();return;
  }
  if(!shelf.hidden)homeScroll=scrollY;
  $("controls").hidden=false;book.hidden=false;shelf.hidden=true;
  if(shown!==key)renderEntry(key,entry);
  let anchor;
  try{if(raw)anchor=$(decodeURIComponent(raw))}catch(e){anchor=null}
  if(anchor&&slot.contains(anchor)){
    const box=anchor.closest("details");if(box)box.open=true;
    anchor.scrollIntoView({block:"start"});
  }else window.scrollTo(0,0);
  schedule();
}
document.addEventListener("click",e=>{
  const a=e.target.closest("a");
  if(!e.defaultPrevented&&a&&a.getAttribute("href")?.startsWith("#")&&a.hash===location.hash){e.preventDefault();page()}
});
window.addEventListener("scroll",schedule,{passive:true});
window.addEventListener("resize",schedule);
window.addEventListener("hashchange",page);
if("scrollRestoration" in history)history.scrollRestoration="manual";
window.PaperShelf=Object.freeze({
  version:1,
  catalog:()=>JSON.parse(JSON.stringify(db)),
  batch(n=lastBatch){
    if(!papers.some(p=>p.batch===n))throw Error("本批尚无已收录文章");
    $("search").value=$("topic").value=$("state").value="";
    homeScroll=0;
    if(location.hash==="#batch-"+n)page();else location.hash="batch-"+n;
  },
  open(id,key="read"){
    const p=papers.find(p=>p.id===id),route=p?.chapters.find(c=>c.key===key)?.route;
    if(!route)throw Error("未找到文章或章节");
    location.hash=route;
  },
  progress:()=>JSON.parse(JSON.stringify(data))
});
page();
})();
