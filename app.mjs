import { products, shippingInfo } from "./data/products.mjs";

const app = document.querySelector("#app");
const productById = new Map(products.map((product) => [product.id, product]));

function moneyLabel(value) {
  return String(value).replace(/元元$/, "元");
}

function renderHome() {
  document.title = "百适柔抽纸货盘";
  app.innerHTML = `
    <main class="page">
      <header class="hero">
        <div class="brand-mark">BAISHIROU</div>
        <h1>百适柔抽纸货盘</h1>
        <p>源头工厂 · 支持一件代发</p>
        <dl class="ship-strip">
          <div><dt>发货</dt><dd>${shippingInfo.speed}</dd></div>
          <div><dt>产地</dt><dd>${shippingInfo.origin}</dd></div>
          <div><dt>快递</dt><dd>${shippingInfo.carriers}</dd></div>
          <div class="ship-wide"><dt>不发区域</dt><dd>${shippingInfo.excludedRegions}</dd></div>
        </dl>
      </header>

      <section class="catalog" aria-label="产品列表">
        <div class="section-title">
          <h2>产品列表</h2>
          <span>${products.length}款</span>
        </div>
        <div class="product-list">
          ${products.map(renderProductCard).join("")}
        </div>
      </section>

    </main>
  `;

  app.querySelectorAll("[data-product-id]").forEach((button) => {
    button.addEventListener("click", () => {
      location.hash = `product=${button.dataset.productId}`;
    });
  });
}

function renderProductCard(product, index) {
  return `
    <article class="product-card">
      <div class="product-image-wrap">
        <img src="${product.heroImage}" alt="${product.name}" loading="${index < 3 ? "eager" : "lazy"}" />
      </div>
      <div class="product-body">
        <div class="product-head">
          <span class="product-index">${String(index + 1).padStart(2, "0")}</span>
          <h3>${product.name}</h3>
        </div>
        <p class="tagline">${product.tagline}</p>
        <dl class="facts">
          <div><dt>规格</dt><dd>${product.spec}</dd></div>
          <div><dt>包装</dt><dd>${product.pack}</dd></div>
          <div><dt>库存</dt><dd>${product.stock}</dd></div>
        </dl>
        <div class="price-row">
          <div class="price-main">
            <span>直播价</span>
            <strong>${moneyLabel(product.livePrice)}</strong>
          </div>
          <div class="price-sub">
            <span>一件代发</span>
            <strong>${moneyLabel(product.dropShipPrice)}</strong>
          </div>
        </div>
        <button class="detail-button" type="button" data-product-id="${product.id}" aria-label="查看${product.name}详情">
          <span>查看详情</span>
          <span aria-hidden="true">›</span>
        </button>
      </div>
    </article>
  `;
}

function renderDetail(product) {
  document.title = `${product.name} - 百适柔抽纸货盘`;
  app.innerHTML = `
    <main class="page detail-page">
      <nav class="detail-nav">
        <button class="back-button" type="button" aria-label="返回产品列表">
          <span aria-hidden="true">‹</span>
          <span>返回</span>
        </button>
      </nav>

      <article class="detail-panel">
        <img class="detail-hero" src="${product.heroImage}" alt="${product.name}" />
        <div class="detail-content">
          <p class="brand-mark compact">BAISHIROU</p>
          <h1>${product.name}</h1>
          <p class="detail-tagline">${product.tagline}</p>

          <div class="detail-prices">
            <div>
              <span>建议直播价</span>
              <strong>${moneyLabel(product.livePrice)}</strong>
            </div>
            <div>
              <span>一件代发</span>
              <strong>${moneyLabel(product.dropShipPrice)}</strong>
            </div>
          </div>

          <dl class="detail-facts">
            <div><dt>规格</dt><dd>${product.spec}</dd></div>
            <div><dt>包装</dt><dd>${product.pack}</dd></div>
            <div><dt>库存</dt><dd>${product.stock}</dd></div>
            <div><dt>发货</dt><dd>${shippingInfo.origin}｜${shippingInfo.speed}</dd></div>
            <div><dt>快递</dt><dd>${shippingInfo.carriers}</dd></div>
          </dl>

          <section class="selling-points">
            <h2>产品卖点</h2>
            <ul>
              ${product.sellingPoints.map((point) => `<li>${point}</li>`).join("")}
            </ul>
          </section>
        </div>
      </article>

      <section class="detail-image-section">
        <h2>详情图</h2>
        <img src="${product.detailImage}" alt="${product.name}详情图" />
        <p class="image-error" hidden>详情图未找到，请检查表格里的 detailImage 路径和图片文件名是否一致。</p>
      </section>
    </main>
  `;

  app.querySelector(".back-button").addEventListener("click", () => {
    history.pushState("", document.title, location.pathname);
    renderHome();
    window.scrollTo({ top: 0 });
  });

  const detailImage = app.querySelector(".detail-image-section img");
  detailImage.addEventListener("error", () => {
    detailImage.hidden = true;
    app.querySelector(".image-error").hidden = false;
  });
}

function route() {
  const match = location.hash.match(/product=([^&]+)/);
  const product = match ? productById.get(decodeURIComponent(match[1])) : null;

  if (product) {
    renderDetail(product);
  } else {
    renderHome();
  }

  window.scrollTo({ top: 0 });
}

window.addEventListener("hashchange", route);
route();
