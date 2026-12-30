# 武当山 · 天柱峰 ｜ Wudang Mountains

**[在线游览 · Live tour ↗](https://ironadd.github.io/wudangshan-3d/)**　·　[模型下载 · Blender + GLB](https://github.com/ironadd/wudangshan-3d/releases/latest/download/wudangshan-3d-models.zip)　·　[山河入境 · Explore China in 3D](https://ironadd.github.io/)

沿紫霄宫古神道登天柱峰金顶，在南岩看临崖石殿。<br>
[Visit the cliffside stone hall at Nanyan](https://ironadd.github.io/wudangshan-3d/#nanyan/walk/3/0), then rejoin the ascent from Zixiao Palace. Pass through the three Heavenly Gates to reach the Golden Hall on Tianzhu Peak.

[![武当山天柱峰金顶 · Blender 实际模型渲染](docs/preview.jpg)](https://ironadd.github.io/wudangshan-3d/)

[发行记录](https://github.com/ironadd/wudangshan-3d/releases)

从紫霄宫外广场上山，走过七星树、黄龙洞和朝天宫，穿过三道天门，抵达天云楼广场。转入太和宫方向，沿紫金城的石墙和台阶登上天柱峰。在南岩游客中心还可以离开登顶主线，向石殿和龙头香方向走一段临崖廊道。

**1.0.0** 提供 22 个取景机位、6 条可步行线路、网页实时光照、GLB 和可编辑的 Blender 场景。模型以米为单位，石阶、门洞、檐角、金殿门扇、铜鹤、龙首石梁和近景树枝均有独立几何。岩石纹理通过程序生成，匾额用浏览器或导出机本地的中文字体绘制。

## 选择线路

| 线路 | 模型长度 | 沿途景观 |
| --- | ---: | --- |
| [登山挑战](https://ironadd.github.io/wudangshan-3d/#zixiao/walk/1/0) | 7,100 m | 紫霄宫外广场经南岩、朝天宫至天云楼 |
| [紫霄宫](https://ironadd.github.io/wudangshan-3d/#longhu/walk/2/0) | 108 m | 龙虎殿、十方堂、御阶与紫霄殿 |
| [南岩](https://ironadd.github.io/wudangshan-3d/#nanyan/walk/3/0) | 415 m | 沿崖廊庑、天乙真庆宫、龙头香前护栏 |
| [古神道](https://ironadd.github.io/wudangshan-3d/#qixing/walk/4/0) | 3,681 m | 从南岩独走古道，连续穿过三道天门 |
| [金顶](https://ironadd.github.io/wudangshan-3d/#summit/walk/5/0) | 236 m | 太和宫、南天门、紫金城和金殿月台 |
| [朝天宫至金殿](https://ironadd.github.io/wudangshan-3d/#chaotian/walk/6/0) | 2,115 m | 连走古道后段和登顶支线 |

- 观景时，单指或鼠标拖动旋转，双指或滚轮缩放。沿底栏切换场景，键盘方向键左右切换机位，H 隐藏界面。
- 步行时，点选沿途地名跳转，使用屏幕按钮、自动前进或 W / S 前后移动。A / D 可小幅横移，Shift 加速，拖动查看身旁景观，Esc 返回取景。暂停后复制当前链接可以分享所在位置。
- 切换日出、晴昼、晚霞和月夜，调整云雾、山地积雪，按需打开合成山风和脚步声。首次打开需要支持 WebGL 2 的浏览器。

## 建模范围和依据

[国家体育总局登山运动管理中心公布的路线](https://www.sport.gov.cn/dszx/n5415/c30186100/content.html)给出了登山活动的起终点、分段顺序、约 7.1 km 总长、755 m 累计爬升和约 5,215 级台阶。模型以这些数据约束主线，天云楼到金殿另作支线。台阶分布、逐段坡度、山道走向、院落尺寸和室内陈设经过艺术化重建。可穿行的门殿沿轴线开放，主要殿堂供外观和局部近景观察。

[金殿位置参考](https://zh.wikipedia.org/wiki/武当山金殿)附近设局部原点，北纬 32.40116°、东经 111.00430°，基准海拔 1,612 m。X 向东，Y 向上，Z 向南。Copernicus DEM GLO-30 经投影和重采样形成 1,537 × 1,537 高程网格，采样间隔 24 m，覆盖约 36.9 km 见方。道路、宫观地坪、峰顶和南岩石壁另行塑形。GLB 保留中心约 8.2 km 见方的山地与步行区，Blender 脚本补足远山并设置大气和光照。网页使用分级植被和动态天空，导出时近景保留分枝，部分较远树木简化，动态天气、音效和交互界面仅用于网页。

参考资料用于观察造型和空间关系。项目没有嵌入参考照片或下载的建筑模型。

- 金殿屋脊、铜鹤与门扇见[中国文化研究院](https://chiculture.org.hk/tc/china-five-thousand-years/3544)及[武当山景区](https://www.chinawudang.com/jindin/1165.html)。紫金城与天柱峰的关系见[航拍图文](https://www.thepaper.cn/newsDetail_forward_25878723)。
- 天门和沿途石道见[景区介绍](https://m.chinawudang.com/jindin/1213.html)和[沿线游记](https://gs.ctrip.com/html5/you/travels/146/4032914.html)。
- 紫霄宫院落参考[登殿视角](https://blog.livedoor.jp/qz2010il/archives/1483465.html)和[宫观图集](https://www.sohu.com/a/316422575_124024)。
- 南岩宫参考[武当山道教协会](https://wdsdjxh.com/detail.php?id=12)和[石殿与龙头香近景](https://beigeetemple.pixnet.net/blog/posts/10355536961)。

本项目采用 AI 辅助编程和程序化建模，适合交互游览与美术参考。地物未逐一实测，个别崖壁、树群、古建筑和实际情况有差异，不能用于户外导航、勘测或文物修复。

## 本地运行与复现

建议使用 Node.js 22 和安装有中文字体的桌面环境。

```sh
npm ci
npm run dev
npm test
npm run build
npm run export
blender -b --factory-startup -P tools/blender_scene.py -- --glb exports/wudangshan-3d.glb
```

生产网页位于 `dist/`。GLB、Blender 工程和主图输出到 `exports/`。通过 `--samples 8 --width 960 --preview-only` 可快速查看渲染。测试覆盖路线和支线连接、贴地、横移净空、身体范围内的几何、横竖屏机位转场、树根落点与网格属性。

仓库已有派生地形和纹理。如需重新生成地形，顺序执行以下命令，首个脚本需要联网下载公开高程瓦片。

```sh
python -m pip install numpy Pillow scipy
python tools/terrain.py
python tools/shade.py
python tools/stone.py
```

## 许可

原创代码、模型及自制纹理采用 [MIT](LICENSE)。Three.js 见[随附许可](public/THREE-LICENSE.txt)。地形及导出模型中的派生高程另按 [Copernicus DEM 许可与来源说明](public/DATA.txt)分发，请保留以下声明。

produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved.

The organisations in charge of the Copernicus programme by law or by delegation do not incur any liability for any use of the Copernicus WorldDEM-30.

## 下一站 · Where to next?

<table>
<tr>
<td align="center" width="33%"><a href="https://ironadd.github.io/qingchengshan-3d/"><img width="235" src="https://raw.githubusercontent.com/ironadd/ironadd.github.io/main/assets/qingchengshan.webp" alt="青城山 · Mount Qingcheng"><br><strong>青城山</strong><br><sub>Mount Qingcheng</sub></a><br><a href="https://github.com/ironadd/qingchengshan-3d">源码 · Code</a></td>
<td align="center" width="33%"><a href="https://ironadd.github.io/songshan-3d/"><img width="235" src="https://raw.githubusercontent.com/ironadd/ironadd.github.io/main/assets/songshan.webp" alt="嵩山 · Mount Song"><br><strong>嵩山</strong><br><sub>Mount Song</sub></a><br><a href="https://github.com/ironadd/songshan-3d">源码 · Code</a></td>
<td align="center" width="33%"><a href="https://ironadd.github.io/nanyue-hengshan-3d/"><img width="235" src="https://raw.githubusercontent.com/ironadd/ironadd.github.io/main/assets/nanyue-hengshan.webp" alt="南岳衡山 · Mount Heng, Hunan"><br><strong>南岳衡山</strong><br><sub>Mount Heng, Hunan</sub></a><br><a href="https://github.com/ironadd/nanyue-hengshan-3d">源码 · Code</a></td>
</tr>
</table>

**[山河入境 · 数字中国 3D 山河](https://ironadd.github.io/)**　·　[查找游线 · Find a route](https://ironadd.github.io/#routes)　·　[系列索引 · All 35 projects](https://github.com/ironadd/ironadd.github.io)

---

**[访问统计说明 · Privacy](https://ironadd.github.io/privacy.html)**　官方演示页只按日期和项目汇总浏览次数，不设置统计 Cookie。自行部署的副本不会上报。

The official demo counts page views by day and project. No analytics cookies. Self-hosted copies do not report.
