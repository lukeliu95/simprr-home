# 种植问答插画与首页博客顺序

首页访客先看到家庭种菜指南，接着能发现最新文章，再往下浏览更多项目。沿用原有白底、宋体标题、朱红链接和插画风格。

- [x] 生菜用盆栽、排水孔和摘下的外叶，辣椒幼苗用遮阴帘和避风位置，番茄用贴近盆土的长嘴水壶。每篇独立一幅透明插画，保留四幅原有正文图、图注、日期、署名和来源。
- [x] 问答目录放小图，文章标题旁用较大图，沿用方案和蔬菜页的插图尺寸和分享预览。
- [x] 首页把「博客」移到「更多项目」之前。继续取最新三篇已发布文章，新稿随站点发布更新。没有新文章时不改变顺序或日期。
- [x] 桌面和手机验证页面顺序、文章链接、标题、图片、搜索筛选、旧链接和计算器，并检查构建结果。

## 内容维护

问答封面文件放在 `public/garden/questions/`，短名与正文一致。图片的中文说明在 `garden/index.json` 对应条目的 `illustration` 字段。正文里的四张插图沿用原来的路径、图注和署名。

首页与博客列表共用已发布文章目录，按日期倒序、同日按短名排序。首页取前三篇，保留「全部文章」和「更多项目」原有锚点。文章上线后首页跟随更新，不定时轮换旧文。

## 本地验收

- 三张 640 × 640 透明 WebP 共 387,760 字节。测试逐项检查全部 25 张方案、蔬菜和问答插图，确认文件互不重复且附中文说明。
- 代码检查、类型检查、16 项自动测试和生产构建通过。
- 在 Chrome 模拟 320、390、768 和 1366 像素宽度。核对首页最新三篇与博客列表日期及链接一致，试用项目分类筛选，进入最新文章、全部文章和种菜指南。
- 比较问答目录和文章页的图片路径、显示尺寸、标题和署名。检查正文图、分享图、结构化数据、旧中文网址和返回入口，搜索「炼苗」并计算土量。浏览器检查通过。

## 配图与提示词

使用内置 imagegen 逐张生成，透明背景。将下列共用画风中的 `SUBJECT` 替换为每篇的描述。

```text
Create one finely observed hand-coloured copperplate illustration for SImprr's kitchen garden. Match the homepage tomato plate: late 19th century botanical engraving, very fine dark warm umber contour lines with delicate stipple and curved cross-hatching following the forms, translucent hand-applied watercolor in natural, rich olive and yellow-green, warm ochre, highlights left luminous, vermilion only where the subject calls for it. Strong readable silhouette at thumbnail scale, authentic botanical structure, finely articulated leaf veins and gentle variations in pigment. SUBJECT. A single unified compact composition in three-quarter view, square 1:1 canvas, centrally balanced, fills about 86% of the canvas, complete, all leaves, edges and tips inside, clear breathing room on every side. Entirely isolated on true transparent alpha. Absolutely no ground, backdrop, cast shadow, paper, scenery, surrounding wash or border, no diagram, labels, symbols, lettering, numbers, logos, signatures, no people. No photo, no vector or 3D, no sticker edge.
```

### [盆栽生菜浇水和采叶：看盆土、排水与叶片](../public/garden/questions/container-lettuce-water-harvest.webp)

A single wide low terracotta growing bowl filled with dark crumbly soil, one mature lime-green loose leaf lettuce rosette with wavy curled leaf edges growing in it. A pair of freshly picked outer leaves lean gracefully against the bowl's right side, their pale snapped bases visible, the centre growing leaves are intact. At lower left, two tiny clear water droplets escaping a small drainage hole just at the bottom edge of the container. A harvest and drainage study, naturally balanced. No saucer, no tools, no other vegetables

### [辣椒幼苗上阳台前怎么炼苗：从遮阴、避风到逐步见光](../public/garden/questions/pepper-seedlings-outdoor-acclimation.webp)

A tender young green pepper seedling (Capsicum annuum) in a single small round terra cotta nursery pot with a slim upright stem, six to eight slender pointed smooth deep green leaves and tiny new growth at its tip. Just behind it and to one side stands a small fold of woven straw slatted sunshade fixed to two thin bamboo stakes with twine to shelter the young plant from wind and direct sun. Its top edge slightly rolled, canopy projecting a little over the seedling, like a miniature balcony shade screen. The plant is clearly the protagonist. No peppers, no fruits, no flowers, no text, no literal sun

### [盆栽番茄多久浇一次水？先看盆土，再决定是否浇](../public/garden/questions/potted-tomato-watering.webp)

A graceful zinc-blue metal watering can with a curved loop handle and long slim spout leaning from the left towards a compact potted tomato plant on the right. A fine short stream from the spout goes straight to the visible dark soil inside the terracotta pot, well below the leaves. The tomato has serrated compound green leaves, a small golden star blossom and a single cluster of three rich red cherry tomatoes. Keep the entire small watering can and pot in frame as one close composition, and make the spout and soil clearly readable. No water on leaves, no sprinkler rose, no people, no garden scenery
