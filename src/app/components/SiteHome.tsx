import { ArrowRight, ArrowUpRight, Check, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { ProductCatalog } from "@/app/components/ProductCatalog";
import { SiteHeader } from "@/app/components/SiteHeader";
import { Reveal } from "@/app/components/Reveal";
import { companyProfile } from "@/data/catalog";

function BrandMark() {
  return (
    <a className="brand" href="#top" aria-label="BHV Global — về đầu trang">
      <svg className="brand-symbol" viewBox="0 0 52 48" fill="none" aria-hidden="true">
        <path d="M4 17.5c7.4-8.2 14.8-8.2 22.2 0s14.8 8.2 22.2 0" />
        <path d="M4 28.5c7.4-8.2 14.8-8.2 22.2 0s14.8 8.2 22.2 0" />
        <path d="M4 39.5c7.4-8.2 14.8-8.2 22.2 0s14.8 8.2 22.2 0" />
      </svg>
      <span className="brand-wordmark"><strong>BHV</strong><small>GLOBAL</small></span>
    </a>
  );
}

function EmptyMedia({ label }: { label: string }) {
  return <div className="blank-image" aria-label={label}><span>{label}</span></div>;
}

export function SiteHome({ language }: { language: "en" | "vi" }) {
  const vi = language === "vi";
  return (
    <main id="top" className="site-shell">
      <SiteHeader language={language} />

      <section className="hero" aria-label="BHV Global introduction">
        {/* TODO: Add the approved BHV hero photograph here. Reference uses a full-width seafood photo with a dark overlay. */}
        <div className="hero-content"><h1>{vi ? "BHV GLOBAL – VIỆT NAM" : "BHV GLOBAL – VIETNAM"}</h1><p>{vi ? "BỔ SUNG GIỚI THIỆU CÔNG TY TẠI ĐÂY." : "COMPANY INTRODUCTION TO BE ADDED HERE."}</p><Link href={`/${language}/about`}>{vi ? "VỀ CHÚNG TÔI" : "ABOUT US"}</Link></div>
      </section>

      <ProductCatalog language={language} />

      <section className="group-section" id="investor"><div className="container">
        <Reveal><div className="center-heading"><span className="section-kicker">BHV GLOBAL</span><h2>{vi ? "Các công ty thành viên" : "Our Groups"}</h2></div></Reveal>
        {/* TODO: Replace each logo placeholder with a verified BHV group or partner logo. */}
        <div className="group-logo-window"><div className="group-logo-track">
          {[1, 2, 3, 4, 5, 6, 1, 2, 3, 4, 5, 6].map((item, index) => <div className="group-logo-placeholder" key={`${item}-${index}`}><EmptyMedia label={vi ? "THÊM LOGO ĐỐI TÁC" : "ADD PARTNER LOGO"} /></div>)}
        </div></div>
        <Reveal><div className="company-claim" id="about"><span className="claim-mark"><Check size={24} /></span><p>{vi ? "BỔ SUNG GIỚI THIỆU DOANH NGHIỆP TẠI ĐÂY." : "COMPANY INTRODUCTION TO BE ADDED HERE."}</p></div></Reveal>
      </div></section>

      <section className="quality-section" id="quality"><div className="container quality-inner"><Reveal><div><span className="section-kicker">{vi ? "CHẤT LƯỢNG · UY TÍN · HỢP TÁC" : "QUALITY · TRUST · PARTNERSHIP"}</span><h2>{vi ? "BỔ SUNG THÔNG TIN CHẤT LƯỢNG TẠI ĐÂY." : "QUALITY MESSAGE TO BE ADDED HERE."}</h2></div></Reveal><a className="quality-button" href="#contact">{vi ? "Xem chi tiết" : "View Detail"} <ArrowRight size={16} /></a></div></section>

      <section className="farms-section section-pad" id="farms"><div className="container">
        <Reveal><div className="section-heading-row"><div><span className="section-kicker">{vi ? "VÙNG NUÔI · ĐỐI TÁC" : "FARMING AREAS · PARTNERS"}</span><h2>{vi ? "Vùng nuôi" : "Farms"}</h2></div><p>{vi ? "BỔ SUNG THÔNG TIN VÙNG NUÔI TẠI ĐÂY." : "FARM DESCRIPTION TO BE ADDED HERE."}</p></div></Reveal>
        {/* TODO: Add approved farm, sourcing-area, and partner images here. */}
        <div className="farms-gallery"><Reveal><EmptyMedia label={vi ? "THÊM ẢNH VÙNG NUÔI 01" : "ADD FARM IMAGE 01"} /></Reveal><Reveal delay={0.08}><EmptyMedia label={vi ? "THÊM ẢNH VÙNG NUÔI 02" : "ADD FARM IMAGE 02"} /></Reveal><Reveal delay={0.16}><EmptyMedia label={vi ? "THÊM ẢNH VÙNG NUÔI 03" : "ADD FARM IMAGE 03"} /></Reveal></div>
      </div></section>

      <section className="news-section section-pad" id="news"><div className="container">
        <Reveal><div className="section-heading-row"><div><span className="section-kicker">{vi ? "CẬP NHẬT MỚI NHẤT" : "LATEST UPDATES"}</span><h2>{vi ? "Tin tức" : "News"}</h2></div><a className="view-all-link" href="#contact">{vi ? "Xem tất cả" : "View All"} <ArrowRight size={15} /></a></div></Reveal>
        {/* TODO: Replace sample news cards, dates, images, and links with approved news. */}
        <div className="news-grid">{[1, 2, 3].map((item) => <Reveal delay={item * 0.06} key={item}><article className="news-card"><EmptyMedia label={vi ? `THÊM ẢNH TIN TỨC 0${item}` : `ADD NEWS IMAGE 0${item}`} /><div><span className="news-date">{vi ? "BỔ SUNG NGÀY ĐĂNG" : "DATE TO BE ADDED"}</span><h3>{vi ? "BỔ SUNG TIÊU ĐỀ TIN TỨC" : "NEWS HEADLINE TO BE ADDED"}</h3><a href="#contact">{vi ? "Đọc thêm" : "Read More"} <ArrowUpRight size={14} /></a></div></article></Reveal>)}</div>
      </div></section>

      <section className="contact-section section-pad" id="contact"><div className="container">
        <Reveal><div className="center-heading"><span className="section-kicker">{vi ? "LIÊN HỆ" : "GET IN TOUCH"}</span><h2>{vi ? "Kết nối với BHV" : "Get in touch"}</h2><p>{vi ? "BỔ SUNG LỜI GIỚI THIỆU LIÊN HỆ TẠI ĐÂY." : "CONTACT INTRODUCTION TO BE ADDED HERE."}</p></div></Reveal>
        <div className="contact-grid">
          <Reveal><article className="contact-card"><span className="contact-icon"><Phone size={20} /></span><h3>{vi ? "Điện thoại" : "Quick Contacts"}</h3><p>{companyProfile.phone || (vi ? "BỔ SUNG SỐ ĐIỆN THOẠI TẠI ĐÂY." : "CONTACT PHONE TO BE ADDED HERE.")}</p></article></Reveal>
          <Reveal delay={0.08}><article className="contact-card"><span className="contact-icon"><Mail size={20} /></span><h3>{vi ? "Email" : "To send mail"}</h3><p>{companyProfile.email || (vi ? "BỔ SUNG EMAIL LIÊN HỆ TẠI ĐÂY." : "CONTACT EMAIL TO BE ADDED HERE.")}</p></article></Reveal>
          <Reveal delay={0.16}><article className="contact-card"><span className="contact-icon"><MapPin size={20} /></span><h3>{vi ? "Địa chỉ" : "Address"}</h3><p>{companyProfile.address || (vi ? "BỔ SUNG ĐỊA CHỈ DOANH NGHIỆP TẠI ĐÂY." : "BUSINESS ADDRESS TO BE ADDED HERE.")}</p></article></Reveal>
        </div>
      </div></section>

      <footer className="site-footer"><div className="container footer-main">
        <div className="footer-about"><BrandMark /><p>{vi ? "BỔ SUNG KHẨU HIỆU CÔNG TY." : "COMPANY TAGLINE TO BE ADDED."}</p><div className="social-links" aria-label="Social media"><a href="#contact" aria-label="Facebook">f</a><a href="#contact" aria-label="Instagram">◎</a><a href="#contact" aria-label="YouTube">▶</a></div></div>
        <div className="footer-column"><strong>{vi ? "THÔNG TIN" : "INFORMATION"}</strong><Link href={`/${language}/about`}>{vi ? "Về chúng tôi" : "About Us"}</Link><a href="#quality">{vi ? "Chất lượng" : "Quality"}</a><a href="#farms">{vi ? "Vùng nuôi" : "Farms"}</a><a href="#news">{vi ? "Tin tức" : "News"}</a><a href="#contact">{vi ? "Liên hệ" : "Contact Us"}</a></div>
        <div className="footer-column"><strong>{vi ? "SẢN PHẨM" : "PRODUCTS"}</strong><a href="#catalog">{vi ? "Tôm sú (tươi)" : "Black Tiger Shrimps (Raw)"}</a><a href="#catalog">{vi ? "Tôm thẻ (tươi)" : "Vannamei Shrimps (Raw)"}</a><a href="#catalog">{vi ? "Tôm thẻ (giá trị gia tăng)" : "Vannamei Shrimps (Value Added)"}</a><a href="#catalog">{vi ? "Sản phẩm khác" : "Other Products"}</a></div>
        {/* TODO: Connect the newsletter form, social URLs, and policy links after BHV provides them. */}
        <div className="footer-newsletter"><strong>{vi ? "THEO DÕI CHÚNG TÔI" : "FOLLOW US"}</strong><p>{vi ? "BỔ SUNG GIỚI THIỆU BẢN TIN." : "NEWSLETTER INTRODUCTION TO BE ADDED."}</p><div className="newsletter-form"><input type="email" aria-label={vi ? "Địa chỉ email" : "Email address"} placeholder={vi ? "Nhập địa chỉ email" : "Enter email address"} /><button type="button" aria-label={vi ? "Đăng ký" : "Subscribe"}><ArrowRight size={17} /></button></div><label><input type="checkbox" /> {vi ? "Tôi đồng ý với Điều khoản và Chính sách quyền riêng tư." : "I agree to the Terms and Conditions and Privacy Policy."}</label><small className="form-comment">{vi ? "TODO: Kết nối dịch vụ nhận bản tin." : "TODO: Connect to newsletter service."}</small></div>
      </div><div className="container footer-bottom"><span>© BHV GLOBAL. {vi ? "ĐÃ ĐĂNG KÝ BẢN QUYỀN." : "ALL RIGHTS RESERVED."}</span><span>{vi ? "BỔ SUNG THÔNG TIN DOANH NGHIỆP" : "BUSINESS INFORMATION TO BE ADDED"}</span></div></footer>
    </main>
  );
}

