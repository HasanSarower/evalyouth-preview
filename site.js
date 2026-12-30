const $=q=>document.querySelector(q), main=$('main'), nav=$('nav'), modal=$('#modal'), panel=$('#panel')
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
const groups={
 about:['About',0,1,2],
 tasks:['Task Forces',3,4,5,6],
 chapters:['Chapters',...range(7,37)],
 media:['Media Centre',39,38,40],
 join:['Join Us',41,42],
 contact:['Contact',43]
}
const titles=['History','Mission & Strategy','Governance','Youth in evaluation organizations','Global Mentoring Program','E-learning & conferences','Youth-led evaluation']
const name=i=>groups[i]?.[0]||titles[i]||pages[i]?.name
const group=i=>Object.keys(groups).find(g=>g===i||groups[g].includes(+i))
const link=(i,label=name(i))=>`<a href="#${i}">${label}</a>`
const list=ids=>`<div class="list">${ids.map(i=>link(i,(i>=3&&i<=6?'TF0'+(i-2)+'　':'')+name(i))).join('')}</div>`
const photos=['Asia Winter School · Tokyo, Japan, 2025','EvalYouth Management Group · Colombo, 2025','EvalYouth in Bishkek, Kyrgyzstan','European Evaluation Society · 2016','American Evaluation Association · 2019','EvalYouth Africa']
const icon=(paths)=>`<svg viewBox="0 0 48 48" aria-hidden="true">${paths}</svg>`
const globe=icon('<circle cx="24" cy="24" r="20"/><ellipse cx="24" cy="24" rx="9" ry="20"/><path d="M4 24h40M8 12q16 9 32 0M8 36q16-9 32 0"/>')
const marks=[globe,icon('<path d="M24 45Q-6 5 24 3Q54 5 24 45Z"/><circle cx="24" cy="19" r="6"/>'),icon('<circle cx="24" cy="13" r="7"/><path d="M10 41v-4a14 13 0 0 1 28 0v4ZM10 10a6 6 0 1 0 0 12M38 10a6 6 0 1 1 0 12M11 26Q2 26 2 37h3M37 26q9 0 9 11h-3"/>'),icon('<rect x="5" y="9" width="38" height="34" rx="5"/><path d="M5 19h38M15 4v10M33 4v10M15 30l6 6 12-12"/>')]
let slide=1
function frame(){
 return `<button class="photo" aria-label="Enlarge photo" onclick="light(slide)"><img src="images/p${slide}.jpg" alt="${photos[slide]}"></button><div class="caption"><span aria-live="polite">${photos[slide]}</span><button class="circle" aria-label="Previous photo" onclick="step(-1)">←</button><button class="circle" aria-label="Next photo" onclick="step(1)">→</button></div>`
}
function step(n){
 slide=(slide+n+6)%6
 const box=$('#frame')
 if(box){box.querySelector('img').src='images/p'+slide+'.jpg';box.querySelector('img').alt=photos[slide];box.querySelector('span').textContent=photos[slide]}
 if(modal.open)light(slide)
}
function light(i){
 slide=i
 panel.innerHTML=`<img class="large" src="images/p${i}.jpg" alt="${photos[i]}"><div class="caption">${frame().split('<div class="caption">')[1]}`
 if(!modal.open)modal.showModal()
}
function home(){
return `<section class="hero wrap">
<div><div class="eyebrow">${globe} EvalYouth Global Network</div>
<h1>Young voices.<br><em>Global impact.<svg viewBox="0 0 460 28" preserveAspectRatio="none"><path d="M3 23Q151 -8 453 14Q216 6 6 28Z M84 21Q280 -3 442 21Q302 11 84 21"/></svg></em></h1>
<p>We’re a global network of young and emerging evaluators working to put youth at the heart of evaluation.</p>
<div class="actions"><a class="btn" href="#about">About EvalYouth <span>→</span></a><a class="under" href="#chapters">Find your chapter ↗</a></div></div>
<div class="album">
<svg class="rays" viewBox="0 0 90 90"><path d="M19 23l41 37M56 7l16 40M5 64l39 8"/></svg>
<svg class="loop" viewBox="0 0 240 180"><path d="M238 5C223 125 64 186 68 114C73 61 203 110 4 173"/></svg>
<div id="frame">${frame()}</div></div></section>
<div class="band"><div class="wrap stats">${[['7','Regional chapters','regional'],['20+','National chapters','national'],['4','Task forces','tasks'],['2015','Year founded',0]].map(([n,t,url],i)=>link(url,`<i>${marks[i]}</i><div><strong>${n}</strong>${t}</div>`)).join('')}</div></div>
<section class="wrap feature"><img src="images/p0.jpg" alt="${photos[0]}"><div><div class="eyebrow">Chapter spotlight</div><h2>EvalYouth Asia</h2><p>Since December 2019, EvalYouth Asia has connected young evaluators across the Asia-Pacific region. The chapter brings together around 100 members from 20 countries.</p><a class="under" href="#8">Explore the Asia chapter →</a></div></section>
<section class="wrap partners"><div class="eyebrow">Our partners</div>${['EvalPartners','IOCE','UNFPA'].map((t,i)=>`<img src="images/${i+1}.png" alt="${t}">`).join('')}</section>`
}
const intro={about:'In 2015, 23 young and emerging evaluators launched EvalYouth in Kathmandu, Nepal, during the Second Global Evaluation Forum. Today, the network is part of EvalPartners.',tasks:'Four volunteer teams help young evaluators take leadership roles, find mentors, learn together and involve young people in evaluation.',join:'Volunteer with a task force or a chapter to gain practical experience and connect with other evaluators.',media:'Explore photographs, recordings and practical resources from across the network.'}
function directory(id){
 const ids=groups[id].slice(1)
 if(id==='chapters')return `<div class="tabs">${link('regional','Regional & language groups')}${link('national','National chapters')}${link(37)}</div><h2 id="regional">Regional & language groups</h2>${list(range(7,14))}<h2 id="national">National chapters</h2>${list(range(15,36))}`
 return `${id==="join"?mock():""}<p>${intro[id]}</p>${list(ids)}`
}
function article(i){
 if(i===39)return '<div class="gallery">'+photos.map((t,j)=>`<button onclick="light(${j})"><img src="images/p${j}.jpg" alt="">${t}</button>`).join('')+'</div>'
 if(i===38)return '<div class="list">'+videos.map(([v,t])=>`<a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${v}">${t}</a>`).join('')+'<a target="_blank" rel="noopener" href="https://www.youtube.com/channel/UC5glSYDLvUub097giZRYWpA">Full YouTube channel</a></div>'
 if(i===43)return '<h2>General enquiries</h2>'+['evalyouth@gmail.com','info@evalyouth.org','Chair · Ana Erika Lareza|a.e.lareza@gmail.com','Vice-Chair · Lea Corsetti|leacorsetti@gmail.com','Vice-Chair · Baraka Mfilinge|mfilingebaraka1234@gmail.com'].map(x=>{let a=x.split('|'),m=a.pop();return (a.length?'<h3>'+a+'</h3>':'')+'<p><a href="mailto:'+m+'">'+m+'</a></p>'}).join('')+'<h2>Social channels</h2><div class="links"><a href="https://www.linkedin.com/in/evalyouth/">LinkedIn ↗</a><a href="https://www.facebook.com/EvalYouth">Facebook ↗</a>'+link(38,'Videos')+'</div>'
 let lines=pages[i].lines.slice()
 if(!lines.length)return '<p>EvalYouth lists this chapter but hasn’t published a profile. '+link('contact','Contact the global network')+' for details.</p>'
 if(i>=3&&i<=6){let j=lines.findIndex(x=>x.startsWith('Mission'));if(j>0)lines.push(...lines.splice(0,j))}
 return (i===8?'<img class="wide" src="images/p0.jpg" alt="'+photos[0]+'"><small>'+photos[0]+'</small>':'')+(i===42?mock():'')+lines.map(x=>{
 let clean=x.replace(/<[^>]+>/g,'').trim()
 if(!clean||/^description:?$/i.test(clean))return ''
 let h=clean.length<75&&(clean.endsWith("?")||/^(leadership|mission|founding management|former management|current evalyouth|executive committee|management group members|history of mentoring|components|annual virtual|e-learning webinars|vision|activities|objectives|launch|contact|chapter founders|current leadership|governance|task force [1-4] -|why evalyouth|evalyouth growth)/i.test(clean)||/^<b>[^<]+<\/b>$/.test(x)&&i>=7&&i<=36)
 return h?'<h2>'+clean+'</h2>':'<p>'+x+'</p>'
 }).join('')+(i===8?'<h2>National chapters in Asia</h2>'+list(range(20,23)):'')
}
function mock(){
return `<form id="volunteer" autocomplete="off" onsubmit="event.preventDefault();this.reset();this.innerHTML='<h2>Mock application complete</h2><p>Nothing was sent or saved.</p><button type=button class=under onclick=render()>Try again</button>';this.focus()" tabindex="-1">
<div class="eyebrow">Volunteer application · Local mock form</div>
<p>Use sample details. Nothing is sent or saved.</p>
<label>Name<input required pattern=".*\\S.*" placeholder="Sample name"></label>
<label>Email<input required type="email" placeholder="sample@example.com"></label>
<label>Preferred task force<select required><option value="">Choose a team</option>${titles.slice(3).map(x=>'<option>'+x+'</option>').join('')}</select></label>
<button class="btn">Simulate submission →</button></form>`
}
function toggleMenu(force){
 const open=force??!nav.classList.contains('open')
 nav.classList.toggle('open',open);$('.menu').setAttribute('aria-expanded',open)
}
function closeMenus(){document.querySelectorAll('details[open]').forEach(d=>d.open=false)}
function searchSite(){
 closeMenus();toggleMenu(false)
 panel.innerHTML='<div class="search"><h2>Search EvalYouth</h2><input type="search" aria-label="Search network" placeholder="Try Asia, mentoring, leadership…"><div id="results"></div></div>'
 modal.showModal()
 const input=panel.querySelector('input')
 input.oninput=()=>{
 let q=input.value.trim().toLowerCase()
 const hits=[...Object.keys(groups),...range(0,42)].filter(i=>(name(i)+' '+(pages[i==='contact'?43:i]?.lines?.join(' ').replace(/<[^>]+>/g,'')||'')+(i===38?videos.flat().join(' '):'')).toLowerCase().includes(q))
 $('#results').innerHTML=q?(hits.length?list(hits):'<p>No matches. Try another term.</p>'):list([8,4,39,'join'])
 }
 input.focus();input.oninput()
}
function render(){
 modal.close();toggleMenu(false)
 let target=location.hash.slice(1),id=['regional','national'].includes(target)?'chapters':target
 if(!Object.hasOwn(groups,id)&&!/^([0-9]|[1-3][0-9]|4[0-3])$/.test(id))id='home'
 if(id==='43')id='contact'
 let g=group(id)
 nav.innerHTML=['about','tasks','chapters','media'].map(k=>`<details ${g===k?'class="active"':''}><summary>${name(k)}</summary><div>${link(k,'Explore '+name(k))}${k==='chapters'?link(8,'EvalYouth Asia')+link('regional','Regional chapters')+link('national','National chapters')+link(37):groups[k].slice(1).map(i=>link(i)).join('')}</div></details>`).join('')+link('contact')
 nav.querySelectorAll('summary').forEach(s=>s.onclick=()=>{if(!s.parentElement.open)closeMenus()})
 let heading=id==='8'?'EvalYouth Asia':id==='contact'?'Contact us':name(id)
 document.title=id==='home'?'EvalYouth Global Network':heading+' | EvalYouth'
 main.innerHTML=id==='home'?home():`<section class="wrap inner"><div class="crumb">${link('home','Home')} / ${id!==g?link(g)+' / ':''}${heading}</div><div class="layout"><article><h1>${heading}</h1>${id===g&&id!=='contact'?directory(id):article(id==='contact'?43:+id)}</article><aside><div class="eyebrow">${name(g)}</div>${list((g==='chapters'?['chapters',...range(7,14),37]:groups[g].slice(1)).filter(x=>x!=id&&g!=='contact'))}${link('join','Volunteer with us →')}</aside></div></section>`
 main.focus({preventScroll:true});window.scrollTo(0,0)
 if(target==='regional'||target==='national')$('#'+target).scrollIntoView()
}
window.onhashchange=render
document.addEventListener('click',e=>{
 if(!e.target.closest('details'))closeMenus()
 if(!e.target.closest('header'))toggleMenu(false)
 const a=e.target.closest('a')
 if(a){toggleMenu(false);modal.close();if(a.hash&&a.hash===location.hash&&a.getAttribute('href').startsWith('#')){e.preventDefault();render()}}
 if(e.target===modal)modal.close()
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){closeMenus();toggleMenu(false)}
 if(modal.open&&panel.querySelector('.large')&&['ArrowLeft','ArrowRight'].includes(e.key))step(e.key==='ArrowLeft'?-1:1)
})
modal.onclose=()=>{if($('#frame'))$('#frame').innerHTML=frame()}
render()
