(function boot(){
 const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>Array.from(el.querySelectorAll(s))
 const reader=$('#reader'),home=$('#home'),modal=$('#modal'),dialog=$('dialog')
 let cur, currentSection, jumpTo, searchIndex, resumeTimer
 const get=(key,def='')=>{try{return localStorage.getItem('geometry.tutorial.'+key)||def}catch{return def}}
 const set=(key,val)=>{try{localStorage.setItem('geometry.tutorial.'+key,val)}catch{}}
 const top=()=>scrollTo(0,0)
 const close=()=>{if(dialog.open)dialog.close()}
 dialog.addEventListener('close',()=>{if(!dialog.open)modal.replaceChildren()})
 function show(content,style=''){
  dialog.className=style
  modal.innerHTML=typeof content==='string'?content:content.innerHTML
  dialog.showModal()
  dialog.scrollTop=0
 }
 const escapeText=s=>{let temp=document.createElement('div');temp.textContent=s;return temp.innerHTML}
 function doSearch(){
  if(!searchIndex){
   searchIndex=[]
   chapters.forEach(ch=>{
    const a=$('#article'+ch.id).content
    const key='#ch'+ch.id
    const entry=(title,tag,txt='')=>searchIndex.push({title,tag:key+tag,chapter:ch.id+' · '+ch.name,txt})
    const en=['Getting started SymPy','Numbers Vectors matrices','Linear equations LU Gaussian','projective homogeneous','calculus derivative','interpolation approximation polynomial','splines Bézier Bezier NURBS','nonlinear transformations surfaces','vector algebra dot cross products','SDF signed distance','triangle mesh marching cubes','images voxels CT','references books papers']
    entry(ch.name,'',ch.desc+' '+en[ch.num-1])
    if(ch.lab)entry('实验 · '+ch.lab,'/lab',ch.topic)
    const body=$('.bodycopy',a).cloneNode(true)
    $$('svg,.katex,.codebar,.lab',body).forEach(e=>e.remove())
    $$('.bodycopy > h2',a).forEach(h=>{
     let text='',el=$('#'+h.id,body).nextElementSibling
     while(el&&el.tagName!=='H2'){text+=el.textContent+' ';el=el.nextElementSibling}
     entry(h.textContent,'/'+h.id,text.replace(/\s+/g,' '))
    })
   })
  }
  show('<input id="query" type="search" autocomplete="off" aria-label="搜索教程" placeholder="搜索章节、概念或代码…"><div class="results"></div>','lookup')
  let input=$('#query')
  input.focus()
  const update=()=>{
   const word=input.value.trim().toLowerCase()
   const hits=word?searchIndex.filter(o=>(o.title+' '+o.txt).toLowerCase().includes(word)).sort((a,b)=>Number(b.title.toLowerCase().includes(word))-Number(a.title.toLowerCase().includes(word))):searchIndex.filter(o=>!o.tag.includes('/'))
   $('.results').innerHTML=hits.map(({tag,title,chapter,txt})=>{
    const ix=txt.toLowerCase().indexOf(word)
    let label=chapter
    if(word&&ix>=0&&!title.toLowerCase().includes(word))label+=` · …${txt.slice(Math.max(0,ix-13),ix+word.length+21)}…`
    const mark=t=>{let start=t.toLowerCase().indexOf(word)
     return (start<0||!word)?escapeText(t):escapeText(t.slice(0,start))+'<mark>'+escapeText(t.slice(start,start+word.length))+'</mark>'+escapeText(t.slice(start+word.length))}
    return `<a href="${tag}">${mark(title)}<span>${mark(label)}</span></a>`
   }).join('')||'<p>没有匹配的内容，试试“向量”或“曲面”。</p>'
   $('.results').scrollTop=0
  }
  input.oninput=update
  input.onkeydown=e=>{if(!e.isComposing&&e.key==='Escape'){e.preventDefault();close();return}if(!e.isComposing&&e.key==='Enter')$('.results a')?.click();if(e.key==='ArrowDown')$('.results a')?.focus()}
  update()
 }
 function setFilter(f){
  $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.filter===f))
  $$('.card').forEach(card=>card.hidden=f!=='0'&&card.dataset.group!==f)
  $('.toolbar small').textContent=$$('.card:not([hidden])').length
  $('.appendix').hidden=f!=='0'
 }
 function setLayout(l){
  $$('[data-layout]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.layout===l))
  $('#cards').classList.toggle('list',l==='list')
  set('layout',l)
 }
 function sizeMath(){
  if(!cur)return
  $$('.math.inline',reader).forEach(el=>{el.classList.remove('wide');if(el.clientWidth>0&&el.scrollWidth>el.clientWidth+2)el.classList.add('wide')})
 }
 function scrollTrack(){
  const scrollY=window.scrollY
  $('.progress').style.transform='scaleX('+(cur?Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)):0)+')'
  $('.to-top').hidden=scrollY<innerHeight*.85
  if(!cur)return
  const active=$$('article h2').filter(e=>e.getBoundingClientRect().top<innerHeight*.27+45).at(-1)||$('article h2')
  if(currentSection!==active?.id){
   currentSection=active?.id
   $$('.toc a').forEach(a=>a.classList.toggle('current',currentSection&&a.hash.endsWith('/'+currentSection)))
   const now=$('.toc a.current'),side=$('aside')
   if(now&&side.clientHeight>0&&(now.offsetTop+now.offsetHeight>side.scrollTop+side.clientHeight||now.offsetTop<side.scrollTop))side.scrollTop=now.offsetTop-40
  }
  if(cur.lab){
   clearTimeout(resumeTimer)
   resumeTimer=setTimeout(()=>{if(cur?.lab)set('last',cur.id+(currentSection&&scrollY>110?'/'+currentSection:''))},150)
  }
 }
 function render(){
  close()
  const [part,tag]=location.hash.slice(1).split('/')
  const next=chapters.find(c=>'ch'+c.id===part),labs=part==='labs'
  let change=cur!==next
  document.body.classList.toggle('labs',labs)
  $$('[data-page]').forEach(link=>link.classList.toggle('active',link.dataset.page===part))
  reader.hidden=!next; home.hidden=!!next
  document.title=(next?next.name:labs?'交互实验':'程序员的几何学')+' · 几何手册'
  cur=next
  if(next){
    if(change){
     currentSection=null
     reader.replaceChildren($('#article'+cur.id).content.cloneNode(true))
     if(cur.lab)mountLab(cur.num)
     $$('details',reader).forEach(el=>el.addEventListener('toggle',()=>{sizeMath();scrollTrack()}))
    }
    jumpTo=tag&&/^(s\d+|lab)$/.test(tag)?$('#'+tag,reader):null
    sizeMath()
  }else{
    reader.replaceChildren()
    if(part==='contents'||part==='labs')setFilter('0')
    const last=get('last'), saved=chapters.find(o=>o.id===last.split('/')[0]&&o.lab)
    if(saved){
     $('.cta').href='#ch'+last
     $('.cta').firstChild.textContent='继续学习 '
     $('.cta').title='第 '+saved.id+' 章 · '+saved.name
    }
    $('.toolbar h2').firstChild.textContent=labs?'交互实验 ':'章节目录 '
    $$('.card').forEach((card,k)=>{
     const c=chapters[k]
     card.href='#ch'+c.id+(labs?'/lab':'')
     $('h3',card).textContent=labs?c.lab:c.name
     $('p',card).textContent=labs?c.topic:c.desc
     $('.duration',card).lastChild.textContent=labs?' 互动':c.time+' 分钟'
    })
    jumpTo=part==='contents'?$('#contents'):null
  }
  const jump=()=>{if(jumpTo)jumpTo.scrollIntoView({block:'start'});else top();scrollTrack()}
  jump()
  document.fonts.ready.then(()=>{sizeMath();jump()})
 }
 async function interact(b){
  const op=b.dataset.act
  if(op==='top'){top();return}
  if(op==='search')doSearch()
  if(op==='guide')show($('#guide'))
  if(op==='menu')show($('#mobile-nav'))
  if(op==='close')close()
  if(op==='sections')show('<h2>本章目录</h2>'+$('aside .toc').outerHTML+($('.lablink')?.outerHTML||''))
  if(op==='reset')mountLab(cur.num)
  if(op==='zoom'||b.tagName==='FIGURE'){
   const f=b.closest('figure')
   show($('svg[role="img"]',f)?.outerHTML+$('figcaption',f).outerHTML,'zoomed')
  }
  if(op==='copy'||op==='download'){
   const code=$('pre code',b.closest('.code')).textContent
   if(op==='download'){
    const a=document.createElement('a')
    a.href=URL.createObjectURL(new Blob([code+'\n'],{type:'text/plain;charset=utf-8'}))
    a.download=`geometry-${cur.id}-${b.dataset.num}.py`
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),2000)
   }else{
    let ok=false
    try{await navigator.clipboard.writeText(code);ok=true}
    catch{
     const inp=document.createElement('textarea')
     inp.value=code;inp.style.position='fixed';document.body.append(inp);inp.select()
     ok=document.execCommand('copy');inp.remove()
    }
    $('span',b).textContent=ok?'已复制':'请手动复制'
    setTimeout(()=>$('span',b).textContent='复制',1800)
   }
  }
  if(b.dataset.layout)setLayout(b.dataset.layout)
  if(b.dataset.filter)setFilter(b.dataset.filter)
 }
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]')
  if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){
   e.preventDefault();close()
   if(location.hash!==a.hash)history.pushState(null,'',a.hash)
   render()
   return
  }
  const b=e.target.closest('button,figure')
  if(b)interact(b)
  if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}
 })
 document.addEventListener('keydown',e=>{if(!e.isComposing&&e.key==='/'&&!dialog.open&&!e.altKey&&!e.ctrlKey&&!e.metaKey){e.preventDefault();doSearch()}})
 window.addEventListener('resize',()=>{sizeMath();scrollTrack()})
 window.addEventListener('scroll',scrollTrack,{passive:true})
 window.addEventListener('hashchange',render)
 history.scrollRestoration='manual'
 setLayout(get('layout','grid'))
 render()
})();
