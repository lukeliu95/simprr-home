# SImprr

SImprr 收录 Luke 的作品和文章。首页列出公开项目和最新三篇文章，博客页收录全部定稿。项目各自运行，主页可链接到项目网站，也可以只展示介绍。

![SImprr 主页预览](docs/home.png)

[字标 SVG](public/simprr.svg) · [设计规格](docs/2027-01-01-brand-spec.md) · [手机预览](docs/home-mobile.png) · [分类目录](docs/catalog.png) · [全部插图](docs/illustrations.png)

## 本地运行

使用 Node.js 24 和 pnpm 10。在仓库根目录执行以下命令，然后打开 [本地首页](http://localhost:3000)。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

无需数据库、账号或其他项目的源码。默认展示 AgriHelp 的[项目介绍](src/lib/projects.ts)。

## 写博客

1. 运行 `pnpm post new first-post`，用编辑器打开 `blog/drafts/first-post.md`。短名用小写英文字母、数字和连字符。
2. 第一行写 `# 我的第一篇文章`，空一行后写 Markdown 正文。可用小标题、列表、链接、图片和表格。原始 HTML 会被跳过。
3. 确认可以公开后，运行 `pnpm post ready first-post`。脚本保留草稿，并按日本日期生成 `blog/published/YYYY-MM-DD-first-post.md`。刷新本地首页和 `/blog/first-post` 检查效果。
4. 之后要改文章，直接编辑定稿。把定稿提交到仓库，网站下次构建时会更新列表和文章页。

草稿目录被 Git 忽略。定稿推送到公开仓库后，任何人都能在 GitHub 阅读。定稿命令只写本地文件，不会推送或部署。日期用于排序，不提供定时发布。

## 加项目

在 [项目清单](src/lib/projects.ts) 中按用途登记。每件作品都要填写名称 `name`、简介 `summary`、插图路径 `cover` 和图片说明 `illustration`。例如把图片放在 `public/works/gitmap.webp`，路径写成 `/works/gitmap.webp`。可参考[插图规格和提示词](docs/2027-01-01-illustrated-catalog.md)。

- 外部网站和 GitHub 作品放在 `catalog` 对应分类。填写公开网址 `site` 或作者账号下的仓库名 `repo`。两者都有时，填在同一条。
- 需要站内详情页的项目放在 `projects`。再填写唯一短名 `slug`、中文标题 `title` 和介绍段落 `sections`。有公开网址就填 `url`，否则首页会打开 `/projects/项目短名`。

以下配置均可留空。改动后重启本地服务，或重新构建网站。

| 变量 | 用途 |
| --- | --- |
| `AGRIHELP_LOCAL_URL` | 开发时优先使用的种菜站地址，放在 `.env.development.local` |
| `AGRIHELP_URL` | 种菜站公开网址，留空时展示介绍 |
| `SITE_URL` | 主页的完整站点地址，用于生成站点地图。留空时地图没有条目 |

## 验证

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm start
```

主页代码按 [MIT 许可](LICENSE) 开源。文章与所列项目的授权由各自作者决定。
