# 发布到 DSH 插件市场

市场目录是 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)
（站点与 `dsh-market` 从这里生成）。上架就是在该仓库提一个 PR，添加
`data/plugins/Lin-Liszt__dsh-lucia-theme.yml` 一个文件；合并后主题 Tab 会自动收录。
没有上传接口。

## 1. GitHub 仓库

源码仓库：<https://github.com/Lin-Liszt/dsh-lucia-theme>（公开）。

```sh
git push -u origin main
```

仓库 Topics 至少包含 `dsh-plugin`。

## 2. GitHub Release

每次发版先把版本号升到 `package.json` 和无版本号的发布产物对齐，再打 Release：

```sh
node scripts/pack-release.mjs          # → dist/dsh-lucia-theme.tgz
```

Release 的资产名必须是 **`dsh-lucia-theme.tgz`（不带版本号）**，这样
`releases/latest/download/dsh-lucia-theme.tgz` 才不会在下一版 404。
当前市场条目用 `latest` 地址，Release tag 推荐 `v<版本号>`。

## 3. 提 PR

把本仓库的 `contrib/awesome-dsh-plugin.yml` 去注释后放到市场仓库的
`data/plugins/Lin-Liszt__dsh-lucia-theme.yml`，开一个 PR。

PR 标题：`Add dsh-lucia-theme (Lucia: Pyroath theme)`

PR 正文建议：

> Adds a theme entry (`category: theme`).
>
> `dsh-lucia-theme` is a DeepSeek Harness theme plugin for Lucia: Pyroath from Punishing: Gray Raven. It ships a crimson-black and rose-gold skin, two bridal video backdrops, a feathered sidebar portrait, three clickable portraits, nine vows, liquid-glass dock cards / composer, a refractive glass header, a wallpaper / avatar manager, and a settings section with persona and backdrop controls.
>
> It is based on the `dsh-aemeath-theme` code structure and EITAOT's `dsh-yeermu-theme`; credited in CREDITS.md. License: CC BY-NC 4.0 (the artwork and backdrop clips are third-party fan material and are not relicensed).

## 4. CI 会查什么

- `package.json` 声明 `dsh.bundle`（已有）
- 仓库至少创建满 **1 天**（这是自动检查；刚建的仓库首轮会因此失败）
- 条目文件名、URL、category、英文描述、icon / tarball 形状
- 英文描述必须单行；含 `: ` 时需要引号（本条目已引号包裹）
- 仓库加 `dsh-plugin` topic

## 5. 合并之后

- 站点与 `dsh-market` 的「主题」Tab 会在下一次构建后出现
- 之后改截图，只需更新仓库根目录的 `screenshots.json`（1–8 个相对路径），不用重提目录 PR
- 不要手改目录仓库自动生成的 README

## 注意

- 发布前先 `node tools/test-content.mjs` 与 `node tools/smoke.cjs client.js`
- `tools/_edge-profile/` 是本机浏览器缓存目录，**永远不要提交**
