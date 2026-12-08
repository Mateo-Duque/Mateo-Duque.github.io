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
 [10,"2027-02-22","pre","","Parmenides of Elea; Zeno of Elea; Melissus of Samos","PBS pp. 145–173, 174–192, 293–302"],
 ["n","Mon Feb 22-Fri Feb 26 Academic Assessment Days","2027-02-22"],
 [11,"2027-02-24","plato","Plato","Symposium (172a–194d)"],
 [12,"2027-03-01","plato","Plato","Symposium (194e–223d)"],
 [13,"2027-03-03","buf","","[BUFFER]"],
 ["n","SPRING BREAK Sat Mar 6-Sun Mar 14|NO CLASSES Mar 8 and 10","2027-03-08"],
 [14,"2027-03-15","plato","Plato","Phaedrus (227a–257b)"],
 [15,"2027-03-17","plato","Plato","Phaedrus (257c–279c)"],
 [16,"2027-03-22","buf","","[BUFFER]"],
 [17,"2027-03-24","ari","Aristotle","Eudemian Ethics 7 (for Friendship project)"],
 [18,"2027-03-29","ari","Aristotle","Rhetoric 1"],
 ["n","Course withdrawal deadline at 11:59 p.m. Grade option change deadline at 4:30 p.m.","2027-03-29"],
 [19,"2027-03-31","ari","Aristotle","Rhetoric 2"],
 [20,"2027-04-05","ari","Aristotle","Rhetoric 3"],
 [21,"2027-04-07","ari","Aristotle","Poetics"],
 [22,"2027-04-12","buf","","[BUFFER]"],
 [23,"2027-04-14","ari","Aristotle","Physics 2 and De Anima 2"],
 [24,"2027-04-19","ari","Aristotle","Eudemian Ethics 1 and 2"],
 ["n","Wed Apr 21 Friday classes meeting (not Wednesday) Classes dismiss at 1:15 p.m. (Passover)|Thu Apr 22 - Fri Apr 23 No classes (Passover)","2027-04-19"],
 [25,"2027-04-26","ari","Aristotle","Eudemian Ethics 6 and 8"],
 [26,"2027-04-28","ari","Aristotle","Politics 1-2.5"],
 [27,"2027-05-03","ari","Aristotle","Politics 3"],
 [28,"2027-05-05","buf","","[BUFFER] [LAST DAY OF CLASSES]"],
 ["n","Thu May 06 Reading day|Fri May 07 Final examinations|Sat May 08 - Sun May 09 Reading days|Mon May 10 - Thu May 13 Final examinations","2027-05-10"]
];
// Reading PDFs in Mateo's Google Drive (anyone with the link can view)
const L={2:[["Gorgias","1VTPQrsZ50qcrg4ATp07vBmVcnv0xlMg5"]],3:[["Gorgias","1VTPQrsZ50qcrg4ATp07vBmVcnv0xlMg5"]],4:[["Gorgias","1VTPQrsZ50qcrg4ATp07vBmVcnv0xlMg5"]],5:[["Pythagoras and the Pythagoreans","1HAkV9ue1JlH3nB_YeLwYYugO09MaW7Uz"]],6:[["Meno","1REaGog1hDVk1etlvGQz4MQsfd-_zkjTn"]],7:[["Meno","1REaGog1hDVk1etlvGQz4MQsfd-_zkjTn"]],9:[["Heraclitus","1CPI8ZlLf1fTg1ApyoDJeLlRJSKoYqUOa"]],10:[["Parmenides","1_yQXrtSjYRDDKUlqZwG5AlyKGI3hQTvF"],["Zeno","1nyVcDriKppilgPSfq57BIDdw-KP0OTwH"],["Melissus","18k3oMWslMqRDn5l3GkEqFRmbftgKeWhI"]],11:[["Symposium","1UXGrPOQiRHxr0UMFl1mQtLWNT-pF5XZT"]],12:[["Symposium","1UXGrPOQiRHxr0UMFl1mQtLWNT-pF5XZT"]],14:[["Phaedrus","1dHBiSCIUnBObPyikKD4T0Sj-ByDELAgb"]],15:[["Phaedrus","1dHBiSCIUnBObPyikKD4T0Sj-ByDELAgb"]],17:[["Eudemian Ethics","1S0EK3wJYH3AqmUfXtEGfur7ARjdh24lW"]],18:[["Rhetoric","1SlMdq4o4UBlg2bq1ANMn6QeoItv4e3bL"]],19:[["Rhetoric","1SlMdq4o4UBlg2bq1ANMn6QeoItv4e3bL"]],20:[["Rhetoric","1SlMdq4o4UBlg2bq1ANMn6QeoItv4e3bL"]],21:[["Poetics","1YNLMUasIp1f9AES7sngSFvgj77f4HqIc"]],23:[["Physics","1ydNUFn5_9APdHMT6vRt6LTONjGvLcOwi"],["De Anima","16CiMEXfe-HrEC7dFc7hO5KpRJlkmK00C"]],24:[["Eudemian Ethics","1S0EK3wJYH3AqmUfXtEGfur7ARjdh24lW"]],25:[["Eudemian Ethics","1S0EK3wJYH3AqmUfXtEGfur7ARjdh24lW"]],26:[["Politics","12W4fFqaH6HW3vYGCu6_551eoJmOYwWDk"]],27:[["Politics","12W4fFqaH6HW3vYGCu6_551eoJmOYwWDk"]]};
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
let lyc=false;
if(sched)sched.innerHTML=S.map(r=>{
 if(r[0]==="n")return `<li class="cal"><div>${r[1].split("|").map(x=>`<p>[${esc(x)}]</p>`).join("")}</div></li>`;
 const d=P(r[1]),isNext=next&&r===next;
 let pre="";if(r[2]==="ari"&&!lyc){lyc=true;pre=`<li class="unitpic k-ari"><figure class="pic wide"><img src="lyceum-palaestra.jpg" width="1200" height="509" loading="lazy" alt="Digital reconstruction of a colonnaded courtyard with hills behind it"><figcaption>Tentative reconstruction of the palaestra of Aristotle’s Lyceum (Lykeion) by Dimitris Koukoulas, 2013, Athens.</figcaption></figure></li>`}
 return pre+`<li class="row k-${r[2]}${isNext?" next-up":""}" id="s${r[0]}"><span class="n">${r[0]}.</span><span class="d">${fmt(d,{month:"short",day:"numeric"})}<small>${fmt(d,{weekday:"long"})}</small></span><div><div class="rd${r[2]==="buf"?" buffer":""}"><span class="who ${r[2]}">${WHO[r[2]]}</span>${r[3]?esc(r[3])+" · ":""}${ital(r[4])}${isNext?'<span class="badge">Next class</span>':""}</div>${(r[5]||L[r[0]])?`<div class="mats">${L[r[0]]?L[r[0]].map(x=>`<a class="pdf" href="https://drive.google.com/file/d/${x[1]}/view" target="_blank" rel="noopener">${esc(x[0])} (PDF)</a>`).join(" · "):""}${r[5]&&L[r[0]]?" · ":""}${r[5]?esc(r[5]):""}</div>`:""}</div></li>`;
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
 sched.querySelectorAll("li.row,li.unitpic").forEach(li=>li.hidden=f!=="all"&&!li.classList.contains("k-"+f));
 try{localStorage.setItem("phil201f",f)}catch(e){}}
chips.forEach(c=>c.addEventListener("click",()=>setFilter(c.dataset.f)));
try{const f=localStorage.getItem("phil201f");if(f&&chips.some(c=>c.dataset.f===f))setFilter(f)}catch(e){}
// grading
const G=[
 ["Two papers, one on Plato and one on Aristotle",30,"Papers","About 1,500 words each (roughly five double-spaced pages), 15% each, built in steps: a topic paragraph, two outside philosophical references, a thesis and outline, then the paper."],
 ["Agora posts on Brightspace",20,"Agora posts","At least ten posts of 350 words or more on the assigned reading, written before 9am on the day of class. Your top ten count, at most three a week, with at least five before the midterm checkpoint and five after."],
 ["In-class reading assessments",15,"Reading assessments","Short in-class quizzes, about one a week. An outstanding answer can earn a bonus point that offsets an earlier zero."],
 ["Discussion section participation",15,"Discussion sections","Attendance and participation in your weekly section, assessed by your TA, often through short writing prompts."],
 ["Perusall exercises",10,"Perusall","Three social-annotation exercises, each with about 8 to 10 substantive comments spread across the reading."],
 ["Friendship project",10,"Friendship project","Begins with Aristotle’s Eudemian Ethics 7 on March 24. Keep a daily friendship journal for one week, discuss it with a small group outside class, present your group’s findings to your section, then write a 1,000-word essay on what you learned."]
];
const ge=document.getElementById("grades");if(ge)ge.innerHTML=G.map(g=>`<li class="g"><span>${esc(g[0])}</span><span class="bar" aria-hidden="true"><i style="width:${g[1]/30*100}%"></i></span><span class="p">${g[1]}%</span></li>`).join("");
const re=document.getElementById("reqs");if(re)re.innerHTML=G.map(g=>`<div class="card"><h3>${esc(g[2])} <span style="font:500 15px Inter,sans-serif;color:var(--soft)">${g[1]}%</span></h3><p>${esc(g[3])}</p></div>`).join("");
// jump to a class from the home page strip or a shared link
if(sched&&/^#s\d+$/.test(location.hash)){setFilter("all");const el=document.querySelector(location.hash);if(el){el.classList.add("hl");el.scrollIntoView({block:"center"})}}
// label table cells for the stacked phone layout
for(const c of document.querySelectorAll(".stack td")){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest("table").rows[0].cells[i]?.textContent||""}
}

