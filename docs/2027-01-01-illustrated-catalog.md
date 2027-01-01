# SImprr 项目插图与简介

## 设计与验收

- [x] 核对现有 23 项作品和第一手项目说明。保留精选项目的番茄图，其余 22 项分别生成插图。
- [x] 工具写具体使用场景，游戏写玩法，小说写故事开端。图片用于说明主题。
- [x] 电脑和手机均能看到每个项目的图片、简介和原有访问入口。保留白底、五个分类、站标、博客和两种项目访问方式。
- [x] 检查图片内容与归属、文件完整性、加载体积、无障碍文字和分类切换，运行测试与构建。

## 验收结果

1. [23 幅插图](illustrations.png)均能正常显示。新增 22 张透明 WebP，宽 640 像素，文件合计 2.45 MB。目录按屏幕尺寸提供缩略图，滚动时按需加载。每项都要填写简介、插图和图片说明。
2. [桌面目录](catalog.png)使用双栏，[手机目录](catalog-mobile.png)使用单栏。首轮预览后缩短部分简介，调整标题对齐与中文换行。Chrome 在 320 至 1440 像素的 11 种窗口宽度下检查了全部分类。图片与标题能打开主链接，31 个网站和源码入口地址保持一致，未发现重叠、横向溢出或缺图。手机使用浏览器模拟宽度。
3. 复核了白底和页脚、博客列表及种菜指南两种入口。本地进入种菜站，公开构建默认进入介绍页。独立种菜站的标签图标请求返回 404，页面可打开，本次未改动该站。
4. 代码检查、类型检查、7 项测试和生产构建通过。新增测试检查简介、插图文件、图片说明及重复图片。

## 插图提示词

使用内置 imagegen，透明背景。下面是 22 张图共用的画风提示，按作品替换其中的 `%SUBJECT%`。图片位于 [项目插图目录](../public/works/)，首页沿用 [番茄图](../public/agrihelp-tomato.webp)。

Create a single square fine-art editorial vignette for an elegant white Japanese literary journal, a hand-coloured copperplate engraving in a naturalist's illustrated compendium. One standalone central motif. %SUBJECT% Faithful, tangible and graceful, drawn with precise dark-brown ink contours, fine varied directional hatching and stippling, subtle hand applied watercolour, warm rich restrained pigments, touches of vermilion, muted indigo, ochre and olive as appropriate. Subtly aged ink within the object, no aged background. A crisp, bold memorable silhouette, a few substantial shapes, legible even at thumbnail size. Balanced three-quarter view. All objects form one coherent overlapping composition isolated on transparent background. Use a square 1:1 format, the motif fills 85 percent of the square, fully visible with breathing space all around. Absolutely no ground plane or drop shadow, no paper, no frame or surrounding scenery, no badges or interface, no readable text, letters, numbers, captions, logos or watermarks. Not a vector icon or 3D render.

### [GitMap](../public/works/gitmap.webp)

An unfolded cream cartographer’s map showing a network of branching indigo and vermilion routes and fine contour lines without labels. A brass magnifying glass lies diagonally over it, its lens enlarges a fork in a road.

### [PM-Quill](../public/works/pm-quill.webp)

A handsome carved black glass inkwell, with a tall curved cream pheasant quill dipped into it. At its foot rests one small folded sheet bearing only a few faint diagram lines, sealed with a vermilion wax seal.

### [PromptDeck](../public/works/promptdeck.webp)

A fanned deck of five old cream prompt cards with gently rounded corners and alternating muted indigo, red and olive backs. The foremost card has a single delicately engraved gold key as its central motif; the remaining cards have simple ornamental margins.

### [Shipyard](../public/works/shipyard.webp)

An intricate wooden two-masted sailing ship with cream full sails, a slim red pennant and an indigo hull. Its hull is emerging elegantly from the creased paper pages of an open logbook.

### [Constellate](../public/works/constellate.webp)

A small antique celestial globe on a brass meridian stand, deep midnight indigo globe with a sparse, very legible constellation of golden stars connected by fine lines. One elegant golden orbit crosses the sphere.

### [humane-product](../public/works/humane-product.webp)

A human right hand with a rolled linen shirt cuff carefully adjusting a small warm wooden drafting compass over a pale folded blueprint with a few red and indigo abstract shapes. Anatomically accurate hand in profile holding the hinge.

### [MiniUSB](../public/works/miniusb.webp)

A contemporary slim open silver laptop seen from the front at a slight angle, with a smaller separate upright tablet propped beside it in landscape orientation. A short curved red USB cord connects their edges. One simple blue mountain panorama extends across both screens. No branding, no UI.

### [小灯塔](../public/works/little-beacon.webp)

A single small white maritime lighthouse banded in vermilion, a warm yellow lantern under a dark cap, perched on a tiny rocky islet with one curling indigo wave lapping against it.

### [BG TAPE](../public/works/bg-tape.webp)

A chunky classic compact audio cassette, angled a little counterclockwise. Charcoal case, two circular cream spools with realistic exposed magnetic tape, narrow vermilion and warm cream stripes on a completely blank label. A short loose brown magnetic tape loop curls out beneath.

### [LuckyBGM](../public/works/luckybgm.webp)

A cheerful red mechanical tomato kitchen timer with a green leafy top and simple tiny unnumbered ticks around the middle; a pair of vintage navy on-ear headphones rests snugly around it, arching over the tomato. No numerals.

### [明读](../public/works/lucid.webp)

A beautiful thick open clothbound book in dark blue, pages fanned in a light breeze, with a long vermilion ribbon bookmark. From the spine at the center rises a single folded white origami crane.

### [EchoSpeak](../public/works/echospeak.webp)

A small blue and ochre songbird perched on the top edge of a handsome vintage silver broadcasting microphone with a short stand. Bird in profile with beak slightly open as if singing.

### [趋势信号](../public/works/trend-signal.webp)

An elegant antique brass handheld spyglass aimed up to the right, with a navy leather grip and a single tiny red swallow flying just above the front lens. Strong diagonal arrangement.

### [命记学堂](../public/works/mingji.webp)

An antique round Chinese astronomical calendar instrument. Circular concentric rings of deep cinnabar red and cream, small unlabeled brass tick marks, five coloured stone markers and a bronze spoon-shaped magnetic pointer balancing at its center. No writing, no characters.

### [蚂蚁之家](../public/works/ant-house.webp)

Two anatomically accurate worker ants in profile, one brick red and one deep blue-black, facing each other with antennae nearly touching, standing on opposite ends of a single gently curling green leaf. Prominent entomological detail.

### [山金矿工](../public/works/goldminer.webp)

A well-used steel pickaxe with a honey coloured wooden handle resting diagonally across a cluster of cracked slate ore containing one rich golden nugget and a few vivid vermilion raw garnet crystals.

### [BLACKTIDE](../public/works/blacktide.webp)

A squat, weathered, angular coastal concrete watch bunker with a single very small vermilion signal flag on its roof. A massive cresting dark ink-blue wave with white foam is curling up behind it and breaking on the rocky base. A compact dramatic maritime vignette, no people.

### [我是一个农民](../public/works/farmer-lab.webp)

A glass bell jar terrarium on a small wooden base encloses a vigorous green bean seedling with four broad veined leaves emerging from a dark soil mound. A slim scientific thermometer with a red column and a tiny brass sensor stand beside the plant inside the jar.

### [RA2 Commander](../public/works/ra2-commander.webp)

A vintage olive field radio with a long antenna, round tuning knobs, a detachable dark handset and a gracefully coiled cable on a folded tactical terrain map with a single small red flag pin. No insignia, branding or game graphics.

### [零点一元](../public/works/zero-one.webp)

A large copper coin standing upright on a dark green microprocessor with many delicate gold pins. The coin face shows a relief of a sunny mountain, no currency symbols or numbers. Fine gold circuit traces extend a short way like roots.

### [第二次署名](../public/works/second-signature.webp)

Two overlapping manuscript pages with faint elegant rules but no writing, wrapped with a thin burgundy ribbon. A black lacquer fountain pen with gold nib lies diagonally on top, beside one dramatic flowing vermilion ink stroke. Distinct from a feather quill.

### [报恩这件小事](../public/works/baoen.webp)

One graceful ivory-white freshwater eel in a dynamic S bend, its pearl scales and small delicate fins rendered with natural history precision. One deep olive round lotus leaf and a tiny pink lotus bud frame it in a few pale celadon water ripples, a restrained Jiangnan spring motif.
