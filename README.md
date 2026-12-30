# 程序员的几何学

**[在线阅读](https://mrchaofan.github.io/geometry_for_programmers/)**　·　[章节目录](https://mrchaofan.github.io/geometry_for_programmers/#contents)　·　[交互实验](https://mrchaofan.github.io/geometry_for_programmers/#labs)

12 章中文教程，包含 34 幅几何示意图、12 个交互实验、36 个 Python 示例和 39 道带参考解答的练习。

用浏览器打开 [index.html](index.html)，即可离线阅读全部 12 章、做实验和展开练习解答。按 / 搜索教程，按 Esc 关闭弹窗。附录中的外部资料需要网络。

本教程依据 Oleksandr Kaleniuk 的 [Geometry for Programmers 公开目录](https://www.manning.com/books/geometry-for-programmers) 独立编写。每章的练习和解答合并在章末。第 1 章额外提供了练习。附录 A 收录本教程选取的参考资料。

## 章节与示例

表中左侧为可编辑的 Markdown 章节。右侧文件名由章号和章内的代码顺序组成，每个示例均可独立执行。

| 章节 | Python 示例 |
| --- | --- |
| [01 几何编程入门](website/src/01.md) | [01_1.py](examples/01_1.py)　[01_2.py](examples/01_2.py)　[01_3.py](examples/01_3.py) |
| [02 点、向量与矩阵](website/src/02.md) | [02_1.py](examples/02_1.py)　[02_2.py](examples/02_2.py) |
| [03 线性方程的几何意义](website/src/03.md) | [03_1.py](examples/03_1.py)　[03_2.py](examples/03_2.py)　[03_3.py](examples/03_3.py) |
| [04 射影几何变换](website/src/04.md) | [04_1.py](examples/04_1.py)　[04_2.py](examples/04_2.py)　[04_3.py](examples/04_3.py) |
| [05 从几何理解微积分](website/src/05.md) | [05_1.py](examples/05_1.py)　[05_2.py](examples/05_2.py) |
| [06 多项式逼近与插值](website/src/06.md) | [06_1.py](examples/06_1.py)　[06_2.py](examples/06_2.py)　[06_3.py](examples/06_3.py) |
| [07 样条与贝塞尔曲线](website/src/07.md) | [07_1.py](examples/07_1.py)　[07_2.py](examples/07_2.py)　[07_3.py](examples/07_3.py) |
| [08 非线性变换与曲面](website/src/08.md) | [08_1.py](examples/08_1.py)　[08_2.py](examples/08_2.py)　[08_3.py](examples/08_3.py) |
| [09 向量代数的几何意义](website/src/09.md) | [09_1.py](examples/09_1.py)　[09_2.py](examples/09_2.py)　[09_3.py](examples/09_3.py)　[09_4.py](examples/09_4.py)　[09_5.py](examples/09_5.py) |
| [10 符号距离场与隐式建模](website/src/10.md) | [10_1.py](examples/10_1.py)　[10_2.py](examples/10_2.py)　[10_3.py](examples/10_3.py) |
| [11 边界表示与三角网格](website/src/11.md) | [11_1.py](examples/11_1.py)　[11_2.py](examples/11_2.py)　[11_3.py](examples/11_3.py) |
| [12 图像、体素与实体建模](website/src/12.md) | [12_1.py](examples/12_1.py)　[12_2.py](examples/12_2.py)　[12_3.py](examples/12_3.py) |
| [A 资料与延伸阅读](website/src/A.md) |  |

建议使用 Python 3.11。部分示例需要 NumPy 或 SymPy。打开终端，进入本目录后可执行以下命令。

~~~sh
python3 -m pip install numpy sympy
python3 examples/01_1.py
~~~

## 编辑与生成网站

生成工具位于 website 目录。阅读网站无需安装 Node.js。修改教程后要重新生成单文件网站，可使用 Node.js 22 或更新版本，在本目录执行以下命令。

~~~sh
cd website
npm ci
npm run build
~~~

生成过程会更新上一级目录中的 index.html。浏览器重新加载即可查看。examples 目录保存了交付时的独立脚本，编辑正文时如需同步这些文件，请更新对应的示例。

- website/src 存放正文。二级标题生成章内导航。公式采用 KaTeX，图形使用内嵌 SVG，实验由独占一行的 `<!--LAB-->` 标记定位。
- website/data.js 保存标题和简介，art.js 绘制章节封面，trefoil.webp 是首页三叶结插图。
- website/labs.js 包含 12 个交互实验，app.js 负责搜索和阅读导航，site.css 控制排版。
- website/build.cjs 解析 Markdown、生成公式和代码高亮，并将字体、插图、样式、脚本打包进一个 HTML 文件。

## 发布

GitHub Pages 直接发布 `main` 分支的根目录。更新章节后运行构建命令，检查页面，连同新的 `index.html` 一起提交并推送即可。
