{
const themes=[
 {t:"Socratic mimēsis and performance",g:"μίμησις",d:"How Socrates does philosophy by imitating others, and how the dialogues perform the views they discuss.",p:[
  ["(Re)-reading without Writing?: A Performative Contradiction in Plato's Phaedrus","Ancient Philosophy 46 (1): 89–103, 2026","https://philpapers.org/rec/DUQRWW"],
  ["An-other Socratic Method: Socratic mimēsis in the Hippias Major","Plato Journal 25: 45–54, 2024","https://philpapers.org/rec/DUQASM"],
  ["Two Portraits of Protagoras in Plato: Theaetetus vs. Protagoras","Illinois Classical Studies 47 (2): 359–382, 2023","https://philpapers.org/rec/DUQTPO"],
  ["Performing Philosophy: The Pedagogy of Plato's Academy Reimagined","In Curcio, Ralkowski and Reid (eds.), Paideia and Performance, Parnassos Press, 87–106, 2023","https://philpapers.org/rec/DUQPPT"],
  ["'Οὐκ ἔστιν' (141e8): The Performative Contradiction of the First Hypothesis","In Brisson, Macé and Renaut (eds.), Plato's Parmenides, Academia Verlag, 347–354, 2022","https://philpapers.org/rec/DUQEJE"]]},
 {t:"Women and foreigners in Plato",g:"ξένος",d:"The figures at the edges of the Athenian dialogues, and what Plato does with them.",p:[
  ["Aspasia's Eidolon in Plato's Menexenus","In Carolina Araujo (ed.), Women in the Socratic Tradition, De Gruyter, 59–78, 2025","https://philpapers.org/rec/DUQAEI"]]},
 {t:"Beauty, desire and images",g:"τὸ καλόν",d:"Plato's aesthetics: beauty, erōs and the pictures the soul paints for itself.",p:[
  ["'Riches without Envy': Picturing the words of Philebus 40a10","In Mamary and Trexler Drees (eds.), Politeia: New Readings in the History of Philosophy, SUNY Press, 83–98, 2025","https://philpapers.org/rec/DUQQWE"],
  ["Two Passions in Plato: Diotima's To Kalon as a Reorientation of Imperialistic Erōs","In Reid and Leyh (eds.), Looking at Beauty, Parnassos Press–Fonte Aretusa, 95–110, 2019","https://philpapers.org/rec/DUQTPI"]]},
 {t:"Plato and comedy",g:"κωμῳδία",d:"What the dialogues share with Aristophanes and the comic stage.",p:[
  ["Comedy","Entry in Press and Duque (eds.), The Bloomsbury Handbook of Plato, 140–143","https://philpapers.org/rec/DUQEOQ"],
  ["Metatheatre","Entry in Press and Duque (eds.), The Bloomsbury Handbook of Plato, 287–289","https://philpapers.org/rec/DUQEOQ-2"]]}
];
const talks=[
 ["2026","Plato and Aristophanes: Philosophy as Double Alienation","Society for Ancient Greek Philosophy, Plato and Comedy panel"],
 ["2026","The Return of the Repressed: Family Drama of the Republic 8 and 9","Invited lectures, University of Sydney and University of Melbourne"],
 ["2026","“Still Is Still Moving to Me”: Parmenidean Being and the Block Universe","International Association for Presocratic Studies, Madrid",0,"https://www.presocraticstudies.org/iaps9-accepted-papers"],
 ["2026","Philosophical Projects: Bringing Everyday Life into Intro to Philosophy","The Gadfly Symposium, Disruptive Pedagogies in Philosophy, Eastern Washington University",0,"https://philevents.org/event/show/144194"],
 ["2026","Comments on John Proios, “The Dynamics of Social Transformation in Republic VIII”","19th West Coast Plato Workshop, Chapman University",0,"https://westcoastplatoworkshop.com/meeting2026.html"],
 ["2026","Comments on Nicholas R. Baima, “Persuasion and Punishment in the Afterlife Myths of the Phaedo and the Gorgias”","47th Boston Area Colloquium in Ancient Philosophy, Saint Anselm College",0,"https://www.holycross.edu/document/bacap-47th-annual-program-202526"],
 ["2026","Comments on Jessica Polish, “Perhaps Some of You May Think I am Jesting”","25th Ancient Philosophy Society conference, NYU",0,"https://www.ancientphilosophysociety.org/website/wp-content/uploads/2026/03/PROGRAM-APS-2026-final.pdf"],
 ["2026","Erotic Disorders: Platonic Models of Eros as Disordered Desire","University of Kentucky Graduate Conference, “Eros Across Time and Tradition”",1,"https://drive.google.com/file/d/1I5-9t8AM0K6XxCHtkmNbZ4Xw2szkXGwG/view?usp=sharing"],
 ["2025","Socrates' other, mimetic method","Hippias le sophiste, colloque international, Sorbonne, Paris",0,"https://drive.google.com/file/d/1Krej1VUGJNczoSkZOppHnuq2yONjrT8p/view?usp=sharing"],
 ["2025","Imitation (Mimēsis) as the Cleverest Form of Criticism","Symposium Platonicum on the Theaetetus, Universidad Complutense de Madrid",0,"https://platosociety.org/xiv-symposium-platonicum-programme-with-abstracts/"],
 ["2024","The Multiple Audience(s) of Socrates' Apologia","West Coast Plato Workshop, Seattle University"],
 ["2024","Acting Out Philosophy: Socrates becoming Diotima in Plato's Symposium","Institute for Advanced Studies in the Humanities, Binghamton University",0,0,"https://drive.google.com/file/d/1ZeLI56py1-5yacvRdXBdqZrIQxcVTfTT/view?usp=drive_link"],
 ["2023","The figure of Aspasia in Plato's Menexenus","International Society for Socratic Studies, Rio de Janeiro"],
 ["2023","Another Socratic method: Socratic mimesis","University of Patras, Greece"],
 ["2023","To epieikes in Aristotle's Nicomachean Ethics 5.10","University of Hawaiʻi at Mānoa"],
 ["2022","Individuation in Heraclitus","International Association for Presocratic Studies, Delphi"],
 ["2022","Re-imagining the Pedagogy of the Platonic Academy","Symposium on the Heritage of Western Greece, Syracuse, Sicily"],
 ["2021","“Socratic Mimēsis,” or the Poetic Imagining, of ‘the Laws’ in the Crito","Society for Ancient Greek Philosophy, Plato's Poetic Imagination panel",0,0,"https://binghamton.zoom.us/rec/share/6gStV3arHGT2zpX3dNXY5W-Oscp5sQUXKSN9IQQe9GKT3ZlTlFB1xu4itMQMurZg.TskAHzSlX9ID3Tc-"],
 ["2021","Author-meets-Critics panel on William Altman's Ascent to the Good","Society for Ancient Greek Philosophy",0,0,"https://binghamton.zoom.us/rec/share/WCLIW4KndyJq7jGrUFJg-tOZKvjo-f-_hz2L903jq5pQr9T87IkRbFNTiqsNFHEK.BdloZOi24oMFlN2O"],
 ["2021","Aristotle's To Epieikes: The Completion of Justice","Society for Ancient Greek Philosophy, Aristotle Work in Progress Group",0,0,"https://youtu.be/beFuVzsVo9Y"],
 ["2021","Comments on Strandberg, “Protagoras and the Problem of False Opinions”","American Philosophical Association, Eastern Division",0,0,"https://youtu.be/IkcvpX_28p8"]
];
const courses=[
 ["Platonic and Socratic Mimēsis","Graduate seminar · Spring 2021, Spring 2026","https://sites.google.com/binghamton.edu/platonicandsocraticmimesis/home"],
 ["Plato and Aristotle: Republic and Ethics","Introductory undergraduate · Spring 2026","https://sites.google.com/view/platoandaristotle2026/home"],
 ["Plato and Aristotle: Survey","Introductory undergraduate · Spring 2023, 2024, 2025","https://sites.google.com/view/plato-and-aristotle/home"],
 ["Latin American Philosophy","Advanced undergraduate and graduate · Fall 2024","https://sites.google.com/view/latinamericanphilosophy/home"],
 ["The Stoics and Politics","Advanced PPL course · Fall 2023","https://docs.google.com/document/d/1znpeZv6DJC5vwF0HszgpWxoc_ESgP4Zol-BhTtfZIss/edit?usp=sharing"],
 ["Philosophy and Comedy","Advanced PPL course · Spring 2023","https://docs.google.com/document/d/1wpoDbvW3C4oEkOAOYTLhDFkpX4Pt5Z1ijV2Z4AJvx64/edit?usp=sharing"],
 ["Thinking Performance","Advanced seminar · Fall 2022","https://docs.google.com/document/d/1e34a93W_1uti1o3drwWvHDb7-psGdsUh_GU03AWlTzI/edit?usp=sharing"],
 ["Introduction to Philosophy","Introductory undergraduate · Fall 2022, 2023, 2024","https://sites.google.com/view/introphilbu2024/home"],
 ["Philosophy as a Way of Life","Advanced undergraduate · Fall 2021","https://docs.google.com/document/d/1viHKEfRVh3OBPcN9fTh4MZyvkrdDvyQib_12Z8sbG7Y/edit?usp=sharing"]
];
// Abstracts, keyed by PhilPapers record id. Add more here; papers without one show no toggle.
const abstracts={
 "DUQRWW":"At the heart of the Phaedrus lies a performative contradiction. On the one hand, Socrates lambasts writing, and on the other hand, he depends on writing for re-reading, in both a literal and figurative sense. Socrates has Phaedrus re-read the beginning of Lysias’ speech twice (262d, 263e), and in so doing demonstrates the power of re-reading all kinds of speeches.",
 "DUQASM":"There is another Socratic method, Socratic mimēsis, and an instance of this is when Plato has Socrates play ‘the annoying questioner’ in the Hippias Major. Other interpreters have suggested that the reasons for Socrates’s dramatic play are depersonalization and distance. I argue for viewing Socrates’s role-playing as a way to dramatize the inner dialogue that happens inside one’s mind in what we may call conscience. Hippias the sophist lacks a conscience: his focus is acquisitive as opposed to inquisitive. Plato has staged a pedagogical theater of Hippias’s failed lesson for the benefit of Plato’s audience, the listeners/readers of the dialogue."
};
const absOf=u=>abstracts[String(u).split("/rec/")[1]];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
if($("themes"))$("themes").innerHTML=themes.map(x=>`<div class="theme"><h3>${esc(x.t)} <i lang="grc">${esc(x.g)}</i></h3><p>${esc(x.d)}</p><ul class="pubs">${x.p.map(p=>`<li><a class="t" href="${esc(p[2])}">${esc(p[0])}</a><br><span class="v">${esc(p[1])}</span>${absOf(p[2])?`<details class="abs"><summary>Abstract</summary><p>${esc(absOf(p[2]))}</p></details>`:""}</li>`).join("")}</ul></div>`).join("");
if($("courses"))$("courses").innerHTML=courses.map(c=>`<li>${c[2]?`<a class="t" href="${esc(c[2])}">${esc(c[0])}</a>`:`<span class="t">${esc(c[0])}</span>`}<br><span class="v">${esc(c[1])}</span></li>`).join("");
if($("talklist"))$("talklist").innerHTML=talks.map(t=>`<li><span class="y">${t[0]}</span><span><span class="t">${esc(t[1])}</span>${t[3]?'<span class="tag">Keynote</span>':''}<br><span class="p">${t[4]?`<a href="${esc(t[4])}">${esc(t[2])}</a>`:esc(t[2])}${t[5]?` · <a href="${esc(t[5])}">Recording</a>`:''}</span></span></li>`).join("");
}
