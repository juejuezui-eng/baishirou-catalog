# 百适柔 H5 产品册样稿

## 更新产品

产品文字、价格、库存和图片路径在 `data/products.csv`。

用 Excel 打开 `data/products.csv`，改完后保存。新增产品就新增一行，删除产品就删除一行。

常改字段：

- `name`: 产品名称
- `spec`: 规格
- `pack`: 包装数量
- `livePrice`: 建议直播价
- `dropShipPrice`: 一件代发价
- `stock`: 库存
- `tagline`: 首页一句卖点
- `sellingPoints`: 详情页卖点
- `heroImage`: 首页主图，建议使用 `assets/products` 里压缩后的图片
- `detailImage`: 详情图

表格里卖点对应字段是 `sellingPoint1`、`sellingPoint2`、`sellingPoint3`、`sellingPoint4`。

## 更新产品图片

把原图放到 `assets/uploads`，文件名建议和产品编号对应，例如 `slide-01.png`。

改完表格和图片后，运行：

```powershell
.\tools\Update-Catalog.ps1
```

脚本会先把图片统一处理成最大 `1000*1000` 的正方形 JPG，并输出到 `assets/products`；再把 `data/products.csv` 导入成页面读取的 `data/products.mjs`。

## 本地预览

```bash
node server.mjs
```

打开 `http://localhost:4173`。
