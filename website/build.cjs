const fs=require('node:fs')
process.chdir(__dirname)
const read=f=>fs.readFileSync(f,'utf8'),b64=f=>fs.readFileSync(f).toString('base64')
const {chapters,icon:i,logo}=require('./data.js'), art=require('./art.js')
const high=require('highlight.js/lib/core')
high.registerLanguage('python',require('highlight.js/lib/languages/python'))
const md=require('markdown-it')({html:true}).use(require('markdown-it-dollarmath').default,{
 allow_space:true,allow_digits:true,double_inline:true,allow_labels:false,
 renderer:(content,{displayMode})=>require('katex').renderToString(content,{displayMode,strict:'ignore',throwOnError:true})
})
let codeCount
md.renderer.rules.fence=(tokens,idx)=>{
 const code=tokens[idx].content.trimEnd(), num=++codeCount
 return `<div class="code"><div class="codebar"><b>Python</b><button data-act="copy">${i('copy',15)} <span>复制</span></button><button data-act="download" data-num="${num}" title="下载 Python 文件" aria-label="下载 Python 文件">${i('download',16)}</button></div><pre tabindex="0"><code>${high.highlight(code,{language:'python'}).value}</code></pre></div>\n`
}
function chapter(ch){
 const {num:n,id,name,desc,lab}=ch
 const path='src/'+id+'.md',raw=fs.existsSync(path)?read(path):'## 示例\n\n<!--LAB-->'
 const count=raw.replace(/<figure>[\s\S]*?<\/figure>/g,'').match(/[\u4e00-\u9fa5]/g)?.length||0
 const time=ch.time=Math.max(4,Math.round(count/245+(raw.match(/```python/g)?.length||0)*2.2+2))
 let headings=[],fig=0,q=0
 codeCount=0
 let html=md.render(raw)
 html=html.replace(/<h2>(.*?)<\/h2>/g,(m,s)=>{
  const tag='s'+(headings.length+1)
  headings.push([tag,s.replace(/<[^>]+>/g,'')])
  return `<h2 id="${tag}">${s.replace(/^([A0-9]+\.\d+) /,'<span class="secno">$1</span> ')}</h2>`
 }).replaceAll('<figure>',()=>`<figure><button type="button" class="zoom" data-act="zoom" aria-label="放大示意图">${i('expand',17)}</button>`)
 .replaceAll('<figcaption>',()=>`<figcaption><b>图 ${n}.${++fig}</b> `)
 .replaceAll('<summary>查看解答</summary>',()=>`<summary>查看解答 ${i('down',16)}</summary>`)
 .replaceAll('<a href="http','<a rel="noopener noreferrer" target="_blank" href="http')
 .replaceAll('<table>','<div class="table-wrap"><table>').replaceAll('</table>','</table></div>')
 .replace('<!--LAB-->',`<section id="lab" aria-label="交互实验" class="lab"><div class="lab-heading"><b class="mini">实验 ${id}</b><strong>${lab}</strong><button data-act="reset">${i('reset',15)} 重置</button></div><div id="demo"></div></section>`)
 const next=chapters[n],prev=chapters[n-2]
 ch.fig=fig;ch.code=codeCount;ch.tasks=html.split('<details>').length-1
 const menu=headings.map(([tag,s])=>`<a href="#ch${id}/${tag}">${s.replace(/^([A0-9]+\.\d+) /,'<span>$1</span> ')}</a>`).join('')
 return `<template id="article${id}">
 <div class="reader wrap">
 <aside><a href="#contents" class="back">${i('back',16)} 章节目录</a><div class="aside-title">本章内容</div><nav class="toc">${menu}</nav>
 ${lab?`<a class="lablink" href="#ch${id}/lab">${i('play',15)} 跳转到交互实验</a>`:''}</aside>
 <article>
 <button class="section-menu" data-act="sections">${i('list',17)} 本章目录</button>
 <div class="meta"><span class="eyebrow">${lab?'CHAPTER '+id:'APPENDIX A'}</span><span>${i('time',15)} 约 ${time} 分钟</span></div>
 <h1>${name}</h1>
 <div class="bodycopy">${html}</div>
 <div class="turns"><a href="#${prev?'ch'+prev.id:'contents'}"><span>${i('back',16)} ${prev?'上一章':'返回'}</span><b>${prev?.name||'章节目录'}</b></a><a href="#${next?'ch'+next.id:'contents'}"><span>${next?next.lab?'下一章':'附录 A':'返回'} ${i('arrow',16)}</span><b>${next?.name||'章节目录'}</b></a></div>
 </article></div></template>`
}
const articles=chapters.map(chapter).join('\n')
const cards=chapters.slice(0,12).map(({num,id,group,name,desc,time,lab,topic})=>`
<a class="card" data-group="${group}" data-ch="${id}" href="#ch${id}">
 <div class="card-pic"><span class="ordinal">${id}</span>${art(num)}${i('out',19)}</div>
 <div class="card-copy"><h3>${name}</h3><p>${desc}</p></div>
 <span class="duration">${i('time',14)}${time} 分钟</span>
</a>`).join('')
const katex=read('node_modules/katex/dist/katex.min.css').replace(/src:url\((fonts\/[^)]+\.woff2)\)[^}]+/g,(_,f)=>'src:url(data:font/woff2;base64,'+b64('node_modules/katex/dist/'+f)+') format("woff2")')
const menu=`<a href="#contents" data-page="contents">章节目录</a><a href="#labs" data-page="labs">交互实验</a><a href="#chA" data-page="chA">延伸阅读</a>`
const homepage=`<section class="hero wrap">
<div class="hero-copy"><div class="eyebrow">GEOMETRY FOR PROGRAMMERS</div>
<h1>程序员的几何学</h1>
<p>从平面上的点到三维世界的曲面，用图解、交互实验和 Python 代码，学会用几何解决编程问题。</p>
<div class="actions"><a class="cta" href="#ch01">开始学习 ${i('arrow',19)}</a><button class="guide" data-act="guide">${i('book',19)} 阅读指南</button></div></div>
<div class="hero-drawing"><span></span><img width="1536" height="1024" alt="一条管状曲线织成三叶结，表面的经纬网格显示出弯曲的方向" src="data:image/webp;base64,${b64('trefoil.webp')}"><span></span></div>
</section>
<section class="wrap catalogue" id="contents">
<div class="toolbar"><h2>章节目录 <small>12</small></h2>
<div class="filters">${['全部','几何基础','曲线与曲面','空间与建模'].map((s,j)=>`<button data-filter="${j}" aria-pressed="${!j}">${s}</button>`).join('')}</div>
<div class="layouts"><button aria-label="网格视图" title="网格视图" data-layout="grid" aria-pressed="true">${i('grid',18)}</button><button aria-label="列表视图" title="列表视图" data-layout="list" aria-pressed="false">${i('list',19)}</button></div></div>
<div id="cards">${cards}</div>
<a class="appendix" href="#chA"><span>附录 A</span><b>资料与延伸阅读</b>${i('arrow',21)}</a></section>`
const result=`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>程序员的几何学 · 几何手册</title>
<meta name="description" content="12 章中文几何编程教程，含交互图解、Python 代码、练习与参考解答。">
<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(logo.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))}">
<style>${katex}\n${read('site.css')}</style></head>
<body>
<header><div class="wrap head">
<a href="#home" aria-label="几何手册首页" class="brand">${logo}几何手册</a>
<nav class="toplinks">${menu}</nav>
<button class="search" data-act="search" aria-label="搜索教程">${i('search',18)}<span>搜索教程</span><kbd>/</kbd></button>
<button class="menu" data-act="menu" aria-label="菜单">${i('menu',22)}</button>
</div><div class="progress"></div></header>
<main id="home">${homepage}</main><main id="reader" hidden></main>
<footer class="wrap"><div><strong>几何手册</strong> · 依据 <a href="https://www.manning.com/books/geometry-for-programmers" target="_blank" rel="noopener noreferrer">Geometry for Programmers ${i('out',13)}</a> 目录编写</div><button data-act="top">回到顶部 ${i('up',15)}</button></footer>
<button data-act="top" class="to-top" aria-label="回到顶部" hidden>${i('up',19)}</button>
<dialog><button class="close" aria-label="关闭" data-act="close">${i('close',22)}</button><div id="modal"></div></dialog>
<template id="mobile-nav"><nav class="nav-modal">${menu}<button data-act="guide">阅读指南</button></nav></template>
<template id="guide">
<h2>阅读指南</h2>
<p>这套中文教程依照 Oleksandr Kaleniuk 的《Geometry for Programmers》公开目录独立编写。正文、示例与练习均为本教程设计。</p>
<h3>从哪里开始</h3>
<p>只要会写简单的 Python 函数，就可以<a href="#ch01">从第 1 章开始</a>。想处理路径动画，可以先看<a href="#ch05">切线</a>与<a href="#ch07">样条</a>。想制作三维模型，可以从<a href="#ch09">向量运算</a>读到<a href="#ch12">体素</a>。</p>
<h3>怎样做实验</h3>
<p>每章有一项<a href="#labs">交互实验</a>。先做预测，再调滑块验证。点示意图可以放大。章末练习可以逐题展开解答。</p>
<h3>运行代码</h3>
<p>交互实验直接在浏览器中运行。Python 示例可复制或下载到本地，建议使用 Python 3.11。部分示例需要先在终端安装两个库。</p>
<pre>python3 -m pip install numpy sympy</pre>
<p>将代码保存为 <code>demo.py</code>，在文件所在目录运行 <code>python3 demo.py</code>。每段示例都能单独运行。</p>
<p class="muted">页面可离线使用。阅读位置和视图设置仅在当前浏览器允许本地存储时保留。按 / 搜索，按 Esc 关闭弹窗。</p>
</template>
${articles}
<script>const chapters=${JSON.stringify(chapters)};
${read('labs.js')}
${read('app.js')}
</script>
<!-- KaTeX license
${read('node_modules/katex/LICENSE').replaceAll('--','—')}
-->
</body></html>`
fs.writeFileSync('../index.html',result)
console.table(chapters.map(({id,time,fig,code,tasks})=>({id,time,fig,code,tasks})))
