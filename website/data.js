const list = [
 ['几何编程入门','从地图上的一次点击，写出第一个几何判断。','圆形按钮的点击判定','距离、圆盘与命中测试'],
 ['点、向量与矩阵','用坐标描述位置、方向和三角形。','什么样的三角形质量高？','面积、边长与网格质量'],
 ['线性方程的几何意义','从两条线的交点，到鼠标射线拾取。','两条直线有几个交点？','斜率、截距与解的个数'],
 ['射影几何变换','把斜拍的纸张还原成平整的扫描件。','方格怎样变成梯形？','齐次坐标与透视除法'],
 ['从几何理解微积分','让直线与圆弧在接缝处平滑相连。','让割线逐渐靠近切线','差商、导数与局部斜率'],
 ['多项式逼近与插值','用一组带噪声的数据，画出可信的趋势。','拟合和插值如何响应噪声？','最小二乘与拉格朗日插值'],
 ['样条与贝塞尔曲线','用控制点和切线设计一条可调的轨迹。','逐层构造贝塞尔曲线','控制点、线性插值与曲线'],
 ['非线性变换与曲面','从拉直弯曲的书页，到塑造三维曲面。','把弯曲的书页拉直','多项式变形与逆映射'],
 ['向量代数的几何意义','借助点积和叉积，计算光照、面积与体积。','一束光能照亮多少？','点积、法向量与漫反射'],
 ['符号距离场与隐式建模','用距离描述形状，组合、切割和挖空物体。','用两个圆做布尔运算','并集、交集与差集'],
 ['边界表示与三角网格','从等值面提取轮廓，再拼出模型的表面。','从采样值提取轮廓','行进方格与边上的零点'],
 ['图像、体素与实体建模','从断层切片出发，分割、清理和重建实体。','从灰度切片到物体掩膜','阈值、膨胀与腐蚀'],
 ['资料与延伸阅读','沿着书籍、论文和网站，继续探索几何编程。']
];
const pad=n=>String(n).padStart(2,'0')
const chapters=list.map(([name,desc,lab,topic],i)=>({num:i+1,id:i===12?'A':pad(i+1),name,desc,lab,topic,group:i<4?1:i<8?2:3}))
const drawings={
 arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
 back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
 out:'<path d="M5 19 19 5M6 5h13v13"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.2"/><path d="m16 16 5 5"/>',
 close:'<path d="M5 5l14 14m-14 0L19 5"/>',
 book:'<path d="M12 6C9 4 6 4 2 4v14c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v14Z"/>',
 grid:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z" fill="currentColor" stroke-width="0"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h1m-1 7h1m-1 7h1" stroke-width="2"/>',
 time:'<circle cx="12" cy="12" r="9"/><path d="M12 6.5V12l4 2"/>',
 save:'<path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16l-7-4-7 4Z"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2"/>',
 tick:'<path d="m4 12 5 5 11-11"/>',
 reset:'<path d="M3 4v6h6M3 10a9 9 0 1 1 1 7"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 up:'<path d="M12 20V4m-7 7 7-7 7 7"/>',
 expand:'<path d="M9 4H4v5m16 0V4h-5M4 15v5h5m6 0h5v-5"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 play:'<path d="M7 4v16l13-8Z" fill="none"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M3 16v4h18v-4"/>'
}
const icon=(name,size=20)=>`<svg class="ico" aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.65" fill="none" stroke-linecap="round" stroke-linejoin="round">${drawings[name]}</svg>`
const logo=`<svg class="logo" viewBox="0 0 38 40" fill="currentColor" aria-hidden="true">
<path fill-rule="evenodd" d="M19 0 37 10v20L19 40 1 30V10Zm0 3.6L5.5 11.1l13.5 7.6 13.5-7.6ZM4.2 14v14.2l13.2 7.3V21.3Zm29.6 0-13.2 7.3v14.2l13.2-7.3Z"/>
<path d="m10.4 14 14.8-8.3 3.1 1.8-14.8 8.3ZM8.4 16l3.2 1.7v14.7l-3.2-1.8Zm17.8 1.7 3.2-1.7v14.6l-3.2 1.8Z"/></svg>`
module.exports={chapters,icon,logo}
