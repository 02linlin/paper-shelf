(() => {
"use strict";
const $ = id => document.getElementById(id);
const all = (node,selector) => Array.from(node.querySelectorAll(selector));
const db = JSON.parse($("catalog").textContent);
const {papers,guides,states} = db;
const pages = new Map(), index = new Map();
const routes = papers.flatMap(p=>p.chapters.map(ch=>ch.route));
const homeTitle=document.title;
const themeKey="paper-shelf.theme";
const preference=matchMedia("(prefers-color-scheme: dark)");
let customTheme;
try{customTheme=localStorage.getItem(themeKey)}catch{}
function applyTheme(){
  const dark=customTheme?customTheme==="dark":preference.matches;
  document.documentElement.dataset.theme=dark?"dark":"light";
  const button=$("theme");
  button.setAttribute("aria-label",button.title=dark?"切换到浅色模式":"切换到深色模式");
  button.querySelector("use").setAttribute("href",dark?"#i-sun":"#i-moon");
}
$("theme").onclick=()=>{
  customTheme=document.documentElement.dataset.theme==="dark"?"light":"dark";
  applyTheme();
  try{localStorage.setItem(themeKey,customTheme)}catch{}
};
preference.addEventListener?.("change",applyTheme);
applyTheme();
function icon(name){
  const ns="http://www.w3.org/2000/svg";
  const svg=document.createElementNS(ns,"svg"),use=document.createElementNS(ns,"use");
  svg.setAttribute("class","icon");svg.setAttribute("aria-hidden","true");
  use.setAttribute("href","#i-"+name);svg.append(use);
  return svg;
}
function chapterLink(parent,ch,active=false){
  const a=link(parent,ch.label,"#"+ch.route);
  a.prepend(icon(ch.key==="read"?"book":ch.key));
  if(active)a.setAttribute("aria-current","page");
  return a;
}
const storageKey = document.body.dataset.records || "paper-shelf.public.v1";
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
  index.set(p.id,{text, plain:[p.name,p.title,p.venue,p.topic,p.question,p.edition,...text].join(" ").toLowerCase()});
}
for(const g of guides)pages.set(g.id,{guide:g});
function readRecords(raw){
  if(!raw||raw.version!==1||typeof raw.entries!=="object"||!raw.entries||Array.isArray(raw.entries))throw Error("请使用个人精读库导出的第 1 版记录文件");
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
function updateSummary(){
  const read=papers.filter(p=>states.indexOf(record(p).state)>=2).length;
  $("doneCount").textContent="已精读 "+read+" / "+papers.length;
  $("recordSummary").textContent="共 "+papers.length+" 篇，已精读 "+read+" 篇，收藏 "+papers.filter(p=>record(p).star).length+" 篇";
}
function status(){
  updateSummary();
  const last=papers.find(p=>p.id===data.last), resume=$("continue");
  resume.replaceChildren();resume.hidden=!last;
  if(last){
    const r=record(last),ch=last.chapters.find(a=>a.route===r.route);
    const a=link(resume,"","#"+r.route+(r.anchor?"/"+encodeURIComponent(r.anchor):""));
    a.append(icon("book"));
    make(a,"span","继续阅读");make(a,"strong",last.name);make(a,"span",ch.label);
    a.append(icon("arrow"));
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
const filters=[["all","全部"],["conference","会议"],["journal","期刊"],["star","收藏"]];
for(const [key,label] of filters){
  const b=make($("filters"),"button",label);
  b.dataset.value=key;
  make(b,"span","");
  b.onclick=()=>{setRange(key);filter()};
}
function setRange(key){
  range=key;
  if(location.hash.startsWith("#batch-"))history.replaceState(null,"","#home");
}
function starButton(parent,p){
  const star=make(parent,"button","","favorite");
  star.append(icon("star"));
  function paint(){
    const active=record(p).star;
    star.setAttribute("aria-pressed",String(active));
    star.setAttribute("aria-label",star.title=(active?"取消收藏 ":"收藏 ")+p.name);
  }
  star.onclick=()=>{
    setRecord(p,{star:!record(p).star});paint();
    if(shelf.hidden)return;
    if(range==="star"){
      filter();
      ($("list").querySelector(".favorite")||$("filters").querySelector('[data-value="star"]')).focus({preventScroll:true});
    }else{updateFilters()}
  };
  paint();return star;
}
function card(p,query){
  const item=make($("list"),"li",null),url="#"+p.chapters[0].route;
  item.dataset.id=p.id;
  const rank=String(p.order).padStart(2,"0");
  make(item,"span",rank,"num");
  const cover=link(item,"",url,"cover");
  cover.tabIndex=-1;cover.setAttribute("aria-label","阅读 "+p.name);
  const picture=make(cover,"img",null);
  picture.alt=p.coverAlt||p.name+" 论文原图";picture.width=236;picture.height=134;
  picture.loading=p.order<=4?"eager":"lazy";picture.decoding="async";picture.src=p.cover;
  const head=make(item,"div",null,"cardHead");
  const heading=make(head,"h2",null);
  heading.dataset.order=rank;
  link(heading,p.name,url);
  const meta=make(head,"div",null,"meta");
  make(meta,"span",p.venue,"venue");make(meta,"span",p.topic);
  if(record(p).state!==states[0])make(meta,"span",record(p).state,"badge");
  starButton(item,p);
  make(item,"p",p.question);
  const links=make(item,"div",null,"chapterLinks");
  for(const ch of p.chapters)chapterLink(links,ch);
  if(query.length){
    const idx=index.get(p.id).text;
    const si=idx.findIndex(s=>query.every(q=>s.toLowerCase().includes(q)));
    if(si>=0){
      const text=idx[si],at=text.toLowerCase().indexOf(query[0]);
      const a=link(item,"","#"+p.chapters[si].route,"snippet");
      make(a,"strong",p.chapters[si].label+"  ");
      a.append((at>18?"…":"")+text.slice(Math.max(0,at-18),at));
      make(a,"mark",text.slice(at,at+query[0].length));
      a.append(text.slice(at+query[0].length,at+56)+(text.length>at+56?"…":""));
    }
  }
}
function inRange(p,key){
  return key==="all"||key===p.kind||(key==="star"&&record(p).star);
}
function updateFilters(){
  for(const b of all($("filters"),"button")){
    const key=b.dataset.value;
    b.setAttribute("aria-pressed",String(key===range));
    b.querySelector("span").textContent=papers.filter(p=>inRange(p,key)).length;
  }
}
function filter(){
  const words=$("search").value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const byRank=words[0]?.match(/^(?:[#＃]|第)(\d+)篇?$/);
  if(byRank)words.shift();
  const state=$("state").value,topic=$("topic").value;
  const subset=papers.filter(p=>inRange(p,range)&&(!state||state===record(p).state)
    &&(!byRank||p.order===Number(byRank[1]))&&(!topic||p.topic===topic)
    &&words.every(w=>index.get(p.id).plain.includes(w)));
  $("list").replaceChildren();
  subset.forEach(p=>card(p,words));
  updateFilters();
  const filtered=byRank||words.length||topic||state||range!=="all";
  $("count").textContent=filtered?"找到 "+subset.length+" 篇论文":"共 "+subset.length+" 篇论文，按推荐顺序排列";
  $("reset").hidden=!filtered;
  $("empty").hidden=!!subset.length;
  $("empty").textContent=range==="star"&&!papers.some(p=>record(p).star)
    ?"还没有收藏。点击论文旁的星标即可收藏。":"没有匹配的论文，试试其他关键词或清除筛选。";
  status();
  if(filtered)$("continue").hidden=true;
}
$("reset").onclick=()=>{$("search").value=$("topic").value=$("state").value="";setRange("all");filter()};
$("search").addEventListener("input",filter);
$("state").onchange=$("topic").onchange=filter;
$("progress").onchange=()=>{if(currentPaper)setRecord(currentPaper,{state:$("progress").value})};
$("manage").onclick=()=>{
  updateSummary();
  $("persistence").textContent=canSave?"进度、收藏和上次阅读位置保存在当前浏览器。":"此环境无法持久保存，关闭页面前请导出记录。";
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

function setMenu(open){
  menu.classList.toggle("show",open);
  $("tocToggle").setAttribute("aria-expanded",String(open));
  if(open){
    const current=menu.querySelector("#headings .active");
    if(current)menu.scrollTop=Math.max(0,current.offsetTop-70);
  }
}
$("tocToggle").onclick=()=>setMenu(!menu.classList.contains("show"));
document.addEventListener("click",ev=>{
  if(!ev.target.closest("#menu,#tocToggle")||ev.target.closest("#menu a"))setMenu(false);
});
document.addEventListener("keydown",ev=>{
  if(ev.key==="Escape"&&menu.classList.contains("show")){
    setMenu(false);$("tocToggle").focus();
  }
  if(ev.key==="/"&&!ev.metaKey&&!ev.ctrlKey&&!ev.altKey&&!shelf.hidden&&!$("records").open
    &&!ev.target.closest("input,select,textarea,[contenteditable]")){
    ev.preventDefault();$("search").focus();$("search").select();
  }
});
$("inc").onclick=()=>setFont(data.size+1);$("dec").onclick=()=>setFont(data.size-1);
function update(){
  frame=0;
  const height=document.documentElement.scrollHeight-innerHeight;
  $("readProgress").style.width=(shown&&height>0?Math.min(100,Math.max(0,scrollY/height*100)):0)+"%";
  if(!shown)return;
  let active=null;
  const threshold=Math.max(105,innerHeight*.23);
  for(const [node] of toc)if(node.getBoundingClientRect().top<threshold)active=node;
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
  document.title=title+" · 个人精读库";$("topline").textContent=title;
  for(const id of ["tabs","external","nav","headings","prev","next"])$(id).replaceChildren();
  $("paperTools").hidden=!p;
  if(p){
    data.last=p.id;setRecord(p,{route:key,anchor:""});
    for(const ch of p.chapters)chapterLink($("tabs"),ch,ch.route===key);
    const sources=make($("external"),"div",null,"sources");
    const source=link(sources,"原文 PDF",p.pdf);
    make(source,"span",p.edition,"edition");source.append(icon("out"));
    for(const extra of p.extra)link(sources,extra.label,extra.path).append(icon("out"));
    link(sources,"发表页",p.publication).append(icon("out"));
    starButton($("external"),p);
    $("progress").value=record(p).state;
  }else{
    link($("tabs"),"回到精读库","#home");
  }
  for(const a of papers)link($("nav"),String(a.order).padStart(2,"0")+"　"+a.name,"#"+a.chapters[0].route,a===p?"active":"");
  const i=routes.indexOf(key);
  const neighbor=(holder,dir)=>{
    const dest=routes[i+dir],n=pages.get(dest);
    const text=!n?"回到精读库":n.p===p?n.ch.label:n.p.name;
    const a=link($(holder),text,"#"+(dest||"home"));
    if(dir===1)a.append(icon("arrow"));else a.prepend(icon("arrow"));
  };
  if(p){neighbor("next",1);neighbor("prev",-1)}
  else link($("prev"),"回到精读库","#home");
  slot.replaceChildren($("tpl-"+key).content.cloneNode(true));

  menu.scrollTop=0;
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
   $("pair"+key).textContent=from.toFixed(1)+" → "+to.toFixed(1);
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


  setMenu(false);
  $("homeTools").hidden=!!entry;$("topline").hidden=!entry;
  if(!entry){
    if(key.startsWith("batch-"))range="all";
    document.title=homeTitle;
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
  // Older bookmarks and clients still open the complete reading list.
  batch(){
    $("search").value=$("topic").value=$("state").value="";
    homeScroll=0;range="all";
    if(location.hash==="#home")page();else location.hash="home";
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
