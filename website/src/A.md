读完一章，挑一个还想弄明白的问题，带着自己的算例去查资料。比如“体素变成网格后，零件为什么被压扁了？”可以直接从下文最后一条的轴间距开始查。

## A.1 书籍

- **全书路线** · Oleksandr Kaleniuk，[《Geometry for Programmers》](https://www.manning.com/books/geometry-for-programmers)，Manning，2023 年。本教程按该书的公开目录组织。下面的书目、论文和工具按本教程的案例另行选取。
- **第 2、3、9 章** · Dan Margalit 与 Joseph Rabinoff，[《Interactive Linear Algebra》](https://textbooks.math.gatech.edu/ila/)。先看线性方程组的几何解释，再看正交投影。试着解释，给两条相交的直线再添一条约束，什么情况下原来的交点还能保留？
- **第 4、9 章** · Matt Pharr、Wenzel Jakob 与 Greg Humphreys，[《Physically Based Rendering》第四版的几何与变换章](https://www.pbr-book.org/4ed/Geometry_and_Transformations)。对照书中点、向量和法向量的处理，检查把物体沿单个方向拉长后，法向量是否仍垂直于表面。
- **第 5、7 章** · Mike Kamermans，[《A Primer on Bézier Curves》](https://pomax.github.io/bezierinfo/)。动手拖动控制点，再看曲线的导数。固定起点和第一个相邻控制点，只移动终点，观察起点处的切线方向。

## A.2 论文

以下链接通过 DOI 定位原文。部分全文需要图书馆或出版平台的访问权限。

- **第 8 章 · 散点插值**。Donald Shepard，1968，[A two-dimensional interpolation function for irregularly-spaced data](https://doi.org/10.1145/800186.810616)。把两个样本灰度设为 20 和 200，查询点到它们的距离分别为 1 和 2。比较按距离倒数与按距离平方倒数加权的结果，前者得到 80，后者得到 56。指数越大，近处样本的影响越强。
- **第 11、12 章 · 提取等值面**。William E. Lorensen 与 Harvey E. Cline，1987，[Marching cubes: A high resolution 3D surface construction algorithm](https://doi.org/10.1145/37401.37422)。先看一个立方体的八个角。假设只有一个角高于阈值，另七个角都低于阈值。找出跨越阈值的三条棱，就知道第一个三角形的三个顶点从哪里来。
- **第 11 章 · 保留棱角**。Tao Ju、Frank Losasso、Scott Schaefer 与 Joe Warren，2002，[Dual Contouring of Hermite Data](https://doi.org/10.1145/566570.566586)。沿用上一条的格子，给交点加上法向量。比较把交点直接连起来与用切平面拟合格内顶点的差别，想想第 6 章的最小二乘在这里解决了什么问题。

## A.3 网站与工具

- **第 1、5 章** · [SymPy 微积分教程](https://docs.sympy.org/latest/tutorials/intro-tutorial/calculus.html)。对平方函数先做符号求导，再把自变量替换成 2。用结果 4 核对割线实验中斜率的极限。
- **第 3、6 章** · [NumPy 最小二乘文档](https://numpy.org/doc/stable/reference/generated/numpy.linalg.lstsq.html)。把水箱案例的时间和一列全 1 的数按列排好，分别对应斜率和截距。用 `lstsq` 核对斜率 2、截距 10.2，再看返回的秩。
- **第 4、8 章** · [scikit-image 图像变换](https://scikit-image.org/docs/stable/api/skimage.transform.html#skimage.transform.warp)。查 `inverse_map` 的方向。拿输出图的一个角点做测试，看看映射结果是否落到原照片中对应的纸角。
- **第 10 章** · [Ronja 的二维符号距离场教程](https://www.ronja-tutorials.com/post/034-2d-sdf-basics/)。先看圆和矩形，再看等距线。用同样的间隔画出几条线，检查矩形外侧四个角附近的距离是否按圆弧变化。
- **第 11、12 章** · [scikit-image 形态学](https://scikit-image.org/docs/stable/api/skimage.morphology.html)与[行进立方体](https://scikit-image.org/docs/stable/api/skimage.measure.html#skimage.measure.marching_cubes)。先用小掩膜测试膨胀和腐蚀，再从三维掩膜提取表面。若数组按 `[z, y, x]` 存储，`spacing` 也按这个顺序传入。第 12 章的例子应填 `(0.8, 0.2, 0.2)`，单位为毫米。若三个方向都填 0.2，模型在层叠方向的厚度就只剩实际值的四分之一。
