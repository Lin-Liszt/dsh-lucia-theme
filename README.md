# 露西亚 · 誓焰终端（dsh-lucia-theme）

《战双帕弥什》露西亚·誓焰主题的 DeepSeek Harness 插件：深红黑 + 玫瑰金界面、两段花嫁动态壁纸、贴合侧栏的露西亚竖版立绘、三枚可点击裁切头像、九句「誓言」、可编辑角色卡，以及壁纸 / 头像管理面板。

An unofficial, non-commercial Lucia: Pyroath fan theme for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness): crimson-black and rose-gold UI, two bridal video backdrops, a feathered sidebar portrait, three clickable portraits, nine vows, switchable liquid-glass dock cards and composer, a refractive glass header, and a wallpaper / avatar manager.

> 非官方、非商业同人作品。角色与世界观版权归库洛游戏（Kuro Games）所有。
> 功能蓝本为 `dsh-aemeath-theme`（爱弥斯主题），代码结构承自 EITAOT 的 `dsh-yeermu-theme`。

![露西亚 · 誓焰终端 新会话页](docs/preview.webp)

## 功能

| 模块 | 说明 |
|---|---|
| 深红黑主题 | 侧栏 `#1A0B10`、底栏 `#12070A`、面板 `#3A1B22`，玫瑰金 `#D8A5A0` / `#E8B4B0` 点缀 |
| 侧栏立绘 | 使用给定的露西亚竖版图，裁去上下空白并羽化融入深酒色侧栏，不使用突兀的矩形白底 |
| 新会话按钮 | 左侧为手绘「绯焰星标」——与爱弥斯同构的简洁四芒星，玫瑰金到绯红的斜向渐变；按钮为玫瑰金渐变边 + 酒红底 + 浅粉字 |
| 背景壁纸 | Wallpaper Engine 工坊 3423338232《露西亚花嫁1》、3423347407《露西亚花嫁2》，1080p / 30fps 循环播放 |
| 中央终端卡 | 圆形头像可点击轮换（雪绒原画 / 晨光元气 / 星愿比心），下方为「共鸣」角色扮演开关 |
| 右侧「誓言」卡 | 九句誓言每 8 秒轮换；中央卡语与侧栏题句同步为指定文案 |
| 天气 | 显示地点「空中花园」，真实天气数据来自 Open-Meteo，Host 缓存 10 分钟 |
| 输入区 | 新会话 / 会话内输入卡：背景 `#3A1B22`、文字 `#FFE1E6`、边框 `rgba(216,165,160,.35)`、图标 `#E8B4B0` |
| 会话顶栏 | 玫瑰笺和誓约玻璃两种模式都使用爱弥斯同款液态玻璃：同一套 SVG 位移折射、白色高光边和半透明蓝白底，标题与图标为深色；不再是深酒红实底或平面白色 |
| 液态玻璃 | 点左下「切换卡片样式」进入「誓约玻璃」时，底部输入框、天气 / 终端 / 誓言三张卡与底衬全部切换为爱弥斯同款透明液态玻璃：SVG 位移折射、白色高光边、透明淡蓝白底；文字保持浅粉白以适配露西亚壁纸，发送键保留玫瑰金 → 绯红配色。玫瑰笺模式下的底部卡片保持深酒红 |
| 窗口与气泡 | 深酒红玻璃卡片、玫瑰金描边、暗红信息气泡 |
| 开屏 | 宿主进度条预热页：只显示《露西亚花嫁2》壁纸、题句与进度条；正常启动不再叠加标题开屏。客户端标题屏只作为预热页不可用时的后备 |
| 壁纸 / 头像管理 | 侧栏左下 ＋ 面板：上传 mp4/webm 壁纸或 png/jpg/webp/gif 头像，可删除内置或自定义项 |
| 角色卡 | 默认关闭；点中央卡「共鸣」或设置 → 露西亚 → 角色扮演开启，下一条消息起作为系统提示词生效 |
| 角色化身 | 设置 → 露西亚：界面不透明度、视频强度、压暗、影片选择、开屏、声音、角色扮演 |
| 上下文压缩面板 | 设置 → 露西亚末尾；需另装有 `billion-context-dsh`，未装则不显示 |
| 余额芯片 | 读取 DSH 账号余额 |

## 安装

需要 DSH `>= 0.4.0-rc.2`（0.4.x 系列）。从仓库安装：

```sh
dsh plugin --profile <profile> add https://github.com/Lin-Liszt/dsh-lucia-theme
```

或者用 Release 里的预构建包（免克隆）：

```sh
dsh plugin --profile <profile> add https://github.com/Lin-Liszt/dsh-lucia-theme/releases/latest/download/dsh-lucia-theme.tgz
```

桌面端也可以直接在插件市场里搜「露西亚」一键安装。

安装或升级后**需要重启一次 DSH**；仅改样式时可刷新页面。

## 素材说明

| 素材 | 来源 |
|---|---|
| 露西亚竖版图、三枚头像 | 用户提供的 `露西亚竖版.png`；「雪绒原画」从竖版图裁切，「晨光元气」「星愿比心」从 `头像` 文件夹内两张插画裁取头部 |
| 两段动态壁纸 | Wallpaper Engine 创意工坊 3423338232 / 3423347407《【战双帕弥什】露西亚花嫁1 / 2》 |
| 开屏动画 | 预热页用《露西亚花嫁2》`bg-2`（1080p / 30fps）；后备标题屏用带原声 `boot` |
| 绯焰星标 / 插件入口图标 / 字标 | 星标与 `Lucia` 字标为新绘 SVG；插件入口图标使用「雪绒 · 原画」头像（圆角方形），资源在 `tools/artwork/` 与 `tools/previews/` |
| 像素字体 | 随上游主题分发的 `pixel.ttf` |

更完整的角色解析见 [docs/LUCIA.md](docs/LUCIA.md)，素材与授权见 [CREDITS.md](CREDITS.md) 和 [NOTICE.md](NOTICE.md)。

## 自定义

- 壁纸 / 头像文件保存在 `%DSH_HOME%/lucia-theme/library/`（默认 `C:\Users\<你>\.dsh\lucia-theme\library`）。
- 天气默认坐标沿用原主题（东莞），显示名固定为「空中花园」。如需换坐标，在 `%DSH_HOME%/lucia-theme/weather.json` 写入 `{ "latitude": 23.0207, "longitude": 113.7518, "label": "空中花园" }`。
- 角色卡文件在包内 `assets/persona.md`。在设置 → 露西亚里点「打开角色卡文件」编辑，再点「应用角色卡」；无需重启。
- 主题运行时不会写角色卡到工作区；开启后由 Host 作为系统提示词的一部分注入。

## Host 路由

`index.js` 注册：`/lucia-theme/{bg-1.mp4,bg-2.mp4,boot.mp4,side-figure.png,pixel-font,metrics,weather,balance,preset,persona,open-card,acp-config,library,library/file,library/upload,library/delete}`。视频与字体走 Range 流式响应；所有路由套同源检查。

## 许可

代码与样式沿用 [CC BY-NC 4.0](LICENSE)：仅供个人学习、研究与欣赏，**禁止商业使用**。角色、机体设定、官方美术及原图作者的权利归各自权利方所有，详见 [NOTICE.md](NOTICE.md)。

## 开发

- `client.js`：Client 半（单文件预构建，无打包步骤）
- `index.js`：Host 半
- `assets/`：视频、字体、角色卡、preset、侧栏图
- `tools/`：素材加工、图标渲染与同源 / 回归测试
- `docs/LUCIA.md`：角色解析与设计说明

`tools/lucia-skin.css` → `tools/inject-skin.mjs` 把追加样式注入 `client.js`。修改样式后运行 `node tools/inject-skin.mjs` 并做 `node --check client.js`。
