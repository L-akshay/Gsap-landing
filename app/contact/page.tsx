import { Footer } from "../components/Footer";
import { Header } from "../components/Header";

export const metadata = {
  title: "お問い合わせ | Juice",
};

export default function ContactPage() {
  return (
    <>
      <main className="subpage">
        <section className="sub-hero contact-page">
          <Header />
          <div className="sub-hero-inner narrow">
            <p className="eyebrow">お問い合わせ</p>
            <h1>商品、取扱い、コラボレーションのご相談はこちら。</h1>
            <form className="contact-form">
              <label>
                お名前
                <input type="text" name="name" autoComplete="name" />
              </label>
              <label>
                メールアドレス
                <input type="email" name="email" autoComplete="email" />
              </label>
              <label>
                メッセージ
                <textarea name="message" rows={5} />
              </label>
              <button type="submit">送信する</button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
