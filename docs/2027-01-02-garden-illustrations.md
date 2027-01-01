# 家庭种菜指南配图方案

读者先看图找对自己的种菜环境，或者辨认想种的菜。沿用 SImprr 首页番茄的铜版细线、手工淡彩和透明底。每幅图画一个完整主体，无文字、底色、相框或阴影。保留原有刊头、目录、筛选、问答、计算器与文章文字。

| 范围 | 构图 |
| --- | --- |
| 6 套方案 | 南阳台两层花架、北阳台绿叶菜、无土育苗盘与水培蒜苗、新手的第一茬萝卜与芽苗、大箱黄瓜架、厨房香草与再生葱蒜 |
| 16 种蔬菜 | 一菜一幅。按真实叶形、茎、花、果实或根部区分品种，生菜、菠菜、油麦菜各有不同轮廓。小番茄另画矮生整株 |
| 页面 | 目录保留文字与光照提示，用小图方便扫读。点开后在标题旁显示同一幅较大的插画。手机上防止长标题和图互相挤压 |

- [x] 对照正文逐张生成，使用内置 imagegen。
- [x] 输出 22 个独立的透明 WebP 文件，和指南同名，记录图片说明和提示词。
- [x] 核实目录和详情图文匹配、手机与电脑清晰度、搜索筛选、跳转、加载和测试构建。

## 维护与验收

- 在 `garden/index.json` 里登记插图说明 `illustration`。6 套方案配图放在 `public/garden/plans/`，16 种蔬菜配图放在 `public/garden/vegetables/`。文件名与正文短名一致，扩展名为 `.webp`。沿用原有首页番茄插画，矮生小番茄另绘整株。
- 22 幅独立透明插图均为 640 × 640 像素，合计约 2.97 MB。按显示尺寸加载，目录用小图，正文标题旁用较大的图。目录图片和标题共用链接，读屏时只读一次标题。文章插图、分享预览和结构化数据共用同一幅图。
- 第一轮发现手机端数字范围和部分中文词被截成两行，已调整断行。重画豌豆苗以减少透明区域的薄灰色。其余插图复核了叶片、果实、容器和图文对应关系。
- 代码检查、类型检查、16 项测试和生产构建均通过。Chrome 模拟 320、390、768 和 1366 像素宽度，逐篇打开 22 篇带图文章，检查图片解码、标题、图注说明、分享预览、链接、重叠和横向溢出。复核筛选、清除、无结果、旧搜索链接、计算器及原有问答和站点说明。

## 绘图提示词

以下为内置 imagegen 的生成参数记录。每张图独立生成，透明背景。用各图对应的主体描述替换共用画风中的 `SUBJECT`。

```text
Create one finely observed hand-coloured copperplate illustration for SImprr's kitchen garden. Match the homepage tomato plate: late 19th century botanical engraving, very fine dark warm umber contour lines with delicate stipple and curved cross-hatching following the forms, translucent hand-applied watercolor in natural, rich olive and yellow-green, warm ochre, highlights left luminous, vermilion only where the subject calls for it. Strong readable silhouette at thumbnail scale, authentic botanical structure, finely articulated leaf veins and gentle variations in pigment. SUBJECT. A single unified compact composition in three-quarter view, square 1:1 canvas, centrally balanced, fills about 86% of the canvas, complete, all leaves, edges and tips inside, clear breathing room on every side. Entirely isolated on true transparent alpha. Absolutely no ground, backdrop, cast shadow, paper, scenery, surrounding wash or border, no diagram, labels, symbols, lettering, numbers, logos, signatures, no people. No photo, no vector or 3D, no sticker edge.
```

### 居家种菜方案

**[南阳台全能丰产方案](../public/garden/plans/sunny-balcony-allround.webp)**

A sunny south-facing balcony growing station: a small honey-coloured two-step wooden plant stand, the taller back tier supporting one terracotta pot of bushy dwarf tomato with several vermilion cherry tomatoes and a small adjacent chilli plant. A low long terracotta window box full of ruffled lettuce on the front step. Keep the stand construction simple and physically sound. Just the garden stand and living plants

**[北阳台 / 散射光耐阴方案](../public/garden/plans/north-balcony-shade.webp)**

A shade-tolerant small balcony garden. Two closely overlapping long, elegant, muted blue-grey trough planters, seen slightly from above. One lush with loose green leaf lettuces spilling over its front and the second behind with upright spinach and a small clump of fine scallion shoots. Soft indirect cool light. A short section of slender aged iron balcony railing just behind the planters, ends limited to the subject. Only leaf greens, no fruit or flowers

**[室内窗台无土水培与芽苗菜方案](../public/garden/plans/windowsill-hydro-sprouts.webp)**

A windowsill hydroponic growing vignette. In front one shallow round clear glass bowl with water just touching the bases of several upright garlic cloves sprouting slim flat green shoots, short cream roots visible. Close behind, a low rectangular ivory double seed tray bearing a lush carpet of fresh short pea shoots with paired leaves and fine tendrils, a few visible round pale peas. No soil or decorative elements

**[零基础新手 14–30 天速成方案](../public/garden/plans/beginner-14-day.webp)**

The first little harvest of a beginner. A simple low rectangular ochre seed box holding short rows of tender young bok choy rosettes in soil, and a tiny freshly harvested pair of round scarlet cherry radishes with curling pale roots and green tops leaning against its front corner. A small wood handled garden trowel tucked into the soil at back on a diagonal. Visual focus on the bold radishes and young greens

**[露台 / 院子大箱瓜果方案](../public/garden/plans/terrace-fruiting-boxes.webp)**

A deep rectangular cedar raised planter box with robust corner posts supporting a compact sturdy bamboo A-frame garden trellis tied with twine. A climbing cucumber vine with broad lobed leaves and curling tendrils winds up the trellis bearing two dangling slender green cucumbers and a couple of small yellow flowers. A short bush bean plant at the front. Side and front of the planter visible, no landscape

**[厨房边角香草与厨余再生方案](../public/garden/plans/kitchen-herbs-regrow.webp)**

Three connected small kitchen herb pots in one narrow ochre saucer, arranged as a compact triangular vignette. Left a shapely warm terracotta pot of sweet basil with broad, shiny green leaves, in back a small cream crock of tall green spring onions regrowing from white bases, at front right a lower blue and white ceramic bowl of regrowing garlic with cream cloves and flat green shoots. No scenery or labels

### 蔬菜与香草

**[散叶生菜](../public/garden/vegetables/lettuce.webp)**

One fresh lime green looseleaf lettuce (Lactuca sativa) rosette seen from slightly above and the side, wide and airy, deeply frilled and undulating edges, pale translucent veins, open luminous yellow-green centre surrounded by broad ruffled spring-green leaves. No pot, no soil and no other plants

**[鸡毛菜 / 小青菜](../public/garden/vegetables/baby-bok-choy.webp)**

A pair of small Shanghai baby bok choy heads harvested young, leaning diagonally across each other, each with a snug rounded base of fleshy pale jade spoon-like stalks widening into smooth oval dark emerald leaves with light midribs. One head noticeably smaller. Clearly defined clean bases, no soil, no pot

**[菠菜](../public/garden/vegetables/spinach.webp)**

One fresh spinach rosette with classic pointed triangular arrowhead leaves in dark earthy green, slightly wrinkled surfaces, slender petioles fanning from a small distinctive rosy-red crown, short tapered pink root with a few fine rootlets. Tilted diagonally with root at lower left. No soil or pot

**[空心菜](../public/garden/vegetables/water-spinach.webp)**

A gathered spray of three fresh Chinese water spinach stems (Ipomoea aquatica) lying diagonally bottom left to top right, slender long arrow-shaped green leaves with notched bases and thick jointed pale green tubular stems. Two clean cut ends facing us showing distinct hollow interiors. No flowers, roots, string, soil or pot

**[油麦菜](../public/garden/vegetables/romaine-youmai.webp)**

A single head of Chinese youmai loose long-leaf lettuce (Lactuca sativa var. longifolia). A graceful open upright fan of many elongated slender lance-shaped, pale jade leaves growing directly from a short tight cream crown. Long pale ribs, softly wavy edges, fresh yellow-green heart, some long outer leaves arch outward. No round head, no pot, no roots

**[木耳菜](../public/garden/vegetables/malabar-spinach.webp)**

A single curving tip of red-stemmed Malabar spinach vine (Basella rubra). Thick smooth burgundy-red succulent stem sweeps in an S curve supporting plump glossy deep green heart-shaped leaves with pronounced pale veins, and one short spike of tiny blush-pink buds in a leaf axil. No pots or soil

**[矮生小番茄](../public/garden/vegetables/cherry-tomato.webp)**

A full compact dwarf cherry tomato bush growing in a single small plain ochre terracotta pot. Short bushy self-supporting stems, finely cut compound tomato leaves, two visible trusses with a few tiny rounded cherry tomatoes ripening from pale green to brilliant vermilion, small star-shaped golden flowers above. Keep the whole living plant visible and proportionally larger than the little pot. No stakes

**[阳台小辣椒](../public/garden/vegetables/chili-pepper.webp)**

One elegant fruiting branch of Capsicum annuum arching diagonally. Two slim curved scarlet chili peppers and a third unripe green one naturally hanging from slender pedicels with green calyxes, smooth pointed dark green leaves, a small white five-petalled pepper blossom. No pot, no soil

**[水果黄瓜](../public/garden/vegetables/cucumber.webp)**

A compact beautifully curved cucumber vine bearing one mature short, slender smooth-skinned deep-green mini cucumber with delicate lengthwise stripes, a much smaller developing cucumber with a small yellow blossom at its tip, one large angular lobed leaf, a second smaller one and fine corkscrew tendrils. Coherent true-to-life vine, no pot or soil

**[矮生四季豆](../public/garden/vegetables/bush-bean.webp)**

A short branch of dwarf French bush bean (Phaseolus vulgaris) with a characteristic trifoliate leaf cluster, three smooth slender fresh green bean pods dangling and slightly curving, one pale ivory bean flower. Pods show gentle seed bulges, long and narrow. No trellis, no climbing tendrils, no pot or roots

**[樱桃萝卜](../public/garden/vegetables/cherry-radish.webp)**

Two freshly pulled round cherry radishes with scarlet red round roots side by side, tapering into delicate ivory taproots, irregular lobed rough green leaves and red-tinged stems rising naturally from the crown. Offset diagonal pair, one slightly behind the other, entirely visible. No tie, soil or pot

**[豌豆苗](../public/garden/vegetables/pea-shoots.webp)**

An airy sprig of freshly cut edible pea shoots (Pisum sativum), three tender stems, sets of paired soft rounded blue-green leaflets, large stipules and a few distinctive curling spiral tendrils reaching into open space. Light spring-green growing tips. No pea pods, no flowers, no peas, no tie or pot

本图额外要求如下。

Engrave every shoot with crisp clean edges, like a scientific botanical specimen cutout. No shadow or tinted haze whatsoever between the stems or around the leaves; all empty space must be entirely alpha zero. Do not crop any tendrils.

**[蒜苗](../public/garden/vegetables/garlic-greens.webp)**

An intact ivory garlic bulb of several visible papery cloves sending up an elegant fan of long, flat blade-like tender green garlic shoots, tapering and curling at their tips, and a small fringe of fine light tan roots below. Full bulb and leaves arranged diagonally, no pot, no soil

**[四季小葱](../public/garden/vegetables/scallion.webp)**

A small loose bunch of three whole slender Chinese spring onions naturally crossing diagonally, delicate fibrous tan roots and elongated straight white bases fading to pale green, long smooth hollow cylindrical green leaves curved at the tips. Only slender scallion shanks, no rounded bulbs, no ties or containers

**[香菜](../public/garden/vegetables/coriander.webp)**

A fresh small bunch of Chinese coriander (cilantro, Coriandrum sativum) with branching slender light green stems and distinctive rounded fan-shaped compound leaves divided into three or five deeply scalloped lobes. A delicate tan tapering root at the base with short rootlets. Airy silhouettes, no flowers, no tied ribbon or pot

**[甜罗勒](../public/garden/vegetables/basil.webp)**

A single lush, branching Genovese sweet basil tip, opposing pairs of broad, smooth, slightly cupped oval bright green leaves with pointed tips, glossy ridged surfaces, arcing veins, several tiny folded young leaves at the crown. A lively diagonal compact silhouette. No white blossoms, no pot, no roots
