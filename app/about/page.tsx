import Image from "next/image";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export const metadata = {
  title: "私たち | Juice",
};

export default function AboutPage() {
  return (
    <>
      <main className="subpage">
        <section className="sub-hero about-story">
          <Header />
          <div className="sub-hero-inner">
            <p className="eyebrow">私たち</p>
            <h1>果実の力を、できるだけまっすぐ届けます。</h1>
            <p>
              Juice は、素材の香り・色・余韻を大切にする小さなブランドです。毎日のリズムに寄り添う一杯を、丁寧な製法でつくっています。
            </p>
            <div className="mini-grid">
              <span>有機果実</span>
              <span>低温製法</span>
              <span>砂糖不使用</span>
            </div>
            <Image src="/img/blackberry.png" alt="" width={180} height={180} aria-hidden />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
