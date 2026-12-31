# List Delta Desk · 清单核对台

Compare two single-column lists offline in your browser. Find missing entries, duplicates and count differences. The interface is in Chinese. Download **index.html**, open it locally and paste one column into each box. No build or server required.

## 核对两份 Excel 清单

1. 下载 index.html，用现代浏览器打开。点击「载入示例」试用，或分别粘贴两列数据，不含表头。
2. A 填应有记录，B 填实际记录。每次出现算一件。比如 A 有两个轴承，B 有一个，差值为 −1，表示少一个。
3. 点击「仅 A」查看完全缺失的条目。「次数不同」只列出两边都有、次数不同的条目。「重复项」与其他分类可重叠。
4. 可按关键词继续筛选。导出会包含所有符合条件的行，每种条目一行，含 A、B 次数和差值。

空白行会被跳过。可选择忽略首尾空白或英文大小写，合并后显示首次出现的写法。每行按纯文本处理，不解析带换行的单元格、CSV 引号或数量列。制表符会触发多列提示。

## 数据与文件

页面不上传或主动保存输入。关闭前请导出结果。CSV 带 UTF-8 BOM。导入 Excel 时将第一列设为文本，避免前导零丢失。以 =、+、-、@ 开头的条目（含前置空白）会加单引号以降低被解释为公式的风险。

## Development

Edit index.html directly. Run `node --test test.cjs` with Node.js 20+ to test the logic embedded in the page. For a UI smoke test load the sample, check that 轴承 has delta −1, swap the lists and expect +1. Paste a tab-separated row to check that export becomes disabled.

MIT licensed. Developed with AI assistance.
