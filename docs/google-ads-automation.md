# Google Ads 自动化观测方案

如果不想手动一个个导出报表，推荐先用 **Google Ads Scripts → Google Sheets** 的轻量自动化方案。它不需要把 Google 密码交给任何人，也不需要先申请 Google Ads API Developer Token。

## 推荐架构

1. `millerily21@gmail.com` 保留 Google Ads 只读或标准权限。
2. 在 Google Ads 后台创建一个 Script。
3. Script 每天自动把 Campaign、Ad Group、Keyword、Search Terms、Device、Geo 数据写入 Google Sheet。
4. 你把 Google Sheet 以只读方式分享给优化人员或分析工具。
5. 后续如果要做自动预警、BI、CRM 回传，再升级到 Google Ads API。

## 本仓库已提供脚本

脚本位置：`scripts/google-ads-export-to-sheets.js`

该脚本只做报表导出，不会修改广告系列、预算、出价、关键词或广告文案。

## 安装步骤

1. 新建一个 Google Sheet，复制完整 URL。
2. 打开 `scripts/google-ads-export-to-sheets.js`。
3. 把 `SPREADSHEET_URL` 改成你的 Google Sheet URL。
4. 登录 Google Ads。
5. 进入 **Tools / 工具** → **Bulk actions / 批量操作** → **Scripts / 脚本**。
6. 新建脚本，粘贴 `scripts/google-ads-export-to-sheets.js` 的全部内容。
7. 点击授权并预览。
8. 确认 Google Sheet 出现以下标签页：
   - `readme`
   - `campaigns`
   - `ad_groups`
   - `keywords`
   - `search_terms`
   - `devices`
   - `geo`
9. 设置每天运行一次，例如每天早上 8 点。
10. 把 Google Sheet 分享为只读，用于后续观测和诊断。

## 当前导出的数据范围

默认时间范围已改为 `ALL_TIME`，用于查看全部历史数据；每个报表最多导出 5000 行。可以在脚本顶部修改：

```js
const DATE_RANGE = 'ALL_TIME';
const ROW_LIMIT = 5000;
```

常用时间范围：

- `ALL_TIME`（全部时间，脚本会去掉日期过滤）
- `YESTERDAY`
- `LAST_7_DAYS`
- `LAST_14_DAYS`
- `LAST_30_DAYS`
- `THIS_MONTH`
- `LAST_MONTH`

## 自动化观测重点

自动同步到表格后，优先看这些问题：

1. 哪些 Campaign 花费高但无转化。
2. 哪些 Ad Group CPA 高于目标。
3. 哪些 Keyword 点击多但没有询盘。
4. Search Terms 中哪些词应该加入否定关键词。
5. 哪些国家或地区只有花费没有询盘。
6. 移动端和桌面端哪个转化更好。
7. 哪些产品线值得加预算。

## 下一步可升级方向

如果 Google Sheet 方案稳定，可以继续升级：

1. Looker Studio 连接 Google Sheet，生成自动看板。
2. 增加邮件预警，例如昨日花费异常、转化为 0、CPA 超标。
3. 接入 Google Ads API，自动拉取更完整数据。
4. 将有效询盘从 CRM 回传 Google Ads，优化真实成交质量。
