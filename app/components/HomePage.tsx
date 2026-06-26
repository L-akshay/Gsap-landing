import Image from "next/image";
import Link from "next/link";
import { Footer } from "./Footer";
import { GsapAnimations } from "./GsapAnimations";
import { Header } from "./Header";

export function HomePage() {
  return (
    <>
      <main>
        <section className="hero">
          <Header />
          <div className="container">
            <h1>JUICY</h1>
            <Image id="cans" src="/img/can.png" alt="ブラックベリージュースの缶" width={900} height={1200} priority />
            <Image id="blackberry1" src="/img/blackberry.png" alt="" width={420} height={420} aria-hidden />
            <Image id="blackberry2" src="/img/blackberry.png" alt="" width={420} height={420} aria-hidden />
            <Image id="blackberry3" src="/img/blackberry.png" alt="" width={420} height={420} aria-hidden />
            <Image id="left" src="/img/leaf.png" alt="" width={240} height={240} aria-hidden />
            <Image id="coconoutleaf" src="/img/coconoutleaf.png" alt="" width={420} height={420} aria-hidden />
          </div>
        </section>

        <section className="about tow" id="about">
          <div className="container">
            <div className="text">
              <h2>
                自然のいちばん澄んだ味わいを
                <span> 手仕事で丁寧に</span>
              </h2>
              <div className="boxs">
                <div className="box">
                  <Image src="/img/blackberry.png" alt="" width={80} height={80} aria-hidden />
                  <h4>100% オーガニック。</h4>
                  <p>森で熟した果実だけを選び、ひとしずくごとにビタミンと香りを閉じ込めました。</p>
                </div>
                <div className="box">
                  <Image src="/img/blackberry.png" alt="" width={80} height={80} aria-hidden />
                  <h4>砂糖不使用。</h4>
                  <p>甘さは自然そのもの。毎日を軽やかに満たす、すっきりとした飲み心地です。</p>
                </div>
              </div>
              <Link href="/product" className="btn">
                商品を見る
              </Link>
            </div>
          </div>
        </section>

        <section className="stand three">
          <div className="container">
            <h3>ブラックベリー</h3>
            <Image src="/img/stand.png" alt="ブラックベリージュースのディスプレイ" width={1000} height={700} />
          </div>
        </section>
      </main>
      <Footer />
      <GsapAnimations />
    </>
  );
}
