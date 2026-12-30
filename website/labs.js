function mountLab(n){
 const root=document.querySelector('#demo')
 const defs=[
 ['拖动图中的点 P，或用滑块微调坐标。试试把 P 放到外接方框的四个角。',['横坐标 x',80,160,1,132],['纵坐标 y',54,106,1,96],['半径 r',5,23,1,20]],
 ['拖动顶点 C。底边 AB 长 6，试着让三角形的质量 q 接近 1，再把 C 拉到底边上。',['顶点 x',-2,8,.1,4],['顶点高度',0,6,.01,3]],
 ['实线满足 y = 8 − 2x，虚线满足 y = mx + b。把 m 调到 −2，再改变 b。',['斜率 m',-3,1,.05,-.5],['截距 b',0,10,.1,3.5]],
 ['分母为 1 + ky。取 k = 0 看原图，取 k = 1/3 对照正文。虚线保留原始轮廓。',['系数 k',0,60,1,20,v=>v===20?'1/3':(v/60).toFixed(3)]],
 ['实线是 y = t²，灰线是 t = 2 处的切线。让步长从正负两侧靠近零，观察虚线。',['步长 h',-1.5,1.5,.01,1]],
 ['改变第 2 分钟的水位。实线经过所有读数，虚线使竖直残差的平方和最小。',['水位 / 厘米',9,19,.1,13]],
 ['空心点表示两轮中间结果，黑点是最终位置。先固定 t，再移动左上控制点。',['参数 t',0,1,.01,.5],['P₁ 高度',0,2.5,.05,2]],
 ['左侧为原始书页，右侧为校正结果。黑线表示文字基线。试着消除中间一列的偏移。',['弯曲量 / px',0,20,1,20],['校正量 / px',0,20,1,10]],
 ['n 表示单位法线，l 从表面指向光源，θ 是两者的夹角。右侧色块显示正面的相对亮度。',['夹角 θ',0,180,.01,36.87,v=>v.toFixed(2)+'°']],
 ['两个圆的半径都为 5，圆心关于原点 O 对称。灰色区域满足组合函数 ≤ 0，虚线是原来的边界。',['圆心距离',1,12,.1,6],['并集','交集','A 减 B']],
 ['虚线是真实圆周，黑线连接插出的过零点。改变采样密度，观察折线何时开始接近圆周。',['横向格数',6,32,2,10],['半径 r',.55,1.85,.05,1.4]],
 ['左图的灰度大于或等于阈值时，中图对应位置变黑。右图以五格十字处理掩膜，图外按背景计算。',['灰度阈值',20,240,1,120],['膨胀','腐蚀','先腐蚀再膨胀']]
 ][n-1]
 const [hint,...settings]=defs, opts=settings.filter(s=>typeof s[1]==='string')[0], sliders=settings.filter(s=>s!==opts)
 const v=sliders.map(d=>d[4])
 let mode=0
 root.innerHTML=`<svg class="stage ${n<3?'drag':''}" role="img" aria-label="${chapters[n-1].lab}" viewBox="0 0 620 300"></svg>
 <div class="feedback" aria-live="polite"></div>
 <div class="slides">${sliders.map(([label,min,max,step,init],k)=>`<label><span>${label}</span><input aria-label="${label}" type="range" min="${min}" max="${max}" step="${step}" value="${init}"><output></output></label>`).join('')}
 ${opts?`<div class="options">${opts.map((name,k)=>`<button data-mode="${k}">${name}</button>`).join('')}</div>`:''}<div class="lab-desc">${hint}</div></div>`
 const svg=root.querySelector('svg')
 const controls=[...root.querySelectorAll('input')]
 const btns=[...root.querySelectorAll('.options button')]
 const ink='#181818',faint='#dedede',gray='#888'
 const fmt=(x,d=2)=>String(+x.toFixed(d)).replace('-','−')
 const seq=(m,f)=>Array.from({length:m},(_,i)=>f(i))
 const add=(a,b,t)=>[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]
 const pen=(p,w=2,c=ink,d='',fill='none')=>`<path d="${p}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-dasharray="${d||'none'}" stroke-linecap="round" stroke-linejoin="round"/>`
 const line=(a,b,...args)=>pen('M'+a+'L'+b,...args)
 const path=(points,...args)=>pen('M'+points.join('L'),...args)
 const dot=([x,y],r=4,fill=ink,c=ink,w=1.6,d='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d||'none'}"/>`
 const label=([x,y],str,anchor='middle',col=ink)=>`<text x="${x}" y="${y}" fill="${col}" stroke="#fff" stroke-width="5" paint-order="stroke" text-anchor="${anchor}">${str}</text>`
 const rect=(x,y,w,h,fill,c='none',dash='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${c}" stroke-width="1.5" stroke-dasharray="${dash||'none'}"/>`
 const graph=(fn,a,b,...p)=>path(seq(121,k=>fn(a+(b-a)*k/120)),...p)
 const vec=(a,b)=>line(a,b,2.6)+`<path d="M0 0 -14 5 -11 0 -14 -5Z" transform="translate(${b.join(' ')}) rotate(${Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI})" fill="#111"/>`
 let toData
 function update(){
  controls.forEach((el,k)=>{const show=sliders[k][5];el.value=v[k];el.nextElementSibling.value=show?show(v[k]):fmt(v[k]);el.setAttribute('aria-valuetext',el.nextElementSibling.value)})
  btns.forEach((b,k)=>b.setAttribute('aria-pressed',mode===k))
  let [a,b,c]=v, s='',text=''
  if(n===1){
   const x=310+5*(a-120),y=150+5*(b-80),r=c*5,d2=(a-120)**2+(b-80)**2
   toData=(x,y)=>[120+(x-310)/5,80+(y-150)/5]
   s=rect(310-r,150-r,2*r,2*r,'none',gray,'6 6')+dot([310,150],r,'#f4f4f4',ink,2)+path([[310,150],[x,150],[x,y]],1.5,gray,'5 5')+line([310,150],[x,y])+dot([310,150],4)+dot([x,y],7,d2<=c*c?ink:'white',ink,2.5)+label([310+(a>120?-18:18),150+(b>=80?-12:24)],'C')+label([x+(a>120?21:-21),y+5],'P')
   text=`距离² = ${d2}　·　半径² = ${c*c}　·　${d2===c*c?'边界命中':d2<c*c?'圆内命中':'圆外，未命中'}`
  }
  if(n===2){
   const A=[190,256],B=[430,256],C=[190+40*a,256-40*b],q=12*Math.sqrt(3)*b/(36+a*a+(6-a)**2+2*b*b)
   toData=(x,y)=>[(x-190)/40,(256-y)/40]
   s=seq(11,i=>line([110+40*i,16],[110+40*i,256],1,faint)).join('')+seq(7,i=>line([110,16+40*i],[510,16+40*i],1,faint)).join('')+pen('M'+[A,B,C].join('L')+'Z',2,ink,'','#1111')+line(C,[C[0],256],1.5,gray,'3 4')+dot(A)+dot(B)+dot(C,7)+label([190,284],'A')+label([430,284],'B')+label([C[0]+20,C[1]+7],'C')
   text=`面积 S = ${fmt(3*b)}　·　质量 q = ${fmt(q,4)}${b===0?'　·　已退化':''}`
  }
  if(n===3){
   const pt=(x,y)=>[261+x*24,216-y*24]
   s=seq(25,i=>line(pt(i-10,-3),pt(i-10,8.5),1,faint)).join('')+seq(12,i=>line(pt(-10,i-3),pt(14,i-3),1,faint)).join('')+line(pt(0,-3),pt(0,8.6),1.4,gray)+line(pt(-10,0),pt(14,0),1.4,gray)+label(pt(14,1),'x')+label(pt(-.8,8),'y')
   s+=line(pt(-10,28),pt(14,-20),2.4)+line(pt(-10,b-10*a),pt(14,b+14*a),2.6,a===-2?'#999':ink,'8 6')
   if(a===-2)text=b===8?'两条直线重合，有无穷多组解。':'两条直线平行且不重合，无解。'
   else{
    const x=(8-b)/(2+a),y=8-2*x,inside=y>=-3&&y<=8.5
    if(inside){const [u,w]=pt(x,y);s+=dot([u,w],6)+label([u+20,w+(w<48?22:-12)],'P','start')}
    text=`唯一交点 P = (${fmt(x)}, ${fmt(y)})${inside?'':'，在图外'}`
   }
  }
  if(n===4){
   const k=a/60,pt=(x,y)=>[310+78*(x-2)/(1+k*y),273-78*y/(1+k*y)]
   s=rect(154,39,312,234,'none','#aaa','6 5')
   s+=seq(9,j=>line(pt(j/2,0),pt(j/2,3),j===0||j===8?2.6:1.25)).join('')+seq(7,j=>line(pt(0,j/2),pt(4,j/2),j===0||j===6?2.6:1.25)).join('')
   s+=dot(pt(2,1.5),5)+label([310,pt(0,3)[1]-10],'远边')+label([310,295],'近边')
   text=`远边宽度 ${fmt(4/(1+3*k))}　·　近边宽度 4　·　中心投影 (2, ${fmt(1.5/(1+1.5*k))})`
  }
  if(n===5){
   const pt=(t,y)=>[75+t*125,267-18*y],t=2+a
   s=line([49,267],[578,267],1.5,gray)+line([75,20],[75,279],1.5,gray)+label([583,289],'t')+label([53,30],'y')
   s+=graph(x=>pt(x,x*x),0,3.72,2.6)+line(pt(0,-4),pt(4,12),2.3,gray)
   s+=line(pt(0,4-2*(4+a)),pt(4,4+2*(4+a)),2,ink,'8 6')+line(pt(2,4),pt(2,0),1.4,gray,'5 5')+dot(pt(2,4),5)+label([325,292],'2')
   if(a!==0)s+=dot(pt(t,t*t),6,'white',ink,2.5)
   text=a===0?'h = 0 时差商无定义，极限给出切线斜率 4。':`割线斜率 ${fmt(4+a)}　·　切线斜率 4　·　相差 ${fmt(Math.abs(a))}`
  }
  if(n===6){
   const data=[10,13,a,17,18],y0=data.reduce((x,y)=>x+y)/5-4
   const f=x=>data.reduce((acc,y,k)=>acc+data.reduce((prod,_,j)=>j===k?prod:prod*(x-j)/(k-j),y),0)
   const pt=(x,y)=>[78+117*x,255-(y-8)*16]
   s=seq(7,k=>line(pt(0,8+2*k),pt(4,8+2*k),1,faint)+label([50,261-32*k],8+2*k)).join('')
   s+=line(pt(0,y0),pt(4,8+y0),2,ink,'8 6')+graph(x=>pt(x,f(x)),0,4,2.5)+data.map((y,k)=>dot(pt(k,y),k===2?7:5,k===2?'white':ink,ink,2)+label([78+117*k,285],k)).join('')
   text=`第 2 分钟　·　插值 ${fmt(a)} 厘米　·　线性拟合 ${fmt(y0+4)} 厘米`
  }
  draw2(n,a,b,c,mode,s,text)
 }
 function draw2(n,a,b,c,mode,s,text){
  if(n===7){
   const points=[[0,0],[0,b],[2,2],[2,0]],pt=([x,y])=>[216+94*x,265-94*y]
   const layer=(list,t)=>list.slice(1).map((p,k)=>add(list[k],p,t))
   const steps=t=>{let p=layer(points,t),q=layer(p,t),r=layer(q,t);return [p,q,r[0]]}
   const [p,q,r]=steps(a)
   s=path(points.map(pt),1.7,gray,'6 6')+graph(x=>pt(steps(x)[2]),0,1,3)
   s+=path(p.map(pt),1.8,'#999')+path(q.map(pt),2,ink,'5 4')
   points.forEach((p,k)=>{let [x,y]=pt(p);s+=rect(x-4,y-4,8,8,ink)+label([x+(k<2?-25:25),y+5],['P₀','P₁','P₂','P₃'][k])})
   s+=p.map(z=>dot(pt(z),4,'white','#777')).join('')+q.map(z=>dot(pt(z),5,'white')).join('')+dot(pt(r),7)
   text=`t = ${fmt(a)}　·　曲线上的点 (${fmt(r[0],3)}, ${fmt(r[1],3)})`
  }
  if(n===8){
   function page(x,k,str){
    const pos=(u,i)=>[x+117*u,137+20*i+1.55*k*(1-u*u)]
    let p=line([x-122,137],[x+122,137],1.5,'#666','4 5')
    p+=seq(11,i=>line(pos(i/5-1,-4),pos(i/5-1,4),1.2,'#ccc')).join('')
    p+=seq(9,i=>graph(t=>pos(t,i-4),-1,1,i===4?3:1.35,i===4?ink:'#a9a9a9')).join('')
    return p+dot(pos(0,0),4)+label([x,286],str)
   }
   s=page(158,a,'拍摄结果')+page(462,a-b,'校正结果')
   text=`中点从第 ${80+a} 行移至第 ${80+a-b} 行　·　${a===b?'基线已对齐':(a>b?'仍偏下 ':'偏上 ')+Math.abs(a-b)+' px'}`
  }
  if(n===9){
   const r=a*Math.PI/180,cos=Math.cos(r),sin=Math.sin(r),p=[190,150],br=Math.max(0,cos),g=Math.round(br*255)
   s=rect(53,150,274,8,'#dadada')+line([53,150],[327,150])+line(p,[190,268],1.2,'#999','5 5')+vec(p,[190,34])+label([166,31],'n')
   s+=vec(p,[190+115*sin,150-115*cos])+label([207+122*sin,155-122*cos],'l')
   if(a>1)s+=pen('M190 106A44 44 0 0 1 '+[190+44*sin,150-44*cos],1.5,gray)
   s+=dot(p)+rect(374,53,172,172,`rgb(${g},${g},${g})`,'#444')+label([460,254],`亮度 ${fmt(br*100,1)}%`)
   text=`n · l = ${fmt(cos,3)}　·　max(0, n · l) = ${fmt(br,3)}`
  }
  if(n===10){
   const x=310-12*a,y=310+12*a,h=a/2-5
   const A=dot([x,150],120,'#bdbdbd','none'),B=dot([y,150],120,'#bdbdbd','none')
   if(mode===0)s=A+B
   if(mode===1)s=`<defs><clipPath id="circle-B"><circle cx="${y}" cy="150" r="120"/></clipPath></defs><g clip-path="url(#circle-B)">${A}</g>`
   if(mode===2)s=A+dot([y,150],120,'white','none')
   s+=dot([x,150],120,'none',ink,1.8,'5 5')+dot([y,150],120,'none',ink,1.8,'5 5')+label([x-60,155],'A')+label([y+60,155],'B')+dot([310,150],4)+label([310,135],'O')
   text=`原点处 a = b = ${fmt(h)}　·　${['min(a, b)','max(a, b)','max(a, −b)'][mode]} = ${fmt(mode===2?Math.abs(h):h)}`
  }
  if(n===11){
   const w=520/a,pt=(i,j)=>[50+i*w,20+j*w]
   const f=([x,y])=>Math.hypot(x-315,y-147)/61-b
   s=seq(a+1,i=>line(pt(i,0),pt(i,a/2),1,faint)).join('')+seq(a/2+1,j=>line(pt(0,j),pt(a,j),1,faint)).join('')
   s+=dot([315,147],b*61,'none',gray,1.8,'5 5')
   let count=0
   for(let i=0;i<a;i++)for(let j=0;j<a/2;j++){
    const p=[pt(i,j),pt(i+1,j),pt(i+1,j+1),pt(i,j+1)],cross=[]
    p.forEach((u,k)=>{const z=p[(k+1)%4],A=f(u),B=f(z);if((A<0)!==(B<0))cross.push(add(u,z,A/(A-B)))})
    if(cross.length===2){s+=path(cross,2.3)+cross.map(z=>dot(z,2.7)).join('');count++}
   }
   text=`${a} × ${a/2} 个网格　·　提取出 ${count} 条线段`
  }
  if(n===12){
   const data=seq(81,k=>{
    const x=k%9,y=Math.floor(k/9),r=Math.hypot(x-4,y-4)
    return k===16?168:Math.round(Math.max(14,Math.min(245,315-74*r+(k*7%25))))
   })
   const mask=data.map(t=>+(t>=a))
   const morph=(arr,all)=>arr.map((v,k)=>{
    const x=k%9,near=[v,x===0?0:arr[k-1],x===8?0:arr[k+1],arr[k-9]||0,arr[k+9]||0]
    return +(all?near.every(Boolean):near.some(Boolean))
   })
   const res=mode===0?morph(mask,false):mode===1?morph(mask,true):morph(morph(mask,true),false)
   function grid(x,field,t,source=false){
    return field.map((v,k)=>{const g=source?v:v?24:255;return rect(x+k%9*20,47+Math.floor(k/9)*20,20,20,`rgb(${g},${g},${g})`,source?'#aaa':'#ddd')}).join('')+label([x+90,260],t)
   }
   s=grid(17,data,'灰度图',true)+grid(220,mask,'掩膜')+grid(423,res,opts[mode])
   text=`前景格数　·　阈值分割后 ${mask.filter(Boolean).length}　·　处理后 ${res.filter(Boolean).length}`
  }
  svg.innerHTML=s
  root.querySelector('.feedback').textContent=text
 }
 controls.forEach((input,k)=>input.oninput=()=>{v[k]=+input.value;update()})
 btns.forEach((btn,k)=>btn.onclick=()=>{mode=k;update()})
 if(n<=2){
  const move=e=>{
   const pt=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse())
   toData(pt.x,pt.y).forEach((x,k)=>{controls[k].value=x;v[k]=+controls[k].value})
   update()
  }
  svg.onpointerdown=e=>{svg.setPointerCapture(e.pointerId);move(e)}
  svg.onpointermove=e=>{if(svg.hasPointerCapture(e.pointerId))move(e)}
 }
 update()
}
