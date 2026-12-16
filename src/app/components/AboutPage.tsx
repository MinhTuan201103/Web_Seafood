import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { SiteHeader } from "@/app/components/SiteHeader";
import { Reveal } from "@/app/components/Reveal";

export function AboutPage({ language }: { language: "en" | "vi" }) {
  const vi = language === "vi";
  return <main id="top" className="site-shell">
    <SiteHeader language={language} page="about" />
    <section className="hero about-hero"><div className="hero-content"><h1>{vi ? "VỀ BHV GLOBAL" : "ABOUT BHV GLOBAL"}</h1><p>{vi ? "BỔ SUNG GIỚI THIỆU DOANH NGHIỆP TẠI ĐÂY." : "COMPANY INTRODUCTION TO BE ADDED HERE."}</p></div></section>
    <section className="about-intro section-pad"><div className="container about-layout">
      {/* TODO: Add the approved company profile image here. */}
      <div className="blank-image about-photo"><span>{vi ? "THÊM ẢNH DOANH NGHIỆP" : "ADD COMPANY IMAGE"}</span></div>
      <Reveal><div><span className="section-kicker">{vi ? "VỀ CHÚNG TÔI" : "ABOUT US"}</span><h2>{vi ? "Kết nối giá trị thủy sản Việt Nam" : "Connecting the value of Vietnamese seafood"}</h2><p>{vi ? "Bổ sung câu chuyện, năng lực và định hướng phát triển của BHV Global tại đây." : "Add BHV Global’s story, capabilities and vision here."}</p><p>{vi ? "Nội dung giới thiệu chi tiết sẽ được cập nhật khi có thông tin chính thức." : "The full company profile will be added when approved information is available."}</p><Link className="detail-button" href={`/${language}#catalog`}>{vi ? "Khám phá sản phẩm" : "Explore Products"} <ArrowRight size={16}/></Link></div></Reveal>
    </div></section>
    <section className="about-values"><div className="container"><Reveal><div className="center-heading"><span className="section-kicker">BHV GLOBAL</span><h2>{vi ? "Giá trị của chúng tôi" : "Our Values"}</h2></div></Reveal><div className="values-grid">{[1,2,3].map((n)=><Reveal key={n}><article className="value-card"><span className="claim-mark"><Check size={22}/></span><h3>{vi ? `GIÁ TRỊ ${n}` : `VALUE ${n}`}</h3><p>{vi ? "BỔ SUNG THÔNG TIN GIÁ TRỊ CỐT LÕI TẠI ĐÂY." : "CORE VALUE DESCRIPTION TO BE ADDED HERE."}</p></article></Reveal>)}</div></div></section>
  </main>;
}
