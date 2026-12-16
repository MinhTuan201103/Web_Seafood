"use client";

import { Menu } from "lucide-react";
import Link from "next/link";

type Language = "en" | "vi";

export function SiteHeader({ language, page = "home" }: { language: Language; page?: "home" | "about" }) {
  const labels = language === "vi"
    ? { home: "Trang chủ", about: "Về chúng tôi", product: "Sản phẩm", quality: "Chất lượng", news: "Tin tức", contact: "Liên hệ", menu: "Mở menu" }
    : { home: "Home", about: "About Us", product: "Product", quality: "Quality", news: "News", contact: "Contact Us", menu: "Open menu" };
  const prefix = `/${language}`;
  const homeHref = `${prefix}#top`;
  const aboutHref = `${prefix}/about`;
  const setLanguage = (next: Language) => {
    document.cookie = `bhv-language=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
  };
  return <header className="site-header"><div className="container header-inner">
    <Link className="brand" href={homeHref} aria-label="BHV Global">
      <svg className="brand-symbol" viewBox="0 0 52 48" fill="none" aria-hidden="true"><path d="M4 17.5c7.4-8.2 14.8-8.2 22.2 0s14.8 8.2 22.2 0"/><path d="M4 28.5c7.4-8.2 14.8-8.2 22.2 0s14.8 8.2 22.2 0"/><path d="M4 39.5c7.4-8.2 14.8-8.2 22.2 0s14.8 8.2 22.2 0"/></svg>
      <span className="brand-wordmark"><strong>BHV</strong><small>GLOBAL</small></span>
    </Link>
    <nav className="desktop-nav" aria-label="Main navigation">
      <Link className={page === "home" ? "active" : ""} href={homeHref}>{labels.home}</Link><Link className={page === "about" ? "active" : ""} href={aboutHref}>{labels.about}</Link>
      <div className="nav-dropdown"><Link href={`${prefix}#catalog`}>{labels.product}</Link><div className="nav-dropdown-menu"><Link href={`${prefix}#shrimp-black-tiger`}>{language === "vi" ? "TÔM SÚ (TƯƠI)" : "BLACK TIGER SHRIMPS (RAW)"}</Link><Link href={`${prefix}#shrimp-vannamei`}>{language === "vi" ? "TÔM THẺ (TƯƠI)" : "VANNAMEI SHRIMPS (RAW)"}</Link><Link href={`${prefix}#value-added`}>{language === "vi" ? "TÔM THẺ (GIÁ TRỊ GIA TĂNG)" : "VANNAMEI SHRIMPS (VALUE ADDED PRODUCT)"}</Link></div></div>
      <Link href={`${prefix}#quality`}>{labels.quality}</Link><Link href={`${prefix}#news`}>{labels.news}</Link><Link href={`${prefix}#contact`}>{labels.contact}</Link>
    </nav>
    <div className="header-extras" aria-label="Choose language">
      <Link className={`flag language-label ${language === "en" ? "selected" : ""}`} href={page === "about" ? "/en/about" : "/en"} onClick={() => setLanguage("en")} aria-label="English">EN</Link>
      <Link className={`flag language-label ${language === "vi" ? "selected" : ""}`} href={page === "about" ? "/vi/about" : "/vi"} onClick={() => setLanguage("vi")} aria-label="Tiếng Việt">VN</Link>
    </div>
    <details className="mobile-menu"><summary aria-label={labels.menu}><Menu size={22}/></summary><nav aria-label="Mobile navigation"><Link href={homeHref}>{labels.home}</Link><Link href={aboutHref}>{labels.about}</Link><Link href={`${prefix}#catalog`}>{labels.product}</Link><Link href={`${prefix}#quality`}>{labels.quality}</Link><Link href={`${prefix}#news`}>{labels.news}</Link><Link href={`${prefix}#contact`}>{labels.contact}</Link></nav></details>
  </div></header>;
}
