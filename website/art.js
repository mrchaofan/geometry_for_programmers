const P=(d,w=1.5,col='#151515',dash='',fill='none')=>`<path d="${d}" fill="${fill}" stroke="${col}" stroke-width="${w}" ${dash?'stroke-dasharray="'+dash+'"':''}/>`
const C=(x,y,r=3.6,col='#131313',stroke=col,w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${col}" stroke="${stroke}" stroke-width="${w}"/>`
const L=(a,b,...p)=>P('M'+a+'L'+b,...p)
const dots=(a,r=3.6)=>a.map(([x,y])=>C(x,y,r)).join('')
const rng=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const poly=(a,...p)=>P('M'+a.join('L')+'Z',...p)
const arrow=(a,b,w=1.65)=>L(a,b,w)+`<path fill="#151515" d="M0 0 -10 -3.8 -8 0 -10 3.8Z" transform="translate(${b.join(' ')}) rotate(${Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI})"/>`
function art(k){
 let s=''
 const thin=[1.05,'#7e7e7e','4 4'],light=[1,'#aaa']
 if(k===1){
 s=P('M41 80h198M140 8v144',...thin)+C(140,80,57,'none','#111',1.8)+P('M140 80L184 44L211 80',1.5,'#131313')+P('M184 44V80H140',...thin)+P('M175 80v-9h9',1)+dots([[140,80],[184,44],[211,80]])+C(140,80,37,'none','#767676',1).replace('<circle','<circle stroke-dasharray="2 4"')
 } else if(k===2){
 const a=[74,121],b=[165,139],c=[221,100],d=[130,82],e=[74,58],f=[165,76],g=[221,37],h=[130,19]
 s=poly([a,b,c,d],...thin)+L(d,h,...thin)+P('M74 121V58L130 19L221 37V100L165 139L74 121M74 58L165 76L221 37M165 76V139',1.15,'#555')+poly([a,g,h],1.75,'#151515','','#17171711')+L(a,c,...thin)+dots([a,h,g,c])
 }else if(k===3){
 s=poly([[43,87],[165,49],[237,81],[115,119]],1,'#777','','#eee')+P('M99 65L99 22L189 51V139L99 110Z',1.35,'#131313','','#ffffffcc')+P('M99 65V110M99 65L165 49L189 60',...thin)+P('M43 87L115 119L237 81M99 22L189 51V139L99 110',1.2)+L([64,59],[223,111],2.3)+C(144,85,4.4)
 }else if(k===4){
 s=rng(8,i=>L([48+26*i,134],[112+10*i,33],1.25))+rng(7,i=>{let p=i/(2.6*6-1.6*i);return L([112-64*p,33+101*p],[182+48*p,33+101*p],1.25)})+P('M112 33L105 22M182 33L177 22',...thin)+dots([[48,134],[230,134],[112,33],[182,33]])
 }else if(k===5){
 s=P('M40 130H242M72 146V14',...light)+P('M46 115C131 162 182 115 222 18',2.1)+L([80,142],[233,50],1.6)+P('M159 95V130H72',...thin)+C(159,95)
 }else if(k===6){
 s=P('M46 108L241 48',...thin)+P('M45 122Q71 47 101 81C132 115 146 94 164 65S201 32 239 58',2)+dots([[45,122],[74,72],[101,81],[132,101],[164,65],[196,40],[239,58]])
 }else if(k===7){
 s=P('M40 116L100 2L180 158L240 44',1.3,'#888','4 3')+P('M40 116C100 2 180 158 240 44',2.4)+dots([[40,116],[240,44]])+C(100,4,3.5,'#fff','#111',1.5)+C(180,156,3.5,'#fff','#111',1.5)
 }else if(k===8){
 const pt=(a,b)=>[140+58*a+53*b,80-17*a+22*b+32*(a*a-b*b)].map(x=>x.toFixed(1))
 s=rng(17,i=>{let t=i/8-1;return P('M'+rng(31,j=>(j?'L':'')+pt(t,j/15-1)),1)+P('M'+rng(31,j=>(j?'L':'')+pt(j/15-1,t)),1)})
 }else if(k===9){
 let o=[114,108],x=[224,129],y=[55,69],z=[114,15]
 s=poly([o,x,[165,90],y],1,'#858585','','#eee')+arrow(o,x)+arrow(o,y)+arrow(o,z)+P('M114 95L126 97L126 110',1.3)+C(...o,2.5)
 }else if(k===10){
 for(let i=0;i<6;i++){let r=33+i*7,d=37,h=Math.sqrt(Math.abs(r*r-d*d))
 if(r<=d) s+=C(103,80,r,'none','#666')+C(177,80,r,'none','#666')
 else s+=P('M140 '+(80-h)+'A'+r+' '+r+' 0 1 0 140 '+(80+h)+'A'+r+' '+r+' 0 1 0 140 '+(80-h),i===2?2.5:1,i===2?'#111':'#666')}
 s+=dots([[103,80],[177,80]],2.5)
 }else if(k===11){
 const pts=[[61,76],[96,27],[160,14],[205,48],[223,97],[163,144],[95,127],[125,71],[181,90],[149,117]]
 s=poly(pts.slice(0,7),1.6)+[[7,0,1,7,2,3,7,6,9,5,8,7,9,8,3],[8,4],[9,4],[0,6]].map(a=>P('M'+a.map(j=>pts[j]).join('L'),1.2)).join('')+dots(pts,3)
 }else{
 const pt=(i,j,k)=>[140+23*(i-j),76+11*(i+j)-23*k]
 for(let k=0;k<3;k++) for(let i=0;i<3;i++) for(let j=0;j<3;j++) if(k===0||i+j<=3-k){
 let a=pt(i,j,k+1),b=pt(i+1,j,k+1),c=pt(i+1,j+1,k+1),d=pt(i,j+1,k+1)
 s+=poly([a,b,c,d],1.2,'#161616','','white')+poly([b,c,pt(i+1,j+1,k),pt(i+1,j,k)],1.2,'#161616','','#bfbfbf')+poly([c,d,pt(i,j+1,k),pt(i+1,j+1,k)],1.2,'#161616','','#eee')
 }}
 return `<svg viewBox="0 0 280 160" class="art" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${s}</svg>`
}
module.exports=art
