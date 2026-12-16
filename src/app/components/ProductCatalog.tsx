"use client";

import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";

// TODO: Keep the tab labels as reference content until BHV confirms its product range.
const categories = [
  { id: "shrimp-black-tiger", en: "BLACK TIGER SHRIMPS (RAW)", vi: "TÔM SÚ (TƯƠI)", products: ["Raw HOSO", "Raw HLSO", "Raw PD&PTO", "Raw Butterfly"] },
  { id: "shrimp-vannamei", en: "VANNAMEI SHRIMPS (RAW)", vi: "TÔM THẺ (TƯƠI)", products: ["Raw HOSO", "Raw HLSP Ezypeel", "Raw PD&PTO", "Raw Skewer"] },
  { id: "value-added", en: "VANNAMEI SHRIMPS (VALUE ADDED PRODUCT)", vi: "TÔM THẺ (SẢN PHẨM GIÁ TRỊ GIA TĂNG)", products: ["Breaded Shrimp", "Breaded Filo Shrimp", "Breaded Garlic Shrimp", "Marinated Shrimp"] },
];

function BlankImage({ label }: { label: string }) {
  return <div className="blank-image" role="img" aria-label={label}><span>{label}</span></div>;
}

export function ProductCatalog({ language }: { language: "en" | "vi" }) {
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    const syncCategoryFromHash = () => {
      const index = categories.findIndex((item) => `#${item.id}` === window.location.hash);
      if (index >= 0) setSelected(index);
    };
    syncCategoryFromHash();
    window.addEventListener("hashchange", syncCategoryFromHash);
    return () => window.removeEventListener("hashchange", syncCategoryFromHash);
  }, []);
  const category = categories[selected];
  const vi = language === "vi";
  const localizedProducts = vi
    ? [
        ["Tôm sú nguyên con (HOSO)", "Tôm sú bỏ đầu, còn vỏ (HLSO)", "Tôm sú bỏ đầu, lột vỏ, rút chỉ (PD&PTO)", "Tôm sú cánh bướm"],
        ["Tôm thẻ nguyên con (HOSO)", "Tôm thẻ lột vỏ rút chỉ (EZ Peel)", "Tôm thẻ bỏ đầu, lột vỏ, rút chỉ (PD&PTO)", "Tôm thẻ xiên que"],
        ["Tôm tẩm bột", "Tôm cuộn bột filo", "Tôm tẩm tỏi", "Tôm tẩm ướp"],
      ][selected]
    : category.products;
  return <section className="product-catalog" id="catalog">
    <div className="container">
      <header className="catalog-heading"><h2>{vi ? "Danh mục sản phẩm" : "Our Product Categories"}</h2><span className="shrimp-divider" aria-hidden="true">⌁</span></header>
      <div className="category-tabs" role="tablist" aria-label="Product categories">
        {categories.map((item, index) => <button key={item.id} id={item.id} role="tab" aria-selected={selected === index} aria-controls="category-panel" onClick={() => { setSelected(index); window.history.replaceState(null, "", `#${item.id}`); }}>{item[language]}</button>)}
      </div>
      <article key={category.id} id="category-panel" role="tabpanel" aria-labelledby={category.id} className="category-panel category-panel-enter">
          <div className="category-feature-row">
            {/* TODO: Replace this frame with the matching BHV category photograph. */}
            <BlankImage label={vi ? "THÊM ẢNH DANH MỤC SẢN PHẨM" : "ADD PRODUCT CATEGORY IMAGE"} />
            <div className="category-feature-copy"><h3>{category[language]}</h3><p>{vi ? "BỔ SUNG MÔ TẢ SẢN PHẨM TẠI ĐÂY." : "PRODUCT DESCRIPTION TO BE ADDED HERE."}</p><p>{vi ? "Bổ sung nguồn gốc, quy cách, tiêu chuẩn chất lượng và ứng dụng khi có thông tin chính thức từ BHV." : "Replace this text with the product origin, specifications, quality details and applications once BHV content is available."}</p>
              <div className="product-types">{localizedProducts.map((product) => <span key={product}><CheckCircle size={19} />{product}</span>)}</div>
              <a className="detail-button" href="#contact">{vi ? "Xem chi tiết" : "View Detail"} <ArrowRight size={16} /></a>
            </div>
          </div>
          {/* TODO: Replace the four sample names and add approved product photographs. */}
          <div className="sample-products-grid">{localizedProducts.map((product) => <article key={product} className="sample-product-card"><BlankImage label={vi ? "THÊM ẢNH SẢN PHẨM" : "ADD PRODUCT IMAGE"} /><h4>{product}</h4></article>)}</div>
      </article>
    </div>
  </section>;
}

