# PocketPop 随身听 DIY 工坊

[打开 PocketPop](https://lunaophilia.github.io/PocketPop/)

手机竖屏可拖动预览下方的短横条调节高度，点一下可切换大预览。横屏会自动左右排列。导出时可长按图片保存，部分浏览器还支持系统分享。

照片和贴纸由浏览器在本地处理，不会上传。编辑状态只保留在当前页面，刷新或关闭前请导出 PNG。

## 从机型到成图

1. **机型**　点缩略图选机型。各款机型分别保留当前编辑过程中的外壳配色、按键和贴纸位置。首次打开的粉色 iPod classic 自带一组贴钻，可在「贴纸」中全部清除。
2. **配色**　可用原版参考色、糖果色，或输入六位十六进制色号。渐变支持两端独立选色和旋转方向。
3. **材质**　可选拉丝金属、星砂珠光、透视果冻、磨砂金属及高光亮面。圆盘按键有五种质感。iPod classic 的「薰衣草水钻」和「冰蓝透视」会替换配色、外壳、按键、贴纸，保留当前屏幕。可撤销。
4. **贴纸**　先选水钻颜色，再点造型添加。选中已有水钻时点色卡可直接为它换色。立体贴纸中有珠链吊饰和银色手写字。Emoji 贴纸自带白边。也可从设备导入图片。点机身上的贴纸后可拖动、调整大小、旋转、复制、置顶及删除。透明 PNG 适合作为自制贴纸。
5. **屏幕**　纯图模式可放大裁切和拖动。歌曲播放模式可编辑封面、歌曲信息和进度，切换四种播放框和两种字体。Sony NW-E507 只编辑文字、字色及字体。歌曲播放界面用于制作静态图片，不读取或播放音频。
6. **场景**　单机可选透明底、纯色底。选「场景 + 耳机」后，可切换 8 张桌面、布料、草地或天空实拍背景。在「耳机 DIY」中选择流线半入耳或复古平头塞，调整耳线摆放、耳壳颜色、线色以及波点的大小、密度和颜色。可直接拖动预览中的粉色圆环调整耳线分叉，点「复位」回到当前摆放的默认分叉位置。切换摆放也会复位。操作圆环不会被导出。场景模板提供左右窗光及百叶窗投影，光影强度调至 0 可关闭额外的窗影。「取机身色」与「同耳壳色」会复制当时的颜色。另可在「滤镜与点缀」添加泡泡和炫光。预览缩放只用于观察细节，机身旋转会保留到成图中。点「导出图片」先看最终构图，再点「下载 PNG」。耳机场景为 2400 × 2400 像素，单机图片根据机型和旋转角度调整画幅。

支持 Ctrl+Z 撤销及 Ctrl+Y 重做。像素模式使用 Fusion Pixel 12px 简体中文字体。超长标题会显示省略号，原文字仍保留在输入框内。

## 素材与参考

机身为依据参考图及产品资料绘制的可编辑二维示意图。机身比例、屏幕布局、材质和颜色经过风格化处理，原版色为目测近似值。另附「底图素材」目录，包含九张去除贴纸和屏幕内容、保留机身与屏幕玻璃的透明背景 PNG。新版已移除原来生成的背景图和贴纸图集。可调色耳机及水钻、蕾丝等装饰由代码绘制，实拍背景和开源立体贴纸的来源见下方。

- [Apple 机型识别资料](https://support.apple.com/en-us/103823) 覆盖 iPod classic、iPod mini、iPod nano 第 3、4、7 代和 iPod 第 5 代（video）。
- [Apple iPod nano 第 7 代发布资料](https://www.apple.com/newsroom/2012/09/12Apple-Introduces-New-iPod-touch-iPod-nano/) 提供机身配色参考。
- [Sony NW-E500 系列资料](https://www.sony.com.hk/press/pdf/20050315_e.pdf) 与 [NW-E507 金色版本资料](https://www.sony.jp/store/press/050308.html) 用于香水瓶造型和配色。
- [Sony NW-A50 系列](https://www.sony.jp/walkman/products/NW-A50_series/) 用于 NW-A55 机型参考。
- [飞傲 SNOWSKY ECHO MINI 参数](https://www.fiio.com/echomini_parameters) 用于横向机型和配色。
- [Pinterest 像素专辑封面与进度条排版](https://www.pinterest.com/pin/837739968194704555/) 与 [WidgetClub 音乐小组件](https://widget-club.com/ja/templates/t/music) 提供屏幕设计灵感。

## 新版素材

手工绘制的电路板、连接器、芯片和透明边缘用于模拟外壳透视效果。水钻包含 15 种造型和 15 种颜色，每种造型都可换色。吊饰、字贴、珠光与金属反射由绘图代码合成。

- [Poly Haven 白色木板](https://polyhaven.com/a/white_planks_clean) 和 [亚麻](https://polyhaven.com/a/rough_linen) 使用 [CC0 纹理](https://polyhaven.com/en/license)。
- [奶油棉布](https://www.pexels.com/photo/relaxing-white-linen-sheets-in-soft-light-28513850/)、[晨光被单](https://www.pexels.com/photo/white-linen-on-bed-4890585/)、[青草地](https://www.pexels.com/photo/green-grass-in-close-up-shot-11312604/)、[午后窗影](https://www.pexels.com/photo/serene-minimalist-light-and-shadow-play-30047176/)、[薄暮微云](https://www.pexels.com/photo/white-clouds-on-sunny-sky-7116585/)、[淡蓝晴空](https://www.pexels.com/photo/white-clouds-in-the-blue-sky-2061990/) 使用 [Pexels 许可](https://www.pexels.com/license/)。场景对照片做了取景、调光和叠影。
- 64 枚 Emoji 来自 [Microsoft Fluent Emoji](https://github.com/microsoft/fluentui-emoji)，许可见 [MIT License](https://github.com/microsoft/fluentui-emoji/blob/main/LICENSE)。贴纸白边和阴影由编辑器合成。
- [Fusion Pixel](https://github.com/TakWolf/fusion-pixel-font) 与 [Great Vibes](https://github.com/google/fonts/tree/main/ofl/greatvibes) 使用 SIL OFL 字体许可。字体和许可文本保存在 assets.js 中。

耳机参考了[Apple 有线 EarPods 产品图](https://www.apple.com.cn/shop/iphone/accessories/headphones-speakers) 和 [早期 iPod 耳机实拍](https://commons.wikimedia.org/wiki/File:IPod_earbuds_earpieces.jpg)。耳壳、导音孔、线材、分线器和插头均为 Canvas 绘制，不包含厂商产品照片。

## 本地使用

下载并解压整个仓库后打开 index.html。项目是纯静态网页，无需安装依赖或配置密钥。
