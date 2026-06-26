import Image from "next/image";
import Link from "next/link";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export const metadata = {
  title: "商品 | Juice",
};

export default function ProductPage() {
  return (
    <>
      <main className="subpage">
        <section className="sub-hero">
          <Header />
          <div className="sub-hero-inner product-layout">
            <div>
              <p className="eyebrow">商品</p>
              <h1>ブラックベリーの濃い香りを、なめらかな一缶に。</h1>
              <p>
                余計な甘さを加えず、果実の酸味と深い色をそのまま楽しめるプレミアムジュースです。
              </p>
              <Link href="/contact" className="btn light">
                購入について相談
              </Link>
            </div>
            <Image src="/img/can.png" alt="Juice ブラックベリー缶" width={520} height={760} priority />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
