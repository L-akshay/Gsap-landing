import { Footer } from "./Footer";
import { Header } from "./Header";

type LegalPageProps = {
  eyebrow: string;
  title: string;
  sections: [string, string][];
};

export function LegalPage({ eyebrow, title, sections }: LegalPageProps) {
  return (
    <>
      <main className="subpage">
        <section className="sub-hero legal-page">
          <Header />
          <div className="sub-hero-inner narrow">
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            <div className="legal-sections">
              {sections.map(([heading, body]) => (
                <section key={heading}>
                  <h2>{heading}</h2>
                  <p>{body}</p>
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
