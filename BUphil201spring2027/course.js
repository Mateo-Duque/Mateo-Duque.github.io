{
// Schedule: Mateo's text, verbatim. k: plato | pre | ari | buf | syl
const S=[
 [1,"2027-01-20","syl","","SYLLABUS"],
 [2,"2027-01-25","plato","Plato","Gorgias (447a–481b)"],
 [3,"2027-01-27","plato","Plato","Gorgias (481b–506c)"],
 [4,"2027-02-01","plato","Plato","Gorgias (506c–527e)"],
 ["n","Course add/drop deadline at 11:59 p.m.","2027-02-01"],
 [5,"2027-02-03","pre","","Pythagoras of Samos and the Pythagoreans","PBS pp. 79–111"],
 [6,"2027-02-08","plato","Plato","Meno (70a–86c)"],
 [7,"2027-02-10","plato","Plato","Meno (86c–100b)"],
 [8,"2027-02-15","buf","","[BUFFER]"],
 [9,"2027-02-17","pre","","Heraclitus of Ephesus","PBS pp. 112–144"],
 ["n","Fri Feb 19 Plato paper: topic paragraph due at 11:59 p.m.","2027-02-19"],
 [10,"2027-02-22","pre","","Parmenides of Elea; Zeno of Elea; Melissus of Samos","PBS pp. 145–173, 174–192, 293–302"],
 ["n","Mon Feb 22-Fri Feb 26 Academic Assessment Days","2027-02-22"],
 [11,"2027-02-24","plato","Plato","Symposium (172a–194d)"],
 ["n","Fri Feb 26 Plato paper: two references due at 11:59 p.m.","2027-02-26"],
 [12,"2027-03-01","plato","Plato","Symposium (194e–223d)"],
 [13,"2027-03-03","buf","","[BUFFER]"],
 ["n","Fri Mar 5 Plato paper: outline due at 11:59 p.m.","2027-03-05"],
 ["n","SPRING BREAK Sat Mar 6-Sun Mar 14|NO CLASSES Mar 8 and 10","2027-03-08"],
 [14,"2027-03-15","plato","Plato","Phaedrus (227a–257b)"],
 [15,"2027-03-17","plato","Plato","Phaedrus (257c–279c)"],
 ["n","Fri Mar 19 Plato paper due at 11:59 p.m.","2027-03-19"],
 [16,"2027-03-22","buf","","[BUFFER]"],
 [17,"2027-03-24","ari","Aristotle","Eudemian Ethics 7 (for Friendship project)"],
 ["n","Thu Mar 25 - Wed Mar 31 Friendship project: journal week","2027-03-25"],
 [18,"2027-03-29","ari","Aristotle","Rhetoric 1"],
 ["n","Course withdrawal deadline at 11:59 p.m. Grade option change deadline at 4:30 p.m.","2027-03-29"],
 [19,"2027-03-31","ari","Aristotle","Rhetoric 2"],
 ["n","Fri Apr 2 Friendship project: presentations in discussion section|Sat Apr 3 - Sat Apr 10 Friendship project: survey (closes 11:59 p.m. Apr 10)","2027-04-02"],
 [20,"2027-04-05","ari","Aristotle","Rhetoric 3"],
 [21,"2027-04-07","ari","Aristotle","Poetics"],
 [22,"2027-04-12","buf","","[BUFFER]"],
 ["n","Mon Apr 12 Friendship project: class-wide discussion","2027-04-12"],
 [23,"2027-04-14","ari","Aristotle","Physics 2 and De Anima 2"],
 ["n","Fri Apr 16 Friendship project: essay due at 11:59 p.m.","2027-04-16"],
 [24,"2027-04-19","ari","Aristotle","Eudemian Ethics 1 and 2"],
 ["n","Wed Apr 21 Friday classes meeting (not Wednesday) Classes dismiss at 1:15 p.m. (Passover)|Thu Apr 22 - Fri Apr 23 No classes (Passover)","2027-04-19"],
 ["n","Thu Apr 22 Aristotle paper: topic paragraph due at 11:59 p.m.","2027-04-22"],
 [25,"2027-04-26","ari","Aristotle","Eudemian Ethics 3 and 8"],
 [26,"2027-04-28","ari","Aristotle","Politics 1-2.5"],
 ["n","Thu Apr 29 Aristotle paper: two references due at 11:59 p.m.","2027-04-29"],
 [27,"2027-05-03","ari","Aristotle","Politics 3"],
 [28,"2027-05-05","buf","","[BUFFER] [LAST DAY OF CLASSES]"],
 ["n","Thu May 6 Aristotle paper: outline due at 11:59 p.m.","2027-05-06"],
 ["n","Thu May 06 Reading day|Fri May 07 Final examinations|Sat May 08 - Sun May 09 Reading days|Mon May 10 - Thu May 13 Final examinations","2027-05-10"],
 ["n","Thu May 13 Aristotle paper due at 11:59 p.m.","2027-05-13"]
];
// Reading PDFs in Mateo's Google Drive (anyone with the link can view)
const NOTE={2:"<p><b>About the audio.</b> This audio recording is a project I am experimenting with using AI, specifically ElevenLabs. I am still skeptical and have mixed feelings about AI use. However, I’ve been looking for good, high-quality voice-acted recordings of the dialogues for a long time, so I finally decided to make my own using AI.</p>",1:"<p><b>Before the first class, read the Martin chapter,</b> “Culture and Society in Classical Athens” (linked above). In class I will discuss the crash course on Athens and ancient Greek sculpture.</p>",5:"<details class=\"vnote\"><summary>A note on Pythagoras, with Donald Duck</summary><p>We’re going to cover Pythagoras and the Pythagoreans. Pythagoras was from Samos (Melissus is also from there). Samos is not that far from Miletus (where several early Greek naturalists started, the first and most important being Thales. There’s also Anaximander, Anaximenes, and Leucippus, none of whom we are reading). Most of you probably know Pythagoras from having learned the so-called “Pythagorean theorem” in school: a² + b² = c². Pythagoras would have never expressed this mathematical idea in this way. The Greeks did not have algebra as a discipline; it owes much to mathematicians of the Muslim and Arabic world. In addition, it’s very likely that many of the advancements attributed <em>to</em> Pythagoras were probably not actually created by him but were discovered or invented by his students and followers, and then they gave him credit as a way of honoring him.</p><p>See, Pythagoras wasn’t just a mathematician. He started a kind of cult that included and allowed everyone in: men, women, slaves. It was quite revolutionary. He was also a kind of religious leader and mystic. He thought that numbers and religion went hand in hand. He had very interesting ideas and beliefs. He was vegetarian.</p><p>For some background on Pythagoras’ thought, watch this old-school, very funny Disney cartoon about Pythagoras and mathematics. Watch it if only to see Donald Duck with a pentagram: <a href=\"https://www.youtube.com/watch?v=8BqnN72OlqA\" target=\"_blank\" rel=\"noopener\">Donald Duck in Mathmagic Land</a> (you can stop at 13:35).</p><iframe width=\"560\" height=\"315\" style=\"max-width:100%;border:0;aspect-ratio:16/9;height:auto\" src=\"https://www.youtube-nocookie.com/embed/8BqnN72OlqA?end=815\" title=\"Donald Duck in Mathmagic Land\" loading=\"lazy\" allow=\"encrypted-media; picture-in-picture\" referrerpolicy=\"strict-origin-when-cross-origin\" allowfullscreen></iframe></details>",17:'<a href="../PHIL201Friendship/">Friendship project page: guidelines and readings</a>'};
const L={2:[["Gorgias 447a–481b","1dZ7wAHTLNIe2_hddQ11MLNmqOInR4qrU"]],3:[["Gorgias 481b–506c","1cu4f3QraUGdWQ7CgQxZyqiwQZgNaIG8p"]],4:[["Gorgias 506c–527e","12fzu_BwqJuZDHv5V31HkkkOW5YkIxPZC"]],5:[["Pythagoras and the Pythagoreans","1HAkV9ue1JlH3nB_YeLwYYugO09MaW7Uz"]],6:[["Meno 70a–86c","1avM5o1kTpUt3VfzJePcjL2dhf1iCQDfr"]],7:[["Meno 86c–100b","1gyxwCwJWBnc9LVcbwyOUz2V0xGily1It"]],9:[["Heraclitus","1CPI8ZlLf1fTg1ApyoDJeLlRJSKoYqUOa"]],10:[["Parmenides","1_yQXrtSjYRDDKUlqZwG5AlyKGI3hQTvF"],["Zeno","1nyVcDriKppilgPSfq57BIDdw-KP0OTwH"],["Melissus","18k3oMWslMqRDn5l3GkEqFRmbftgKeWhI"]],11:[["Symposium 172a–194d","1C9MMH3jxh3ixnQUj_idbhUsuWPEBqB1j"]],12:[["Symposium 194e–223d","1ujF5ZZnVQIffRke2XlTz0uxYxkGtbKaG"]],14:[["Phaedrus 227a–257b","1t6Jb9QCw_O6NtxUn2jf5CrK65g9e4Up0"]],15:[["Phaedrus 257c–279c","1oJX8RvTIdsT08q4X-3RjLdTc1RuA9Dgw"]],17:[["Eudemian Ethics 7","1lnVFbHK3_Z9YQDtC7N9tPvXcPOmaJh-P"]],18:[["Rhetoric 1","1picgUK0iq2lMfLjFeCQOfA9AtCqEw2B5"]],19:[["Rhetoric 2","1qfJzd1aOB91qdIaOGH27RMzdJdUncrAA"]],20:[["Rhetoric 3","1tMMdqwgZAhqG8bVvrEzJsBGteSJR87xL"]],21:[["Poetics","1YNLMUasIp1f9AES7sngSFvgj77f4HqIc"]],23:[["Physics 2","18vizLzj8rlvSjOX8axD-zM8RfEcdMaYK"],["De Anima 2","1LJSX-hJDD9DI0zGvi5jQIdDdvfimZXZn"]],24:[["Eudemian Ethics 1 and 2","1bqm17jsK5WSGYvGfDKsRbrUTIfaVmQD4"]],25:[["Eudemian Ethics 3 and 8","19WGfaE6OGKB02cmg5GCTSCk3G9YnNMSP"]],26:[["Politics 1-2.5","1Lt61RZZvC5Vx2w85bq43RwruAJytnZwI"]],27:[["Politics 3","1WOFlcDYID_rceTLII6XZSFCdrUYE-kph"]]};
// Audio recordings of the reading (64 kbps MP3s in the audio/ folder)
const A={2:["Gorgias 447a–481b","audio/gorgias-1.mp3","1 hr 34 min"],3:["Gorgias 481b–506c","audio/gorgias-2.mp3","1 hr 11 min"],4:["Gorgias 506c–527e","audio/gorgias-3.mp3","59 min"],6:["Meno 70a–86c","audio/meno-1.mp3?v=2","40 min"],7:["Meno 86c–100b","audio/meno-2.mp3","33 min"],11:["Symposium 172a–194d","audio/symposium-1.mp3","1 hr 1 min"],12:["Symposium 194e–223d","audio/symposium-2.mp3","1 hr 23 min"],14:["Phaedrus 227a–257b","audio/phaedrus-1.mp3","1 hr 19 min"],15:["Phaedrus 257c–279c","audio/phaedrus-2.mp3","59 min"]};
// Web links shown under a class (not PDFs)
const X={1:[["Thomas R. Martin, “Culture and Society in Classical Athens” (book chapter, PDF)","https://drive.google.com/file/d/11AWuldibLy5mWWe8A0pNOzJQJDr6bg5X/view"],["The same material as a blog post (Brewminate)","https://brewminate.com/culture-and-society-in-classical-athens/"],["Crash course on Athens in the Fifth and Fourth Centuries BCE","https://drive.google.com/file/d/1LVPEKLcgRTOwdCrPCLH9jA8_w-71ods7/view"],["Ancient Greek Sculpture","https://docs.google.com/document/d/1jItIZOR4nsC-CbToBJNqAMYNUL3Fdv1W8vtw8MA-XvY/view"]]};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const P=s=>{const[y,m,d]=s.split("-").map(Number);return new Date(y,m-1,d)};
const fmt=(d,o)=>d.toLocaleDateString("en-US",o);
const WHO={plato:"Plato",ari:"Aristotle",pre:"Early Greek",buf:"Buffer",syl:"Syllabus"};
const ital=t=>esc(t).replace(/^(Gorgias|Meno|Symposium|Phaedrus|Eudemian Ethics|Rhetoric|Poetics|Physics|Politics)/,"<i>$1</i>").replace(/De Anima/,"<i>De Anima</i>");
const sessions=S.filter(r=>r[0]!=="n");
const t=new Date();const today=new Date(t.getFullYear(),t.getMonth(),t.getDate());
const next=sessions.find(r=>P(r[1])>=today);
// schedule list
const sched=document.getElementById("sched");
if(sched)sched.innerHTML=S.map(r=>{
 if(r[0]==="n")return `<li class="cal"><div>${r[1].split("|").map(x=>/(Plato|Aristotle) paper|Friendship project/.test(x)?`<p class="paperdue${/(paper|essay) due/.test(x)?" final":""}">⏰ ${esc(x)}</p>`:`<p>[${esc(x)}]</p>`).join("")}</div></li>`;
 const d=P(r[1]),isNext=next&&r===next;
 return `<li class="row k-${r[2]}${isNext?" next-up":""}" id="s${r[0]}"><span class="n">${r[0]}.</span><span class="d">${fmt(d,{month:"short",day:"numeric"})}<small>${fmt(d,{weekday:"long"})}</small></span><div><div class="rd${r[2]==="buf"?" buffer":""}"><span class="who ${r[2]}">${WHO[r[2]]}</span>${r[3]?esc(r[3])+" · ":""}${ital(r[4])}${isNext?'<span class="badge">Next class</span>':""}</div>${X[r[0]]?`<div class="mats">${X[r[0]].map(x=>`<a class="pdf" href="${x[1]}" target="_blank" rel="noopener">${esc(x[0])}</a>`).join(" · ")}</div>`:""}${(r[5]||L[r[0]])?`<div class="mats">${L[r[0]]?L[r[0]].map(x=>`<a class="pdf" href="https://drive.google.com/file/d/${x[1]}/view" target="_blank" rel="noopener">${esc(x[0])} (PDF)</a>`).join(" · "):""}${r[5]&&L[r[0]]?" · ":""}${r[5]?esc(r[5]):""}</div>`:""}${A[r[0]]?`<div class="mats audio"><div class="alabel">🎧 Listen: ${ital(A[r[0]][0])} <small>(audio, ${A[r[0]][2]})</small></div><audio controls preload="none" src="${A[r[0]][1]}"></audio> <a class="pdf" href="${A[r[0]][1]}" download>Download MP3</a>${r[0]===6?` · <a class="pdf" href="meno-diagrams.html">Listen with the geometry diagrams</a>`:""}</div>`:""}${NOTE[r[0]]?`<div class="rnote">${NOTE[r[0]]}</div>`:""}</div></li>`;
}).join("");
// next box
const nb=document.getElementById("nextbox");
if(!nb){}else if(next){const d=P(next[1]);nb.innerHTML=`<b>${today<P("2027-01-20")?"First class":"Next class"}: ${esc(fmt(d,{weekday:"long",month:"long",day:"numeric"}))}.</b> ${next[3]?esc(next[3])+", ":""}${ital(next[4])}. <a href="readings.html#s${next[0]}">See the reading</a>`}
else nb.innerHTML="<b>Classes have ended.</b> Good luck with your final work.";
// term strip: weeks from Mon Jan 18 to Mon May 10
const strip=document.getElementById("strip"),byDate={};sessions.forEach(r=>byDate[r[1]]=r);
const flagWeeks=new Set(S.filter(r=>r[0]==="n").map(r=>r[2]));
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
let html="";
for(let w=0;w<17;w++){
 const mon=new Date(2027,0,18+7*w),wed=new Date(2027,0,20+7*w),mi=iso(mon);
 const brk=mi==="2027-03-08",fin=mi==="2027-05-10";
 const flag=[...flagWeeks].some(f=>{const fd=P(f);return fd>=mon&&fd<new Date(2027,0,25+7*w)});
 const cell=d=>{const r=byDate[iso(d)];if(!r)return `<span class="cell" aria-hidden="true"></span>`;
  return `<button class="cell s ${r[2]}${next===r?" now":""}" data-go="s${r[0]}" title="${esc(fmt(d,{weekday:"short",month:"short",day:"numeric"}))}: ${esc((r[3]?r[3]+" · ":"")+r[4])}" aria-label="Class ${r[0]}, ${esc(fmt(d,{month:"long",day:"numeric"}))}: ${esc(r[4])}"></button>`};
 html+=`<div class="wk${brk?" brk":""}${fin?" fin":""}" ${brk?'title="Spring break"':fin?'title="Final examinations"':""}><div class="flag">${flag&&!fin?"<span></span>":""}</div><div class="pair">${cell(mon)}${cell(wed)}</div><div class="lab">${brk?"Break":fin?"Finals":fmt(mon,{month:"short",day:"numeric"})}</div></div>`;
}
if(strip)strip.innerHTML=html;
if(strip)strip.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)location.href="readings.html#"+b.dataset.go});
// filters
const chips=[...document.querySelectorAll(".chip")];
function setFilter(f){chips.forEach(c=>c.setAttribute("aria-pressed",c.dataset.f===f));if(!sched)return;
 sched.classList.toggle("f",f!=="all");
 sched.querySelectorAll("li.row").forEach(li=>li.hidden=f!=="all"&&!li.classList.contains("k-"+f));
 try{localStorage.setItem("phil201f",f)}catch(e){}}
chips.forEach(c=>c.addEventListener("click",()=>setFilter(c.dataset.f)));
try{const f=localStorage.getItem("phil201f");if(f&&chips.some(c=>c.dataset.f===f))setFilter(f)}catch(e){}
// grading
const G=[
 ["Two papers, one on Plato and one on Aristotle",30,"Papers","About 1,500 words each (roughly five double-spaced pages), 15% each, built in steps: a topic paragraph, two outside philosophical references, a thesis and outline, then the paper.",["Plato","Aristotle"]],
 ["Agora posts on Brightspace",20,"Agora posts","At least ten posts of 350 words or more on the assigned reading, written before 9am on the day of class. Your top ten count, at most three a week, with at least five before the midterm checkpoint and five after."],
 ["In-class reading assessments",15,"Reading assessments","Short in-class quizzes, about one a week. An outstanding answer can earn a bonus point that offsets an earlier zero."],
 ["Discussion section participation",15,"Discussion sections","Attendance and participation in your weekly section, assessed by your TA, often through short writing prompts."],
 ["Perusall exercises",10,"Perusall","Three social-annotation exercises, each with about 8 to 10 substantive comments spread across the reading."],
 ["Friendship project",10,"Friendship project","Begins with Aristotle’s Eudemian Ethics 7 on March 24. Keep a daily friendship journal for one week, present “Friendship to Me” (3–4 minutes) in your discussion section, compare findings as a class, then write an essay of at least 1,000 words on what you learned."]
];
const ge=document.getElementById("grades");if(ge)ge.innerHTML=G.map((g,i)=>`<li class="g" data-i="${i}"><i class="sw s${i}" aria-hidden="true"></i><span>${esc(g[0])}</span><span class="p">${g[1]}%</span></li>`).join("");
// 3-D pie: a tilted ellipse with an extruded front wall, drawn in SVG
const pie=document.getElementById("pie");
if(pie){
 const cx=260,cy=130,rx=225,ry=112,h=36,TAU=Math.PI*2,tot=G.reduce((a,g)=>a+g[1],0);
 const X=a=>(cx+rx*Math.cos(a)).toFixed(1),Y=a=>(cy+ry*Math.sin(a)).toFixed(1),Yb=a=>(cy+ry*Math.sin(a)+h).toFixed(1);
 let a0=-Math.PI/2,out="";
 G.forEach((g,i)=>{
  const a1=a0+g[1]/tot*TAU,m=(a0+a1)/2,s=Math.max(a0,0),e=Math.min(a1,Math.PI);
  const wall=s<e?`<path class="wall sl${i}" d="M${X(s)} ${Y(s)}V${Yb(s)}A${rx} ${ry} 0 0 1 ${X(e)} ${Yb(e)}V${Y(e)}A${rx} ${ry} 0 0 0 ${X(s)} ${Y(s)}Z"/>`:"";
  const top=`<path class="top sl${i}" d="M${cx} ${cy}L${X(a0)} ${Y(a0)}A${rx} ${ry} 0 ${a1-a0>Math.PI?1:0} 1 ${X(a1)} ${Y(a1)}Z"/>`;
  const tx=(cx+.6*rx*Math.cos(m)).toFixed(1),ty=(cy+.6*ry*Math.sin(m)+8).toFixed(1);
  let exL="",exT="",lx=tx,ly=ty,cls="";
  if(g[4]){
   const P=(r,a)=>[(cx+r*rx*Math.cos(a)).toFixed(1),(cy+r*ry*Math.sin(a)).toFixed(1)];
   const[x1,y1]=P(0,m),[x2,y2]=P(1,m),c=P(.36,m);
   lx=c[0];ly=(+c[1]+8).toFixed(1);cls=` class="hl" style="stroke:var(--c${i})"`;
   exL=`<line class="div" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/><line class="divhi" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" transform="translate(1.5 1.5)"/>`;
   const q=(a,t)=>{const p=P(.8,a);return `<text class="sub" x="${p[0]}" y="${(+p[1]+4).toFixed(1)}">${t} ${g[1]/2}%</text>`};
   exT=q((a0+m)/2,g[4][0])+q((m+a1)/2,g[4][1]);
  }
  out+=`<g class="slice" data-i="${i}"><title>${esc(g[2])}: ${g[1]}%${g[4]?" ("+g[4].map(n=>n+" "+g[1]/2+"%").join(", ")+")":""}</title>${wall}${top}${exL}<text${cls} x="${lx}" y="${ly}">${g[1]}%</text>${exT}</g>`;
  a0=a1;
 });
 pie.innerHTML=`<svg viewBox="0 0 520 ${cy+ry+h+22}" role="img" aria-label="3-D pie chart of grade weights: ${esc(G.map(g=>g[2]+" "+g[1]+"%").join(", "))}"><ellipse cx="${cx}" cy="${cy+h+12}" rx="${rx*1.03}" ry="${ry*1.05}" fill="#000" opacity=".08"/>${out}</svg>`;
 const hot=i=>document.querySelectorAll("#pie [data-i],#grades [data-i]").forEach(el=>el.classList.toggle("hot",el.dataset.i===i));
 const box=pie.parentElement;
 box.addEventListener("mouseover",e=>{const t=e.target.closest("[data-i]");hot(t?t.dataset.i:null)});
 box.addEventListener("mouseleave",()=>hot(null));
}
const re=document.getElementById("reqs");if(re)re.innerHTML=G.map(g=>`<div class="card"><h3>${esc(g[2])} <span style="font:500 15px Inter,sans-serif;color:var(--soft)">${g[1]}%</span></h3><p>${esc(g[3])}</p>${g[2]==="Friendship project"?'<p><a href="../PHIL201Friendship/guidelines.html">Friendship project guidelines</a> · <a href="../PHIL201Friendship/readings.html">Readings</a></p>':""}</div>`).join("");
// jump to a class from the home page strip or a shared link
if(sched&&/^#s\d+$/.test(location.hash)){setFilter("all");const el=document.querySelector(location.hash);if(el){el.classList.add("hl");el.scrollIntoView({block:"center"})}}
// label table cells for the stacked phone layout
for(const c of document.querySelectorAll(".stack td")){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest("table").rows[0].cells[i]?.textContent||""}
}

