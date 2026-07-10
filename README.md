# jiekang-website

## Google Ads 自动化文件在哪里

本仓库里和 Google Ads 自动化相关的文件有两个：

- 自动导出脚本：`scripts/google-ads-export-to-sheets.js`
- 中文安装说明：`docs/google-ads-automation.md`

如果你在 GitHub / 代码仓库页面里找不到脚本，可以按这个路径点开：

1. 进入仓库首页。
2. 点击 `scripts` 文件夹。
3. 点击 `google-ads-export-to-sheets.js`。
4. 复制整个文件内容。
5. 到 Google Ads 后台粘贴到 **Tools / 工具 → Bulk actions / 批量操作 → Scripts / 脚本**。

## 使用前必须修改的地方

打开 `scripts/google-ads-export-to-sheets.js` 后，先找到这一行：

```js
const SPREADSHEET_URL = 'PASTE_GOOGLE_SHEET_URL_HERE';
```

把 `PASTE_GOOGLE_SHEET_URL_HERE` 替换成你的 Google Sheet 链接。

例如：

```js
const SPREADSHEET_URL = 'https://docs.google.com/spreadsheets/d/你的表格ID/edit';
```

然后再把整个脚本复制到 Google Ads Scripts 里运行。

## 推荐操作顺序

1. 新建一个 Google Sheet。
2. 复制 Google Sheet 的完整 URL。
3. 打开 `scripts/google-ads-export-to-sheets.js`。
4. 替换 `SPREADSHEET_URL`。
5. 登录 Google Ads。
6. 进入 **Tools / 工具 → Bulk actions / 批量操作 → Scripts / 脚本**。
7. 新建脚本并粘贴完整代码。
8. 点击授权和预览。
9. 确认 Google Sheet 出现 `campaigns`、`ad_groups`、`keywords`、`search_terms`、`devices`、`geo` 等标签页。
10. 设置每天自动运行。

更多细节见：`docs/google-ads-automation.md`。


## 查看全部时间数据

脚本默认已设置为全部时间：

```js
const DATE_RANGE = 'ALL_TIME';
```

如果只想看最近 30 天，可以改成：

```js
const DATE_RANGE = 'LAST_30_DAYS';
```
